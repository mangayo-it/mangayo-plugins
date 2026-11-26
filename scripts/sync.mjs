// Copies the canonical skills/ into every plugin folder, so Claude and OpenAI ship the same instructions.
// `node scripts/sync.mjs --check` fails instead of writing when a plugin copy has drifted (used by `npm test`).
import { cpSync, readdirSync, readFileSync, rmSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const src = join(root, "skills");
const targets = ["plugins/claude/mangayo/skills", "plugins/openai/mangayo/skills"].map((t) => join(root, t));
const check = process.argv.includes("--check");

function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

let drift = 0;
for (const dst of targets) {
  const want = new Map(files(src).map((f) => [relative(src, f), readFileSync(f, "utf8")]));
  const have = new Map(files(dst).map((f) => [relative(dst, f), readFileSync(f, "utf8")]));
  const same = want.size === have.size && [...want].every(([k, v]) => have.get(k) === v);
  if (same) continue;
  if (check) {
    console.error(`drift: ${relative(root, dst)} differs from skills/ (run npm run sync)`);
    drift++;
  } else {
    rmSync(dst, { recursive: true, force: true });
    cpSync(src, dst, { recursive: true });
    console.log(`synced ${relative(root, dst)}`);
  }
}
process.exit(drift ? 1 : 0);
