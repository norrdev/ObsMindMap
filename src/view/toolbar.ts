export interface ToolbarActions {
  onFit: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFoldAll: () => void;
  onUnfoldAll: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export class CanvasToolbar {
  private el: HTMLDivElement;
  private undoBtn: HTMLButtonElement;
  private redoBtn: HTMLButtonElement;

  constructor(container: HTMLElement, actions: ToolbarActions) {
    this.el = document.createElement("div");
    this.el.className = "obsmindmap-toolbar";

    const addBtn = (label: string, title: string, onClick: () => void) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.title = title;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        onClick();
      });
      this.el.appendChild(btn);
      return btn;
    };

    this.undoBtn = addBtn("Undo", "Undo (Cmd/Ctrl+Z)", actions.onUndo);
    this.redoBtn = addBtn("Redo", "Redo (Cmd/Ctrl+Shift+Z)", actions.onRedo);
    addBtn("Fit", "Fit to view", actions.onFit);
    addBtn("+", "Zoom in", actions.onZoomIn);
    addBtn("-", "Zoom out", actions.onZoomOut);
    addBtn("Fold", "Fold all", actions.onFoldAll);
    addBtn("Unfold", "Unfold all", actions.onUnfoldAll);

    this.updateHistoryState(false, false);
    container.appendChild(this.el);
  }

  updateHistoryState(canUndo: boolean, canRedo: boolean): void {
    this.undoBtn.disabled = !canUndo;
    this.redoBtn.disabled = !canRedo;
  }

  destroy(): void {
    this.el.remove();
  }
}
