import type { MarkmapLayoutName, MarkmapThemeName } from "./renderer.ts";

export interface ToolbarActions {
  onFit: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFoldAll: () => void;
  onUnfoldAll: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onThemeChange: (theme: MarkmapThemeName) => void;
  onLayoutChange: (layout: MarkmapLayoutName) => void;
}

const THEME_OPTIONS: Array<{ value: MarkmapThemeName; label: string }> = [
  { value: "classic", label: "Classic" },
  { value: "cards", label: "Cards" },
  { value: "minimal", label: "Minimal" },
];

const LAYOUT_OPTIONS: Array<{ value: MarkmapLayoutName; label: string }> = [
  { value: "tree", label: "Tree" },
  { value: "two-sided", label: "Two-sided" },
  { value: "org-chart", label: "Org chart" },
];

export class CanvasToolbar {
  private el: HTMLDivElement;
  private undoBtn: HTMLButtonElement;
  private redoBtn: HTMLButtonElement;
  private themeSelect: HTMLSelectElement;
  private layoutSelect: HTMLSelectElement;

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

    const addSelect = <T extends string>(
      title: string,
      options: Array<{ value: T; label: string }>,
      onChange: (value: T) => void,
    ) => {
      const select = document.createElement("select");
      select.className = "obsmindmap-toolbar-select";
      select.title = title;
      select.setAttribute("aria-label", title);
      for (const opt of options) {
        const optEl = document.createElement("option");
        optEl.value = opt.value;
        optEl.textContent = opt.label;
        select.appendChild(optEl);
      }
      select.addEventListener("pointerdown", (e) => e.stopPropagation());
      select.addEventListener("click", (e) => e.stopPropagation());
      select.addEventListener("change", (e) => {
        e.stopPropagation();
        onChange(select.value as T);
      });
      this.el.appendChild(select);
      return select;
    };

    this.themeSelect = addSelect("Theme", THEME_OPTIONS, actions.onThemeChange);
    this.layoutSelect = addSelect(
      "Layout",
      LAYOUT_OPTIONS,
      actions.onLayoutChange,
    );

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

  updateViewOptions(theme: MarkmapThemeName, layout: MarkmapLayoutName): void {
    this.themeSelect.value = theme;
    this.layoutSelect.value = layout;
  }

  destroy(): void {
    this.el.remove();
  }
}
