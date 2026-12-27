import { Notice, Platform, TextFileView, WorkspaceLeaf } from "obsidian";
import {
  addChildNode,
  addRelation,
  addSiblingNode,
  applyFoldLevel,
  deleteNode,
  exportNodeToClipboard,
  findNodeLocation,
  foldAllNodes,
  moveNode,
  pasteMarkdownUnderNode,
  removeCheckbox,
  removeRelation,
  renameTopic,
  reuseNodeIds,
  setFrontmatterMarkmapOption,
  syncFoldIdsToDoc,
  toggleCheckboxState,
  unfoldAllNodes,
  type DropPosition,
} from "../document/ops.ts";
import { parseMarkdown } from "../document/parser.ts";
import { serializeMarkdown } from "../document/serializer.ts";
import type { MindMapDoc } from "../document/types.ts";
import { getNodePath, HistoryStack, resolveNodeByPath } from "./history.ts";
import { InteractionController } from "./interactions.ts";
import {
  compileDocToMarkmap,
  MarkmapRenderer,
  type MarkmapLayoutName,
  type MarkmapThemeName,
} from "./renderer.ts";
import { CanvasToolbar } from "./toolbar.ts";

export const VIEW_TYPE_MINDMAP = "obsmindmap-view";

export interface MindMapHostPlugin {
  switchLeafToMarkdown(leaf: WorkspaceLeaf, filePath: string): Promise<void>;
}

export class MindMapView extends TextFileView {
  private plugin: MindMapHostPlugin;
  private doc: MindMapDoc = parseMarkdown("# MindMap\n");
  private selectedId: string | null = null;
  private lastSavedMarkdown: string | null = null;
  private history = new HistoryStack(100);

  private renderer: MarkmapRenderer | null = null;
  private interactions: InteractionController | null = null;
  private toolbar: CanvasToolbar | null = null;

  constructor(leaf: WorkspaceLeaf, plugin: MindMapHostPlugin) {
    super(leaf);
    this.plugin = plugin;
  }

  override getViewType(): string {
    return VIEW_TYPE_MINDMAP;
  }

  override getDisplayText(): string {
    return this.file?.basename ?? "MindMap";
  }

  override getIcon(): string {
    return "git-fork";
  }

