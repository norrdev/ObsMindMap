import { mock } from "bun:test";

/** Messages passed to `new Notice(...)`, for assertions. */
export const notices: string[] = [];

// The `obsidian` package ships types only, so tests supply the few runtime parts the plugin uses
mock.module("obsidian", () => ({
  parseYaml: Bun.YAML.parse,
  Notice: class {
    constructor(message: string) {
      notices.push(message);
    }
  },
  Platform: { isMobile: false },
  Menu: class {},
  TextFileView: class {
    contentEl = Object.assign(document.createElement("div"), {
      empty() {},
    });
    app = { workspace: { on: () => ({}), openLinkText() {} } };
    file = { basename: "Note", path: "Note.md" };
    data = "";
    addAction() {}
    registerEvent() {}
    requestSave() {}
  },
}));
