import { Menu } from "obsidian";
import {
  findNodeLocation,
  isDescendant,
  type DropPosition,
} from "../document/ops.ts";
import type { MindMapDoc } from "../document/types.ts";
import {
  computeDropPosition,
  isLongPressMoveExceeded,
  LONG_PRESS_MS,
  resolveKeyboardIntent,
  shouldStartNodeDrag,
} from "./interaction-logic.ts";
import type { MarkmapLayoutName, MarkmapRenderer } from "./renderer.ts";

export interface InteractionCallbacks {
  getDoc: () => MindMapDoc;
  getSelectedId: () => string | null;
  onSelect: (nodeId: string | null) => void;
  onAddChild: (parentId: string) => void;
  onAddSibling: (targetId: string) => void;
  onEditText: (nodeId: string, newText: string) => void;
  onDelete: (nodeId: string) => void;
  onMove: (sourceId: string, targetId: string, position: DropPosition) => void;
  onToggleCheckbox: (nodeId: string) => void;
  onRemoveCheckbox: (nodeId: string) => void;
  onCopy: (nodeId: string) => Promise<void>;
  onCut: (nodeId: string) => Promise<void>;
  onPaste: (parentId: string) => Promise<void>;
  onUndo: () => void;
  onRedo: () => void;
}

interface DragState {
  sourceId: string;
  startX: number;
  startY: number;
  active: boolean;
  targetId: string | null;
  position: DropPosition | null;
}

interface LongPressState {
  pointerId: number;
  nodeId: string;
  startX: number;
  startY: number;
  timer: ReturnType<typeof setTimeout>;
}

const DRAG_THRESHOLD_PX = 5;

export class InteractionController {
  private container: HTMLElement;
  private svgEl: SVGSVGElement;
  private renderer: MarkmapRenderer;
  private cb: InteractionCallbacks;
  private isMobile: boolean;
  private selectedNodeId: string | null = null;
  private mobileActionBar: HTMLDivElement | null = null;
  private mobileSiblingBtn: HTMLButtonElement | null = null;

  private editorEl: HTMLTextAreaElement | null = null;
  private editorContainerEl: HTMLElement | null = null;
  private editingNodeId: string | null = null;
  private cancelActiveEditor: (() => void) | null = null;

  private drag: DragState | null = null;
  private longPress: LongPressState | null = null;
  private longPressTriggered = false;
  private suppressClickUntil = 0;
  private pointerDoc: Document | null = null;
  private ghostEl: HTMLDivElement | null = null;
  private dropIndicatorEl: HTMLDivElement;

  constructor(
    container: HTMLElement,
    svgEl: SVGSVGElement,
    renderer: MarkmapRenderer,
    cb: InteractionCallbacks,
    isMobile = false,
  ) {
    this.container = container;
    this.svgEl = svgEl;
    this.renderer = renderer;
    this.cb = cb;
    this.isMobile = isMobile;

    this.dropIndicatorEl = document.createElement("div");
    this.dropIndicatorEl.className = "obsmindmap-drop-indicator";
    this.container.appendChild(this.dropIndicatorEl);

    if (this.isMobile) {
      this.createMobileActionBar();
    }

    this.svgEl.addEventListener("click", this.handleSvgClick);
    // Capture phase so double-click on a node opens inline edit before d3-zoom's dblclick.zoom
    this.svgEl.addEventListener("dblclick", this.handleSvgDblClick, true);
    this.svgEl.addEventListener("contextmenu", this.handleContextMenu);
    this.svgEl.addEventListener("pointerdown", this.handlePointerDown, true);
    this.container.addEventListener("keydown", this.handleKeyDown);
  }

  private getNodeIdFromEvent(e: MouseEvent | PointerEvent): string | null {
    const hit = this.renderer.hitAtClient(e.clientX, e.clientY);
    if (hit?.nodeId) return hit.nodeId;
    const target = e.target as Element | null;
    const g = target?.closest?.("g[data-node-id]") as SVGGElement | null;
    return g?.dataset.nodeId ?? null;
  }

