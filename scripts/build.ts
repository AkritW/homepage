import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const distDir = join(root, "dist");
const tmpCss = join(distDir, ".tailwind.css");

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

const proc = Bun.spawnSync(
  [
    join(root, "node_modules/.bin/tailwindcss"),
    "-i",
    join(root, "src/input.css"),
    "-o",
    tmpCss,
    "--minify",
  ],
  { cwd: root, stdout: "inherit", stderr: "inherit" },
);

if (proc.exitCode !== 0) {
  process.exit(proc.exitCode ?? 1);
}

const css = readFileSync(tmpCss, "utf8").trim();
rmSync(tmpCss, { force: true });

const marker = "<!-- TAILWIND_STYLE -->";
for (const page of ["index.html", "404.html"]) {
  const template = readFileSync(join(root, "src", page), "utf8");
  if (!template.includes(marker)) {
    throw new Error(`Missing ${marker} in src/${page}`);
  }
  const html = template.replace(marker, `<style>${css}</style>`);
  writeFileSync(join(distDir, page), html);
  console.log(`Built dist/${page} (${html.length} bytes)`);
}

const headersSrc = join(root, "src/_headers");
if (existsSync(headersSrc)) {
  copyFileSync(headersSrc, join(distDir, "_headers"));
}