  override async onOpen(): Promise<void> {
    this.addAction("file-text", "Open as Markdown", () => {
      if (this.file) {
        void this.plugin.switchLeafToMarkdown(this.leaf, this.file.path);
      }
    });

    this.contentEl.empty();
    const wrapper = document.createElement("div");
    wrapper.className = "obsmindmap-container";
    wrapper.tabIndex = 0;

    const svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgEl.classList.add("obsmindmap-svg");
    wrapper.appendChild(svgEl);
    this.contentEl.appendChild(wrapper);

    this.renderer = new MarkmapRenderer(svgEl, {
      onWikiLinkClick: (target, newTab) => {
        const sourcePath = this.file?.path ?? "";
        void this.app.workspace.openLinkText(target, sourcePath, newTab);
      },
      onCheckboxClick: (nodeId) => {
        if (toggleCheckboxState(this.doc, nodeId)) {
          const loc = findNodeLocation(this.doc.root, nodeId);
          if (loc) {
            this.renderer?.syncCheckboxState(
              nodeId,
              loc.node.checkbox === "checked",
            );
          }
          void this.commitMutation(nodeId, false, true);
        }
      },
      onFoldChange: (foldedIds) => {
        this.applyFoldIdsFromCanvas(foldedIds);
      },
    });

    this.toolbar = new CanvasToolbar(wrapper, {
      onFit: () => this.renderer?.fit(),
      onZoomIn: () => this.renderer?.zoomIn(),
      onZoomOut: () => this.renderer?.zoomOut(),
      onFoldAll: () => {
        if (foldAllNodes(this.doc)) {
          void this.commitMutation(this.selectedId ?? this.doc.root.id);
        }
      },
      onUnfoldAll: () => {
        if (unfoldAllNodes(this.doc)) {
          void this.commitMutation(this.selectedId ?? this.doc.root.id);
        }
      },
      onUndo: () => this.applyUndo(),
      onRedo: () => this.applyRedo(),
      onThemeChange: (theme: MarkmapThemeName) => {
        if (setFrontmatterMarkmapOption(this.doc, "theme", theme)) {
          void this.commitMutation(this.selectedId ?? this.doc.root.id);
        }
      },
      onLayoutChange: (layout: MarkmapLayoutName) => {
        if (setFrontmatterMarkmapOption(this.doc, "layout", layout)) {
          void this.commitMutation(this.selectedId ?? this.doc.root.id);
        }
      },
    });

    this.registerEvent(
      this.app.workspace.on("css-change", () => {
        void this.renderCurrent(false);
      }),
    );

    this.interactions = new InteractionController(
      wrapper,
      svgEl,
      this.renderer,
      {
        getDoc: () => this.doc,
        getSelectedId: () => this.selectedId,
        onSelect: (id) => this.selectNode(id),
        onAddChild: (parentId) => {
          const created = addChildNode(this.doc, parentId, "New node");
          if (created) void this.commitMutation(created.id, true);
        },
        onAddSibling: (targetId) => {
          const created = addSiblingNode(this.doc, targetId, "New node");
          if (created) void this.commitMutation(created.id, true);
        },
        onEditText: (nodeId, newText) => {
          if (renameTopic(this.doc, nodeId, newText)) {
            void this.commitMutation(nodeId);
          } else {
            new Notice(
              `This node was changed or removed elsewhere. Your text was not saved:\n${newText}`,
              0,
            );
          }
        },
        onDelete: (nodeId) => {
          const res = deleteNode(this.doc, nodeId);
          if (res) void this.commitMutation(res.fallbackSelectionId);
        },
        onMove: (sourceId, targetId, position: DropPosition) => {
          if (moveNode(this.doc, sourceId, targetId, position)) {
            void this.commitMutation(sourceId);
          }
        },
        onAddRelation: (sourceId, targetId) => {
          if (addRelation(this.doc, sourceId, targetId)) {
            void this.commitMutation(sourceId);
          }
        },
        onRemoveRelation: ({ sourceId, targetId }) => {
          if (removeRelation(this.doc, sourceId, targetId)) {
            void this.commitMutation(sourceId);
          }
        },
        onToggleCheckbox: (nodeId) => {
          if (toggleCheckboxState(this.doc, nodeId)) {
            void this.commitMutation(nodeId);
          }
        },
        onRemoveCheckbox: (nodeId) => {
          if (removeCheckbox(this.doc, nodeId)) {
            void this.commitMutation(nodeId);
          }
        },
        onCopy: async (nodeId) => {
          const md = exportNodeToClipboard(this.doc, nodeId);
          if (!md) return;
          try {
            await navigator.clipboard.writeText(md);
          } catch {
            new Notice("Failed to write to clipboard.");
          }
        },
        onCut: async (nodeId) => {
          const md = exportNodeToClipboard(this.doc, nodeId);
          if (!md) return;
          try {
            await navigator.clipboard.writeText(md);
          } catch {
            new Notice("Failed to write to clipboard.");
            return;
          }
          const res = deleteNode(this.doc, nodeId);
          if (res) void this.commitMutation(res.fallbackSelectionId);
        },
        onPaste: async (parentId) => {
          try {
            const text = await navigator.clipboard.readText();
            const inserted = pasteMarkdownUnderNode(this.doc, parentId, text);
            if (inserted.length > 0) {
              void this.commitMutation(inserted[0]!.id);
            }
          } catch {
            new Notice("Failed to read from clipboard.");
          }
        },
        onUndo: () => this.applyUndo(),
        onRedo: () => this.applyRedo(),
      },
      Platform.isMobile,
    );
  }

  override async onClose(): Promise<void> {
    this.interactions?.destroy();
    this.interactions = null;
    this.toolbar?.destroy();
    this.toolbar = null;
    this.renderer?.destroy();
    this.renderer = null;
  }

  override getViewData(): string {
    return this.data;
  }

