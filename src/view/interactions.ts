import { Menu } from "obsidian";
import {
  findNodeLocation,
  isDescendant,
  type DropPosition,
} from "../document/ops.ts";
import type { MindMapDoc } from "../document/types.ts";
import type { MarkmapRenderer } from "./renderer.ts";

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

const DRAG_THRESHOLD_PX = 5;

export class InteractionController {
  private container: HTMLElement;
  private svgEl: SVGSVGElement;
  private renderer: MarkmapRenderer;
  private cb: InteractionCallbacks;

  private editorEl: HTMLTextAreaElement | null = null;
  private editingNodeId: string | null = null;

  private drag: DragState | null = null;
  private ghostEl: HTMLDivElement | null = null;
  private dropIndicatorEl: HTMLDivElement;

  constructor(
    container: HTMLElement,
    svgEl: SVGSVGElement,
    renderer: MarkmapRenderer,
    cb: InteractionCallbacks,
  ) {
    this.container = container;
    this.svgEl = svgEl;
    this.renderer = renderer;
    this.cb = cb;

    this.dropIndicatorEl = document.createElement("div");
    this.dropIndicatorEl.className = "obsmindmap-drop-indicator";
    this.container.appendChild(this.dropIndicatorEl);

    this.svgEl.addEventListener("click", this.handleSvgClick);
    this.svgEl.addEventListener("dblclick", this.handleSvgDblClick);
    this.svgEl.addEventListener("contextmenu", this.handleContextMenu);
    this.svgEl.addEventListener("pointerdown", this.handlePointerDown, true);
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    this.container.addEventListener("keydown", this.handleKeyDown);
  }

  private getNodeIdFromEvent(e: Event): string | null {
    const target = e.target as Element | null;
    const g = target?.closest?.("g.markmap-node") as SVGGElement | null;
    return g?.dataset.nodeId ?? null;
  }

  private handleSvgClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement | null;

    // Checkbox click: toggle independently without selecting/editing
    if (target instanceof HTMLInputElement && target.dataset.mmCheckbox === "1") {
      e.stopPropagation();
      const nodeId = target.dataset.nodeId ?? this.getNodeIdFromEvent(e);
      if (nodeId) {
        this.cb.onToggleCheckbox(nodeId);
      }
      return;
    }

    // Ignore fold circles and internal links (handled by markmap / renderer)
    if (target?.closest?.("circle") || target?.closest?.("a.internal-link")) {
      return;
    }

