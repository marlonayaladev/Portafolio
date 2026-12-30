#!/usr/bin/env node
/*
 * Publica el portafolio en GitHub Pages (https://marlonayaladev.github.io/Portafolio/).
 *
 *   npm run deploy:pages
 *
 * Construye el export estático con basePath /Portafolio y lo sube a la rama
 * `gh-pages` (forzado: es solo el build). En GitHub, Pages debe estar
 * configurado con "Deploy from a branch" → rama `gh-pages` → carpeta `/ (root)`.
 */
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = "https://github.com/marlonayaladev/Portafolio.git";

const run = (cmd, args, opts = {}) => {
  const result = spawnSync(cmd, args, {
    stdio: "inherit",
    cwd: opts.cwd || root,
    env: { ...process.env, ...(opts.env || {}) },
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

// 1) Build con el subpath de GitHub Pages
run("npm", ["run", "build"], { env: { NEXT_PUBLIC_BASE_PATH: "/Portafolio" } });

// 2) Copiar out/ a una carpeta temporal + .nojekyll (para que sirva /_next)
const stage = path.join(tmpdir(), "portafolio-gh-pages");
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
cpSync(path.join(root, "out"), stage, { recursive: true });
writeFileSync(path.join(stage, ".nojekyll"), "");

// 3) Publicar en la rama gh-pages
run("git", ["init", "-q", "-b", "gh-pages"], { cwd: stage });
run("git", ["add", "-A"], { cwd: stage });
run(
  "git",
  ["-c", "user.name=Marlon", "-c", "user.email=iammarlonayala@gmail.com", "commit", "-q", "-m", "deploy-gh-pages"],
  { cwd: stage },
);
run("git", ["push", "-f", repo, "gh-pages"], { cwd: stage });
rmSync(stage, { recursive: true, force: true });

console.log("\nListo: rama gh-pages actualizada → https://marlonayaladev.github.io/Portafolio/");