  override setViewData(data: string, clear: boolean): void {
    // Suppress redundant echoes of our own saves (important in split-pane mode)
    if (
      !clear &&
      this.lastSavedMarkdown !== null &&
      data === this.lastSavedMarkdown
    ) {
      return;
    }

    const prevPath =
      !clear && this.selectedId
        ? (getNodePath(this.doc.root, this.selectedId) ?? [])
        : [];

    this.data = data;
    this.lastSavedMarkdown = data;
    const prevRoot = this.doc.root;
    this.doc = parseMarkdown(data, this.file?.basename ?? "MindMap");
    if (clear) {
      const { foldLevel } = compileDocToMarkmap(this.doc).options;
      if (foldLevel != null) applyFoldLevel(this.doc.root, foldLevel);
    } else {
      reuseNodeIds(prevRoot, this.doc.root);
    }

    if (!this.selectedId || !findNodeLocation(this.doc.root, this.selectedId)) {
      this.selectedId = resolveNodeByPath(this.doc.root, prevPath).id;
    }

    if (clear) {
      this.history.reset(
        data,
        getNodePath(this.doc.root, this.selectedId) ?? [],
      );
    } else {
      this.history.push(
        data,
        getNodePath(this.doc.root, this.selectedId) ?? [],
      );
    }

    this.toolbar?.updateHistoryState(
      this.history.canUndo(),
      this.history.canRedo(),
    );

    void this.renderCurrent(clear);
  }

  override clear(): void {
    this.interactions?.cancelInlineEdit();
    this.doc = parseMarkdown("# MindMap\n");
    this.selectedId = this.doc.root.id;
    this.lastSavedMarkdown = null;
  }

  private selectNode(nodeId: string | null): void {
    this.selectedId = nodeId;
    this.renderer?.setSelectedNode(nodeId);
    this.interactions?.setSelectedNode(nodeId);
  }

  private applyFoldIdsFromCanvas(foldedIds: ReadonlySet<string>): void {
    if (syncFoldIdsToDoc(this.doc, foldedIds)) {
      // Skip full re-render so Markmap's fold animation finishes without flicker
      void this.commitMutation(
        this.selectedId ?? this.doc.root.id,
        false,
        true,
      );
    }
  }

  private async renderCurrent(fitView: boolean): Promise<void> {
    if (!this.renderer) return;
    const compiled = await this.renderer.render(this.doc, fitView);
    this.toolbar?.updateViewOptions(compiled.themeName, compiled.layoutName);
    this.renderer.setSelectedNode(this.selectedId);
    this.interactions?.setSelectedNode(this.selectedId);
  }

  private async commitMutation(
    nextSelectedId: string,
    startInlineEdit = false,
    skipRender = false,
  ): Promise<void> {
    const markdown = serializeMarkdown(this.doc);
    this.data = markdown;
    this.lastSavedMarkdown = markdown;
    this.selectedId = nextSelectedId;

    const path = getNodePath(this.doc.root, nextSelectedId) ?? [];
    this.history.push(markdown, path);
    this.toolbar?.updateHistoryState(
      this.history.canUndo(),
      this.history.canRedo(),
    );

    this.requestSave();
    if (!skipRender) {
      await this.renderCurrent(false);
    }

    if (startInlineEdit) {
      this.interactions?.startInlineEdit(nextSelectedId);
    }
  }

  private applyUndo(): void {
    const snapshot = this.history.undo();
    if (!snapshot) return;
    void this.restoreSnapshot(snapshot.markdown, snapshot.selectedPath);
  }

  private applyRedo(): void {
    const snapshot = this.history.redo();
    if (!snapshot) return;
    void this.restoreSnapshot(snapshot.markdown, snapshot.selectedPath);
  }

  private async restoreSnapshot(
    markdown: string,
    selectedPath: number[],
  ): Promise<void> {
    this.interactions?.cancelInlineEdit();
    const prevRoot = this.doc.root;
    this.doc = parseMarkdown(markdown, this.file?.basename ?? "MindMap");
    reuseNodeIds(prevRoot, this.doc.root);
    this.data = markdown;
    this.lastSavedMarkdown = markdown;
    this.selectedId = resolveNodeByPath(this.doc.root, selectedPath).id;

    this.toolbar?.updateHistoryState(
      this.history.canUndo(),
      this.history.canRedo(),
    );

    this.requestSave();
    await this.renderCurrent(false);
  }
}
