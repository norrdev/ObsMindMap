import type { MindMapNode } from "../document/types.ts";

export interface HistorySnapshot {
  markdown: string;
  selectedPath: number[];
}

export function getNodePath(
  root: MindMapNode,
  targetId: string,
): number[] | null {
  if (root.id === targetId) return [];
  for (let i = 0; i < root.children.length; i++) {
    const sub = getNodePath(root.children[i]!, targetId);
    if (sub !== null) return [i, ...sub];
  }
  return null;
}

export function resolveNodeByPath(
  root: MindMapNode,
  path: number[],
): MindMapNode {
  let curr = root;
  for (const idx of path) {
    const next = curr.children[idx];
    if (!next) break;
    curr = next;
  }
  return curr;
}

export class HistoryStack {
  private entries: HistorySnapshot[] = [];
  private cursor = -1;
  private readonly maxEntries: number;

  constructor(maxEntries = 100) {
    this.maxEntries = maxEntries;
  }

  reset(markdown: string, selectedPath: number[] = []): void {
    this.entries = [{ markdown, selectedPath: [...selectedPath] }];
    this.cursor = 0;
  }

  push(markdown: string, selectedPath: number[] = []): void {
    const current = this.entries[this.cursor];
    if (current && current.markdown === markdown) {
      current.selectedPath = [...selectedPath];
      return;
    }
    this.entries = this.entries.slice(0, this.cursor + 1);
    this.entries.push({ markdown, selectedPath: [...selectedPath] });
    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }
    this.cursor = this.entries.length - 1;
  }

  canUndo(): boolean {
    return this.cursor > 0;
  }

  canRedo(): boolean {
    return this.cursor >= 0 && this.cursor < this.entries.length - 1;
  }

  undo(): HistorySnapshot | null {
    if (!this.canUndo()) return null;
    this.cursor--;
    return this.entries[this.cursor] ?? null;
  }

  redo(): HistorySnapshot | null {
    if (!this.canRedo()) return null;
    this.cursor++;
    return this.entries[this.cursor] ?? null;
  }
}
