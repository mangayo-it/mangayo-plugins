// Sanity checks on the manifests: valid JSON, same version everywhere, every skill has name and description.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const errors = [];

const claude = read("plugins/claude/mangayo/.claude-plugin/plugin.json");
const openai = read("plugins/openai/mangayo/.codex-plugin/plugin.json");
const openaiRoot = read("plugins/openai/mangayo/plugin.json");
const claudeMcp = read("plugins/claude/mangayo/.mcp.json");
const openaiMcp = read("plugins/openai/mangayo/mcp.json");
const codexMcp = read("plugins/openai/mangayo/.mcp.json");
const claudeMarket = read(".claude-plugin/marketplace.json");
read(".agents/plugins/marketplace.json");

const versions = new Set([claude.version, openai.version, openaiRoot.version, claudeMarket.plugins[0].version]);
if (versions.size !== 1) errors.push(`versions differ: ${[...versions].join(", ")}`);
const urls = new Set([claudeMcp, openaiMcp, codexMcp].flatMap((m) => Object.values(m.mcpServers).map((s) => s.url)));
if (urls.size !== 1) errors.push(`the plugins point at different MCP URLs: ${[...urls].join(", ")}`);
// OpenAI's portal reads the sign-in settings from mcp.json: the server has none.
if (openaiMcp.mcpServers["mangayo-catalogue"].extensions["com.openai"].auth.type !== "none") errors.push("OpenAI auth must be none");
// OpenAI's review wants exactly five positive and three negative cases, the same in both manifests.
const cases = [openaiRoot, openai].map((m) => m.extensions["com.openai"].review.test_cases);
if (cases[0].positive.length !== 5 || cases[0].negative.length !== 3) errors.push("OpenAI review needs 5 positive and 3 negative test cases");
if (JSON.stringify(cases[0]) !== JSON.stringify(cases[1])) errors.push("the two OpenAI manifests have different test cases");
for (const p of ["claude/mangayo/.claude-plugin/icon.png", "openai/mangayo/assets/mangayo-app-icon.png"]) if (!existsSync(join(root, "plugins", p))) errors.push(`${p}: icon missing`);
if (/(mcp|plugin)$/i.test(openai.interface.displayName)) errors.push("OpenAI displayName must not end in MCP or Plugin");

for (const name of readdirSync(join(root, "skills"))) {
  const text = readFileSync(join(root, "skills", name, "SKILL.md"), "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm || !/^name: /m.test(fm[1]) || !/^description: /m.test(fm[1])) errors.push(`skills/${name}: missing frontmatter`);
  else if (!fm[1].includes(`name: ${name}`)) errors.push(`skills/${name}: name does not match folder`);
}

if (errors.length) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log("manifests ok");
