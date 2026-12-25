#!/usr/bin/env node
/**
 * Menjalankan skrip npm dengan bahasa situs tertentu (Windows, macOS, Linux):
 *   node scripts/with-lang.mjs en build   →  NEXT_PUBLIC_SITE_LANG=en npm run build
 */
import { spawnSync } from "node:child_process";

const [lang, script] = process.argv.slice(2);
const { status } = spawnSync(`npm run ${script}`, {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, NEXT_PUBLIC_SITE_LANG: lang },
});
process.exit(status ?? 1);
