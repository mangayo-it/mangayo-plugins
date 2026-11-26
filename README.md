# MangaYo plugins

Plugins that let Claude and ChatGPT/Codex search the catalogue of [MangaYo](https://mangayo.it), the Italian online
manga shop: live prices (VAT and discounts included), availability, preorders, every edition and volume of a
series, and series subscriptions.

Each plugin is a thin package around the public MangaYo MCP server
([mangayo-it/mangayo-mcp](https://github.com/mangayo-it/mangayo-mcp), `https://mcp.mangayo.it/`) plus two skills
that tell the assistant how to use it well:

| Skill | What it does |
|---|---|
| `mangayo-shopping` | Find a volume or series, tell the editions apart, quote price and availability exactly as the shop does, always link the product page |
| `manga-recommendations` | Suggest what to read or give as a gift, and check each suggestion is actually buyable before presenting it |

No account and no authentication: the server exposes only what any visitor of mangayo.it can see. Buying happens
on mangayo.it.

## Layout

```
skills/                          canonical skills (edit these)
plugins/claude/mangayo/          Claude plugin: .claude-plugin/plugin.json, .mcp.json, skills/ (synced copy)
plugins/openai/mangayo/          ChatGPT/Codex plugin: .codex-plugin/plugin.json, .mcp.json, skills/ (synced copy)
.claude-plugin/marketplace.json  Claude Code marketplace
.agents/plugins/marketplace.json Codex marketplace
scripts/                         sync, validate, package
```

The skills live once in `skills/` and are copied into each plugin, because a plugin is installed as a self-contained
folder. After editing a skill run `npm run sync`; `npm test` fails if a copy has drifted.

## Install

**Claude Code**

```
/plugin marketplace add mangayo-it/mangayo-plugins
/plugin install mangayo@mangayo
```

**Codex**

```
codex plugin marketplace add mangayo-it/mangayo-plugins
```

then install `mangayo` from `/plugins`.

**Claude (claude.ai, desktop) and ChatGPT, without the plugin**: add a custom connector with the URL
`https://mcp.mangayo.it/`. That gives the tools without the skills.

## Release

1. Bump `version` in both `plugin.json` files and in `.claude-plugin/marketplace.json` (`npm test` checks they match).
2. `npm test && npm run package`: writes `dist/mangayo-claude-<v>.zip` and `dist/mangayo-openai-<v>.zip`.
3. Claude: upload the ZIP in claude.ai, or submit the repo to the Anthropic plugin directory.
   ChatGPT: submit from the OpenAI Platform dashboard. It needs a verified organisation, the domain check served by
   the MCP server at `/.well-known/openai-apps-challenge`, screenshots and test prompts.

## Development

Point a local copy at another server (for example staging) by editing `.mcp.json` in a scratch copy, then:

```
claude --plugin-dir ./plugins/claude/mangayo
```

## License

MIT
