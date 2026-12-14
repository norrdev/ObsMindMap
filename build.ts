import { build } from "bun";

const isWatch = process.argv.includes("--watch");

async function runBuild() {
  const result = await build({
    entrypoints: ["src/main.ts"],
    outdir: ".",
    naming: "main.js",
    format: "cjs",
    target: "browser",
    external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
    sourcemap: isWatch ? "inline" : "none",
    minify: !isWatch,
  });

  if (!result.success) {
    for (const log of result.logs) {
      console.error(log);
    }
    process.exit(1);
  }
}

await runBuild();
if (isWatch) {
  console.log("Built main.js (watch mode not needed for one-shot; re-run on change).");
}
