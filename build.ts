import { build } from "bun";

const result = await build({
  entrypoints: ["src/main.ts"],
  outdir: ".",
  naming: "main.js",
  format: "cjs",
  target: "browser",
  external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
  minify: true,
});

if (!result.success) {
  for (const log of result.logs) {
    console.error(log);
  }
  process.exit(1);
}