    const nodeId = this.getNodeIdFromEvent(e);
    if (nodeId) {
      this.cb.onSelect(nodeId);
      this.container.focus({ preventScroll: true });
    }
  };

  private handleSvgDblClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement | null;
    if (
      target?.closest?.("circle") ||
      target?.closest?.("a.internal-link") ||
      (target instanceof HTMLInputElement && target.dataset.mmCheckbox === "1")
    ) {
      return;
    }
    const nodeId = this.getNodeIdFromEvent(e);
    if (nodeId) {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onSelect(nodeId);
      this.startInlineEdit(nodeId);
    }
  };

  private handleContextMenu = (e: MouseEvent): void => {
    const nodeId = this.getNodeIdFromEvent(e);
    if (!nodeId) return;
    e.preventDefault();
    e.stopPropagation();
    this.cb.onSelect(nodeId);

    const doc = this.cb.getDoc();
    const loc = findNodeLocation(doc.root, nodeId);
    if (!loc) return;
    const isRoot = nodeId === doc.root.id;

    const menu = new Menu();
    menu.addItem((item) =>
      item.setTitle("Add child").setIcon("plus").onClick(() => this.cb.onAddChild(nodeId)),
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
      item.setTitle("Edit").setIcon("pencil").onClick(() => this.startInlineEdit(nodeId)),
    );
    menu.addSeparator();
    if (!isRoot) {
      menu.addItem((item) =>
        item
          .setTitle(loc.node.checkbox === "none" ? "Add checkbox" : "Toggle checkbox")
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
      item.setTitle("Copy").setIcon("copy").onClick(() => void this.cb.onCopy(nodeId)),
    );
    if (!isRoot) {
      menu.addItem((item) =>
        item.setTitle("Cut").setIcon("scissors").onClick(() => void this.cb.onCut(nodeId)),
      );
    }
    menu.addItem((item) =>
      item.setTitle("Paste as child").setIcon("clipboard").onClick(() => void this.cb.onPaste(nodeId)),
    );
    if (!isRoot) {
      menu.addSeparator();
      menu.addItem((item) =>
        item.setTitle("Delete").setIcon("trash").onClick(() => this.cb.onDelete(nodeId)),
      );
    }

    menu.showAtMouseEvent(e);
  };

  startInlineEdit(nodeId: string): void {
    this.cancelInlineEdit();

    const doc = this.cb.getDoc();
    const loc = findNodeLocation(doc.root, nodeId);
    if (!loc) return;

    const nodeG = this.renderer.getNodeElement(nodeId);
    if (!nodeG) return;

    const fo = nodeG.querySelector("foreignObject") ?? nodeG;
    const nodeRect = fo.getBoundingClientRect();
    const containerRect = this.container.getBoundingClientRect();

    const textarea = document.createElement("textarea");
    textarea.className = "obsmindmap-inline-editor";
    textarea.value = loc.node.text;
    textarea.rows = 1;
    textarea.style.left = `${Math.max(4, nodeRect.left - containerRect.left)}px`;
    textarea.style.top = `${Math.max(4, nodeRect.top - containerRect.top)}px`;
    textarea.style.width = `${Math.max(160, nodeRect.width + 24)}px`;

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
    this.container.appendChild(textarea);
    textarea.focus();
    textarea.select();
  }

  cancelInlineEdit(): void {
    if (this.editorEl) {
      this.cleanupEditor();
    }
  }

  private cleanupEditor(): void {
    this.editorEl?.remove();
    this.editorEl = null;
    this.editingNodeId = null;
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.editingNodeId !== null) return;

    const mod = e.metaKey || e.ctrlKey;
    const key = e.key;

    if (mod && key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) this.cb.onRedo();
      else this.cb.onUndo();
      return;
    }
    if (mod && key.toLowerCase() === "y") {
      e.preventDefault();
      this.cb.onRedo();
      return;
    }

    const doc = this.cb.getDoc();
    const selectedId = this.cb.getSelectedId() ?? doc.root.id;
    const loc = findNodeLocation(doc.root, selectedId);
    if (!loc) return;

    if (mod && key === "Enter") {
      e.preventDefault();
      this.cb.onToggleCheckbox(selectedId);
      return;
    }
    if (mod && key.toLowerCase() === "c") {
      e.preventDefault();
      void this.cb.onCopy(selectedId);
      return;
    }
    if (mod && key.toLowerCase() === "x") {
      e.preventDefault();
      void this.cb.onCut(selectedId);
      return;
    }
    if (mod && key.toLowerCase() === "v") {
      e.preventDefault();
      void this.cb.onPaste(selectedId);
      return;
    }

    switch (key) {
      case "Tab":
      case "Insert":
        e.preventDefault();
        this.cb.onAddChild(selectedId);
        return;
      case "Enter":
        e.preventDefault();
        if (selectedId === doc.root.id) {
          this.cb.onAddChild(selectedId);
        } else {
          this.cb.onAddSibling(selectedId);
        }
        return;
      case "F2":
        e.preventDefault();
        this.startInlineEdit(selectedId);
        return;
      case "Delete":
      case "Backspace":
        if (selectedId !== doc.root.id) {
          e.preventDefault();
          this.cb.onDelete(selectedId);
        }
        return;
      case "ArrowLeft":
        if (loc.parent) {
          e.preventDefault();
          this.cb.onSelect(loc.parent.id);
        }
        return;
      case "ArrowRight":
        if (loc.node.children.length > 0) {
          e.preventDefault();
          this.cb.onSelect(loc.node.children[0]!.id);
        }
        return;
      case "ArrowUp":
        if (loc.parent && loc.index > 0) {
          e.preventDefault();
          this.cb.onSelect(loc.parent.children[loc.index - 1]!.id);
        }
        return;
      case "ArrowDown":
        if (loc.parent && loc.index < loc.parent.children.length - 1) {
          e.preventDefault();
          this.cb.onSelect(loc.parent.children[loc.index + 1]!.id);
        }
        return;
    }
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 || this.editingNodeId !== null) return;
    const target = e.target as HTMLElement | null;
    if (
      target?.closest?.("circle") ||
      target?.closest?.("a.internal-link") ||
      (target instanceof HTMLInputElement && target.dataset.mmCheckbox === "1")
    ) {
      return;
    }

    const nodeId = this.getNodeIdFromEvent(e);
    if (!nodeId) return;

    const doc = this.cb.getDoc();
    if (nodeId === doc.root.id) return;

    // Prevent D3 zoom/pan from stealing pointer drag on draggable nodes
    e.stopPropagation();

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

    // Hit-test target node underneath pointer
    const elements = document.elementsFromPoint(e.clientX, e.clientY);
    let targetG: SVGGElement | null = null;
    for (const el of elements) {
      const g = el.closest?.("g.markmap-node") as SVGGElement | null;
      if (g && g.dataset.nodeId) {
        targetG = g;
        break;
      }
    }

    if (!targetG || !targetG.dataset.nodeId) {
      this.clearDropTarget();
      return;
    }

    const targetId = targetG.dataset.nodeId;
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

    const fo = targetG.querySelector("foreignObject") ?? targetG;
    const rect = fo.getBoundingClientRect();
    const relY = rect.height > 0 ? (e.clientY - rect.top) / rect.height : 0.5;

    let position: DropPosition;
    if (targetId === doc.root.id) {
      position = "child";
    } else if (relY < 0.25) {
      position = "before";
    } else if (relY > 0.75) {
      position = "after";
    } else {
      position = "child";
    }

    this.drag.targetId = targetId;
    this.drag.position = position;
    this.showDropIndicator(rect, containerRect, position);
  };

  private handlePointerUp = (): void => {
    if (!this.drag) return;
    const { active, sourceId, targetId, position } = this.drag;
    this.endDragVisuals();
    this.drag = null;

    if (active && targetId && position) {
      this.cb.onMove(sourceId, targetId, position);
    }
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
    targetRect: DOMRect,
    containerRect: DOMRect,
    position: DropPosition,
  ): void {
    const el = this.dropIndicatorEl;
    el.className = `obsmindmap-drop-indicator mode-${position}`;
    el.style.display = "block";

    const left = targetRect.left - containerRect.left;
    const top = targetRect.top - containerRect.top;
    const width = Math.max(40, targetRect.width);

    if (position === "before") {
      el.style.left = `${left}px`;
      el.style.top = `${top - 3}px`;
      el.style.width = `${width}px`;
      el.style.height = "3px";
    } else if (position === "after") {
      el.style.left = `${left}px`;
      el.style.top = `${top + targetRect.height + 1}px`;
      el.style.width = `${width}px`;
      el.style.height = "3px";
    } else {
      el.style.left = `${left - 3}px`;
      el.style.top = `${top - 3}px`;
      el.style.width = `${width + 6}px`;
      el.style.height = `${targetRect.height + 6}px`;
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
    this.cancelInlineEdit();
    this.endDragVisuals();
    this.dropIndicatorEl.remove();
    this.svgEl.removeEventListener("click", this.handleSvgClick);
    this.svgEl.removeEventListener("dblclick", this.handleSvgDblClick);
    this.svgEl.removeEventListener("contextmenu", this.handleContextMenu);
    this.svgEl.removeEventListener("pointerdown", this.handlePointerDown, true);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    this.container.removeEventListener("keydown", this.handleKeyDown);
  }
}