  private isInteractiveTarget(e: MouseEvent | PointerEvent): boolean {
    const hit = this.renderer.hitAtClient(e.clientX, e.clientY);
    return (
      hit?.kind === "toggle" || hit?.kind === "link" || hit?.kind === "action"
    );
  }

  private handleSvgClick = (e: MouseEvent): void => {
    if (this.longPressTriggered || Date.now() < this.suppressClickUntil) {
      this.longPressTriggered = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Ignore fold toggles, checkboxes, note dots, and links (handled by markmap / renderer)
    if (this.isInteractiveTarget(e)) {
      return;
    }

    const nodeId = this.getNodeIdFromEvent(e);
    if (nodeId) {
      this.cb.onSelect(nodeId);
      this.container.focus({ preventScroll: true });
    } else {
      this.cb.onSelect(null);
    }
  };

  private handleSvgDblClick = (e: MouseEvent): void => {
    if (this.isInteractiveTarget(e)) {
      return;
    }
    const nodeId = this.getNodeIdFromEvent(e);
    if (nodeId) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      this.cb.onSelect(nodeId);
      this.startInlineEdit(nodeId);
    }
  };

  private handleContextMenu = (e: MouseEvent): void => {
    this.cancelLongPress();
    if (this.longPressTriggered || Date.now() < this.suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const nodeId = this.getNodeIdFromEvent(e);
    if (!nodeId) return;
    e.preventDefault();
    e.stopPropagation();
    this.openNodeMenu(nodeId, { x: e.clientX, y: e.clientY });
  };

  private openNodeMenu(
    nodeId: string,
    position: { x: number; y: number },
  ): void {
    this.cb.onSelect(nodeId);

    const doc = this.cb.getDoc();
    const loc = findNodeLocation(doc.root, nodeId);
    if (!loc) return;
    const isRoot = nodeId === doc.root.id;

    const menu = new Menu();
    menu.addItem((item) =>
      item
        .setTitle("Add child")
        .setIcon("plus")
        .onClick(() => this.cb.onAddChild(nodeId)),
    );
    if (!isRoot) {
      menu.addItem((item) =>
        item
          .setTitle("Add sibling")
          .setIcon("corner-down-right")
          .onClick(() => this.cb.onAddSibling(nodeId)),
      );
    }
    menu.addItem((item) =>
      item
        .setTitle("Edit")
        .setIcon("pencil")
        .onClick(() => this.startInlineEdit(nodeId)),
    );
    menu.addSeparator();
    if (!isRoot) {
      menu.addItem((item) =>
        item
          .setTitle(
            loc.node.checkbox === "none" ? "Add checkbox" : "Toggle checkbox",
          )
          .setIcon("check-square")
          .onClick(() => this.cb.onToggleCheckbox(nodeId)),
      );
      if (loc.node.checkbox !== "none") {
        menu.addItem((item) =>
          item
            .setTitle("Remove checkbox")
            .setIcon("square")
            .onClick(() => this.cb.onRemoveCheckbox(nodeId)),
        );
      }
      menu.addSeparator();
    }
    menu.addItem((item) =>
      item
        .setTitle("Copy")
        .setIcon("copy")
        .onClick(() => void this.cb.onCopy(nodeId)),
    );
    if (!isRoot) {
      menu.addItem((item) =>
        item
          .setTitle("Cut")
          .setIcon("scissors")
          .onClick(() => void this.cb.onCut(nodeId)),
      );
    }
    menu.addItem((item) =>
      item
        .setTitle("Paste as child")
        .setIcon("clipboard")
        .onClick(() => void this.cb.onPaste(nodeId)),
    );
    if (!isRoot) {
      menu.addSeparator();
      menu.addItem((item) =>
        item
          .setTitle("Delete")
          .setIcon("trash")
          .onClick(() => this.cb.onDelete(nodeId)),
      );
    }

    menu.showAtPosition(position);
  }

  setSelectedNode(nodeId: string | null): void {
    this.selectedNodeId = nodeId;
    this.updateMobileActionBar();
  }

  private createMobileActionBar(): void {
    const bar = document.createElement("div");
    bar.className = "obsmindmap-node-actions";
    bar.style.display = "none";

    const addBtn = (
      label: string,
      onAction: (nodeId: string, btn: HTMLButtonElement) => void,
    ) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.addEventListener("pointerdown", (e) => e.stopPropagation());
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.selectedNodeId) {
          onAction(this.selectedNodeId, btn);
        }
      });
      bar.appendChild(btn);
      return btn;
    };

    addBtn("+ Child", (nodeId) => this.cb.onAddChild(nodeId));
    this.mobileSiblingBtn = addBtn("+ Sibling", (nodeId) =>
      this.cb.onAddSibling(nodeId),
    );
    addBtn("Edit", (nodeId) => this.startInlineEdit(nodeId));
    addBtn("...", (nodeId, btn) => {
      const rect = btn.getBoundingClientRect();
      this.openNodeMenu(nodeId, { x: rect.left, y: rect.top });
    });

    this.mobileActionBar = bar;
    this.container.appendChild(bar);
  }

  private updateMobileActionBar(): void {
    if (!this.mobileActionBar) return;
    if (!this.isMobile || !this.selectedNodeId || this.editingNodeId !== null) {
      this.mobileActionBar.style.display = "none";
      return;
    }

    if (this.mobileSiblingBtn) {
      const isRoot = this.selectedNodeId === this.cb.getDoc().root.id;
      this.mobileSiblingBtn.style.display = isRoot ? "none" : "";
    }
    this.mobileActionBar.style.display = "flex";
  }

  startInlineEdit(nodeId: string): void {
    this.cancelInlineEdit();

    const doc = this.cb.getDoc();
    const loc = findNodeLocation(doc.root, nodeId);
    if (!loc) return;

    const screenRect = this.renderer.getNodeScreenRect(nodeId);
    const nodeG = this.renderer.getNodeElement(nodeId);
    if (!this.isMobile && !screenRect && !nodeG) return;

    const containerRect = this.container.getBoundingClientRect();
    const textarea = document.createElement("textarea");
    textarea.className = "obsmindmap-inline-editor";
    textarea.value = loc.node.text;
    textarea.rows = 1;

    let nodeTop = 8;
    if (!this.isMobile) {
      const nodeRect = screenRect
        ? {
            left: screenRect.x,
            top: screenRect.y,
            width: screenRect.width,
            height: screenRect.height,
          }
        : nodeG!.getBoundingClientRect();
      nodeTop = nodeRect.top - containerRect.top;
      const maxWidth = Math.max(240, containerRect.width - 16);
      const desiredWidth = Math.max(
        260,
        nodeRect.width + 48,
        Math.min(520, loc.node.text.length * 8 + 32),
      );
      const width = Math.min(maxWidth, desiredWidth);
      const left = Math.max(
        8,
        Math.min(
          nodeRect.left - containerRect.left,
          containerRect.width - width - 8,
        ),
      );
      textarea.style.left = `${left}px`;
      textarea.style.width = `${width}px`;
    } else {
      textarea.enterKeyHint = "done";
    }

    const autoResize = () => {
      textarea.style.height = "auto";
      const nextHeight = Math.min(
        this.isMobile ? 160 : 240,
        Math.max(32, textarea.scrollHeight),
      );
      textarea.style.height = `${nextHeight}px`;
      if (!this.isMobile) {
        const maxTop = Math.max(8, containerRect.height - nextHeight - 8);
        textarea.style.top = `${Math.max(8, Math.min(nodeTop, maxTop))}px`;
      }
    };

    let finished = false;
    const commit = () => {
      if (finished) return;
      finished = true;
      const value = textarea.value.replace(/\r?\n/g, " ").trim();
      this.cleanupEditor();
      if (value !== loc.node.text) {
        this.cb.onEditText(nodeId, value);
      }
      this.container.focus({ preventScroll: true });
    };

    const cancel = () => {
      if (finished) return;
      finished = true;
      this.cleanupEditor();
      this.container.focus({ preventScroll: true });
    };

    textarea.addEventListener("input", autoResize);
    textarea.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        commit();
      } else if (e.key === "Escape") {
        e.preventDefault();
        cancel();
      }
    });
    textarea.addEventListener("blur", commit);

    this.editorEl = textarea;
    this.editingNodeId = nodeId;
    this.cancelActiveEditor = cancel;
    this.updateMobileActionBar();

    if (this.isMobile) {
      const bar = document.createElement("div");
      bar.className = "obsmindmap-inline-editor-bar";
      bar.appendChild(textarea);

      const addEditorBtn = (
        label: string,
        cls: string,
        onAction: () => void,
      ) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cls;
        btn.textContent = label;
        btn.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
        });
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          onAction();
        });
        bar.appendChild(btn);
      };
      addEditorBtn("Done", "mod-cta", commit);
      addEditorBtn("Cancel", "", cancel);

      this.editorContainerEl = bar;
      this.container.appendChild(bar);
    } else {
      this.editorContainerEl = null;
      this.container.appendChild(textarea);
    }

    autoResize();
    textarea.focus();
    textarea.select();
    textarea.scrollTop = 0;
  }

  cancelInlineEdit(): void {
    if (this.cancelActiveEditor) {
      this.cancelActiveEditor();
    } else if (this.editorEl) {
      this.cleanupEditor();
    }
  }

  private cleanupEditor(): void {
    (this.editorContainerEl ?? this.editorEl)?.remove();
    this.editorContainerEl = null;
    this.editorEl = null;
    this.editingNodeId = null;
    this.cancelActiveEditor = null;
    this.updateMobileActionBar();
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.editingNodeId !== null) return;

    const intent = resolveKeyboardIntent(
      e,
      this.cb.getDoc(),
      this.cb.getSelectedId(),
    );
    if (!intent) return;
    e.preventDefault();

    switch (intent.type) {
      case "undo":
        this.cb.onUndo();
        return;
      case "redo":
        this.cb.onRedo();
        return;
      case "toggle-checkbox":
        this.cb.onToggleCheckbox(intent.nodeId);
        return;
      case "copy":
        void this.cb.onCopy(intent.nodeId);
        return;
      case "cut":
        void this.cb.onCut(intent.nodeId);
        return;
      case "paste":
        void this.cb.onPaste(intent.nodeId);
        return;
      case "add-child":
        this.cb.onAddChild(intent.nodeId);
        return;
      case "add-sibling":
        this.cb.onAddSibling(intent.nodeId);
        return;
      case "edit":
        this.startInlineEdit(intent.nodeId);
        return;
      case "delete":
        this.cb.onDelete(intent.nodeId);
        return;
      case "select":
        this.cb.onSelect(intent.nodeId);
        return;
    }
  };

  private cancelLongPress(): void {
    if (!this.longPress) return;
    clearTimeout(this.longPress.timer);
    this.longPress = null;
  }

  private endTouchGesture(): void {
    this.cancelLongPress();
    if (this.longPressTriggered) {
      this.suppressClickUntil = Date.now() + 400;
      this.longPressTriggered = false;
    }
  }

  /** Follows the pointer in the window that shows the map, which may be a pop-out. */
  private trackPointer(): void {
    this.stopTrackingPointer();
    const doc = this.svgEl.ownerDocument;
    doc.addEventListener("pointermove", this.handlePointerMove);
    doc.addEventListener("pointerup", this.handlePointerUp);
    doc.addEventListener("pointercancel", this.handlePointerCancel);
    this.pointerDoc = doc;
  }

  private stopTrackingPointer(): void {
    const doc = this.pointerDoc;
    doc?.removeEventListener("pointermove", this.handlePointerMove);
    doc?.removeEventListener("pointerup", this.handlePointerUp);
    doc?.removeEventListener("pointercancel", this.handlePointerCancel);
    this.pointerDoc = null;
  }

  private handlePointerDown = (e: PointerEvent): void => {
    if (!e.isPrimary) {
      this.cancelLongPress();
      return;
    }

    if (e.pointerType === "touch") {
      this.longPressTriggered = false;
      if (this.editingNodeId !== null || this.isInteractiveTarget(e)) return;
      const nodeId = this.getNodeIdFromEvent(e);
      if (!nodeId) return;
      this.cancelLongPress();
      this.trackPointer();
      const pos = { x: e.clientX, y: e.clientY };
      this.longPress = {
        pointerId: e.pointerId,
        nodeId,
        startX: e.clientX,
        startY: e.clientY,
        timer: setTimeout(() => {
          this.longPress = null;
          this.longPressTriggered = true;
          this.suppressClickUntil = Date.now() + 400;
          this.openNodeMenu(nodeId, pos);
        }, LONG_PRESS_MS),
      };
      return;
    }

    if (
      !shouldStartNodeDrag(e.pointerType, e.button, this.editingNodeId !== null)
    ) {
      return;
    }
    if (this.isInteractiveTarget(e)) {
      return;
    }

    const nodeId = this.getNodeIdFromEvent(e);
    if (!nodeId) return;

    const doc = this.cb.getDoc();
    if (nodeId === doc.root.id) return;

    // Prevent D3 zoom/pan from stealing pointer drag on draggable nodes
    e.stopPropagation();

    this.trackPointer();
    this.drag = {
      sourceId: nodeId,
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      targetId: null,
      position: null,
    };
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (
      this.longPress &&
      e.pointerId === this.longPress.pointerId &&
      isLongPressMoveExceeded(
        e.clientX - this.longPress.startX,
        e.clientY - this.longPress.startY,
      )
    ) {
      this.cancelLongPress();
    }

    if (!this.drag) return;

    const dx = e.clientX - this.drag.startX;
    const dy = e.clientY - this.drag.startY;
    if (!this.drag.active) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      this.drag.active = true;
      this.startDragVisuals(this.drag.sourceId);
    }

    const containerRect = this.container.getBoundingClientRect();
    if (this.ghostEl) {
      this.ghostEl.style.left = `${e.clientX - containerRect.left + 12}px`;
      this.ghostEl.style.top = `${e.clientY - containerRect.top + 12}px`;
    }

    // Hit-test target node underneath pointer via Markmap's layout-aware hit index
    const targetId = this.getNodeIdFromEvent(e);
    if (!targetId) {
      this.clearDropTarget();
      return;
    }

    const doc = this.cb.getDoc();
    const sourceLoc = findNodeLocation(doc.root, this.drag.sourceId);
    if (
      !sourceLoc ||
      targetId === this.drag.sourceId ||
      isDescendant(sourceLoc.node, targetId)
    ) {
      this.clearDropTarget();
      return;
    }

    const screenRect = this.renderer.getNodeScreenRect(targetId);
    const targetG = this.renderer.getNodeElement(targetId);
    if (!screenRect && !targetG) {
      this.clearDropTarget();
      return;
    }
    const rect = screenRect
      ? {
          left: screenRect.x,
          top: screenRect.y,
          width: screenRect.width,
          height: screenRect.height,
        }
      : targetG!.getBoundingClientRect();
    const layout = this.renderer.getLayoutName();
    const relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
    const relY = rect.height > 0 ? (e.clientY - rect.top) / rect.height : 0.5;
    const position = computeDropPosition(
      relX,
      relY,
      targetId === doc.root.id,
      layout,
    );

    this.drag.targetId = targetId;
    this.drag.position = position;
    this.showDropIndicator(rect, containerRect, position, layout);
  };

  private handlePointerUp = (): void => {
    this.stopTrackingPointer();
    this.endTouchGesture();
    if (!this.drag) return;
    const { active, sourceId, targetId, position } = this.drag;
    this.endDragVisuals();
    this.drag = null;

    if (active && targetId && position) {
      this.cb.onMove(sourceId, targetId, position);
    }
  };

  private handlePointerCancel = (): void => {
    this.stopTrackingPointer();
    this.endTouchGesture();
    if (!this.drag) return;
    this.endDragVisuals();
    this.drag = null;
  };

  private startDragVisuals(sourceId: string): void {
    const doc = this.cb.getDoc();
    const loc = findNodeLocation(doc.root, sourceId);
    const sourceG = this.renderer.getNodeElement(sourceId);
    sourceG?.classList.add("is-drag-source");

    const ghost = document.createElement("div");
    ghost.className = "obsmindmap-drag-ghost";
    ghost.textContent = loc?.node.text || "Moving node";
    this.ghostEl = ghost;
    this.container.appendChild(ghost);
  }

  private showDropIndicator(
    targetRect: { left: number; top: number; width: number; height: number },
    containerRect: DOMRect,
    position: DropPosition,
    layout: MarkmapLayoutName,
  ): void {
    const el = this.dropIndicatorEl;
    el.className = `obsmindmap-drop-indicator mode-${position}`;
    el.style.display = "block";

    const left = targetRect.left - containerRect.left;
    const top = targetRect.top - containerRect.top;
    const width = Math.max(40, targetRect.width);
    const height = Math.max(20, targetRect.height);

    if (position === "before") {
      if (layout === "org-chart") {
        el.style.left = `${left - 3}px`;
        el.style.top = `${top}px`;
        el.style.width = "3px";
        el.style.height = `${height}px`;
      } else {
        el.style.left = `${left}px`;
        el.style.top = `${top - 3}px`;
        el.style.width = `${width}px`;
        el.style.height = "3px";
      }
    } else if (position === "after") {
      if (layout === "org-chart") {
        el.style.left = `${left + targetRect.width + 1}px`;
        el.style.top = `${top}px`;
        el.style.width = "3px";
        el.style.height = `${height}px`;
      } else {
        el.style.left = `${left}px`;
        el.style.top = `${top + targetRect.height + 1}px`;
        el.style.width = `${width}px`;
        el.style.height = "3px";
      }
    } else {
      el.style.left = `${left - 3}px`;
      el.style.top = `${top - 3}px`;
      el.style.width = `${width + 6}px`;
      el.style.height = `${height + 6}px`;
    }
  }

  private clearDropTarget(): void {
    if (this.drag) {
      this.drag.targetId = null;
      this.drag.position = null;
    }
    this.dropIndicatorEl.style.display = "none";
  }

  private endDragVisuals(): void {
    if (this.drag) {
      const sourceG = this.renderer.getNodeElement(this.drag.sourceId);
      sourceG?.classList.remove("is-drag-source");
    }
    this.ghostEl?.remove();
    this.ghostEl = null;
    this.dropIndicatorEl.style.display = "none";
  }

  destroy(): void {
    this.cancelLongPress();
    this.cancelInlineEdit();
    this.endDragVisuals();
    this.mobileActionBar?.remove();
    this.mobileActionBar = null;
    this.mobileSiblingBtn = null;
    this.dropIndicatorEl.remove();
    this.svgEl.removeEventListener("click", this.handleSvgClick);
    this.svgEl.removeEventListener("dblclick", this.handleSvgDblClick, true);
    this.svgEl.removeEventListener("contextmenu", this.handleContextMenu);
    this.svgEl.removeEventListener("pointerdown", this.handlePointerDown, true);
    this.stopTrackingPointer();
    this.container.removeEventListener("keydown", this.handleKeyDown);
  }
}
