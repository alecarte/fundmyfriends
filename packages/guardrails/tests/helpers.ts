import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";

export function repoRoot(): string {
  let dir = process.cwd();
  while (!existsSync(join(dir, "pnpm-workspace.yaml"))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error("repo root not found");
    dir = parent;
  }
  return dir;
}

export interface SqlFile {
  path: string;
  sql: string;
}

/** All Supabase migrations, in order, with SQL comments stripped. */
export function migrations(): SqlFile[] {
  const dir = join(repoRoot(), "packages/db/supabase/migrations");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".sql"))
    .sort()
    .map((f) => ({
      path: join(dir, f),
      sql: readFileSync(join(dir, f), "utf8")
        .replace(/--[^\n]*/g, "")
        .toLowerCase(),
    }));
}

/** Recursively list files under a directory, filtered by extension. */
export function listFiles(dir: string, exts: string[]): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...listFiles(full, exts));
    else if (exts.some((e) => entry.endsWith(e))) out.push(full);
  }
  return out;
}

export function appDir(): string {
  return join(repoRoot(), "apps/web/app");
}

export function rel(p: string): string {
  return relative(repoRoot(), p);
}
