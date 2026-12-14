import {
  MarkdownView,
  Notice,
  Plugin,
  TFile,
  TFolder,
  WorkspaceLeaf,
} from "obsidian";
import { createNewMindMapMarkdown } from "./document/serializer.ts";
import {
  MindMapView,
  VIEW_TYPE_MINDMAP,
  type MindMapHostPlugin,
} from "./view/MindMapView.ts";

export default class ObsMindMapPlugin extends Plugin implements MindMapHostPlugin {
  /** Tracks leaves explicitly switched to Markdown for a given file path so auto-open doesn't snap back */
  private markdownOptOut = new WeakMap<WorkspaceLeaf, string>();
  private markdownViewsWithAction = new WeakSet<MarkdownView>();
  private injectedActions: HTMLElement[] = [];

  override async onload(): Promise<void> {
    this.registerView(
      VIEW_TYPE_MINDMAP,
      (leaf) => new MindMapView(leaf, this),
    );

    this.addRibbonIcon("git-fork", "Create new MindMap", () => {
      void this.createNewMindMap();
    });

    this.addCommand({
      id: "create-new-mindmap",
      name: "Create new MindMap",
      callback: () => void this.createNewMindMap(),
    });

    this.addCommand({
      id: "open-as-mindmap",
      name: "Open as MindMap",
      checkCallback: (checking) => {
        const mdView = this.app.workspace.getActiveViewOfType(MarkdownView);
        if (!mdView?.file) return false;
        if (!checking) {
          void this.switchLeafToMindMap(mdView.leaf, mdView.file.path);
        }
        return true;
      },
    });

    this.addCommand({
      id: "open-as-markdown",
      name: "Open as Markdown",
      checkCallback: (checking) => {
        const mmView = this.app.workspace.getActiveViewOfType(MindMapView);
        if (!mmView?.file) return false;
        if (!checking) {
          void this.switchLeafToMarkdown(mmView.leaf, mmView.file.path);
        }
        return true;
      },
    });

    // Folder context menu: "New MindMap"
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (file instanceof TFolder) {
          menu.addItem((item) =>
            item
              .setTitle("New MindMap")
              .setIcon("git-fork")
              .onClick(() => void this.createNewMindMap(file)),
          );
        } else if (file instanceof TFile && file.extension === "md") {
          menu.addItem((item) =>
            item
              .setTitle("Open as MindMap")
              .setIcon("git-fork")
              .onClick(() => {
                const leaf = this.app.workspace.getLeaf(false);
                void this.switchLeafToMindMap(leaf, file.path);
              }),
          );
        }
      }),
    );

    // Auto-open .md files with `markmap` frontmatter and add header switch button to Markdown views
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.view instanceof MarkdownView) {
        this.ensureMarkdownHeaderAction(leaf.view);
      }
    });
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (!leaf) return;
        if (leaf.view instanceof MarkdownView) {
          this.ensureMarkdownHeaderAction(leaf.view);
        }
        void this.maybeAutoOpenMindMap(leaf);
      }),
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => {
        const leaf = this.app.workspace.getMostRecentLeaf();
        if (!leaf) return;
        if (leaf.view instanceof MarkdownView) {
          this.ensureMarkdownHeaderAction(leaf.view);
        }
        void this.maybeAutoOpenMindMap(leaf);
      }),
    );
  }

  override onunload(): void {
    for (const el of this.injectedActions) {
      el.remove();
    }
    this.injectedActions = [];
  }

  private ensureMarkdownHeaderAction(view: MarkdownView): void {
    if (this.markdownViewsWithAction.has(view)) return;
    this.markdownViewsWithAction.add(view);
    const actionEl = view.addAction("git-fork", "Open as MindMap", () => {
      if (view.file) {
        void this.switchLeafToMindMap(view.leaf, view.file.path);
      }
    });
    this.injectedActions.push(actionEl);
  }

  private hasMarkmapFrontmatter(file: TFile): boolean {
    const cache = this.app.metadataCache.getFileCache(file);
    const fm = cache?.frontmatter;
    return Boolean(fm && Object.prototype.hasOwnProperty.call(fm, "markmap"));
  }

  private async maybeAutoOpenMindMap(leaf: WorkspaceLeaf): Promise<void> {
    if (!(leaf.view instanceof MarkdownView)) return;
    const file = leaf.view.file;
    if (!file || file.extension !== "md") return;
    if (this.markdownOptOut.get(leaf) === file.path) return;
    if (!this.hasMarkmapFrontmatter(file)) return;

    await this.switchLeafToMindMap(leaf, file.path);
  }

  async switchLeafToMindMap(leaf: WorkspaceLeaf, filePath: string): Promise<void> {
    this.markdownOptOut.delete(leaf);
    await leaf.setViewState({
      type: VIEW_TYPE_MINDMAP,
      state: { file: filePath },
    });
  }

  async switchLeafToMarkdown(leaf: WorkspaceLeaf, filePath: string): Promise<void> {
    this.markdownOptOut.set(leaf, filePath);
    await leaf.setViewState({
      type: "markdown",
      state: { file: filePath },
    });
  }

  private async createNewMindMap(targetFolder?: TFolder): Promise<void> {
    const folder =
      targetFolder ??
      this.app.workspace.getActiveFile()?.parent ??
      this.app.vault.getRoot();
    const prefix = folder.isRoot() ? "" : `${folder.path}/`;

    let baseName = "MindMap";
    let candidate = `${prefix}${baseName}.md`;
    let counter = 1;
    while (this.app.vault.getAbstractFileByPath(candidate)) {
      baseName = `MindMap ${counter++}`;
      candidate = `${prefix}${baseName}.md`;
    }

    try {
      const content = createNewMindMapMarkdown(baseName);
      const file = await this.app.vault.create(candidate, content);
      const leaf = this.app.workspace.getLeaf(false);
      await this.switchLeafToMindMap(leaf, file.path);
    } catch (err) {
      new Notice(`Failed to create MindMap: ${String(err)}`);
    }
  }
}
