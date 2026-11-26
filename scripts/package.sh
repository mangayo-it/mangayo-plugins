#!/usr/bin/env bash
# Builds the uploadable ZIPs into dist/: one per platform (claude.ai upload, OpenAI plugin submission).
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/sync.mjs --check
node scripts/validate.mjs
rm -rf dist && mkdir -p dist
version=$(node -p 'require("./plugins/claude/mangayo/.claude-plugin/plugin.json").version')
for platform in claude openai; do
  (cd "plugins/$platform/mangayo" && zip -qr -X "../../../dist/mangayo-$platform-$version.zip" . -x '.DS_Store')
done
ls -l dist
