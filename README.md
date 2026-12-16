# MangaYo! plugins

Plugins that let Claude and ChatGPT/Codex search the catalogue of [MangaYo!](https://mangayo.it), the Italian online
manga shop: live prices (VAT and discounts included), availability, preorders, every edition and volume of a
series, and series subscriptions.

Each plugin is a thin package around the public MangaYo! MCP server, `https://mcp.mangayo.it/mcp`, plus two skills that
tell the assistant how to use it well:

| Skill | What it does |
|---|---|
| `mangayo-catalogue` | Find a volume or series, tell the editions apart, quote price and availability exactly as the shop does, always link the product page |
| `manga-recommendations` | Suggest what to read or give as a gift, and check each suggestion is actually buyable before presenting it |

The server has four read-only tools: `search_products`, `get_product`, `get_related_products` and `get_series`.
Assistants that support MCP Apps show their results as product cards.

No account and no authentication: the server exposes only what any visitor of mangayo.it can see. Buying happens
on mangayo.it.

## Examples

- "Quanto costa One Piece 110 su MangaYo! ed è disponibile?"
- "Su MangaYo! quali volumi di Berserk Deluxe Edition sono disponibili?"
- "Consigliami un manga horror completo sotto i 50 euro, disponibile su MangaYo!."
- "Che edizioni di Dandadan vende MangaYo! e che differenza c'è di prezzo?"
- "Ho finito Chainsaw Man: su MangaYo! cosa c'è di simile?"

No test account is needed: there is no login, and the data is the live public catalogue.

## Privacy and support

- Privacy notice of the server: https://mcp.mangayo.it/privacy. The tools receive only the search text and filters,
  use them to answer and do not store them; logs hold no query and no conversation content.
- Support: servizioclienti@mangayo.it, +39 351 889 4525, https://mcp.mangayo.it/support.
- Shop terms: https://mangayo.it/content/3-termini-e-condizioni.

## Troubleshooting

| Symptom | What to do |
|---|---|
| "The MangaYo! catalogue is temporarily unavailable" | The catalogue did not answer in time. Retry after a minute. |
| HTTP 429 "Too many requests" | More than 60 calls a minute from one address. Wait a minute. |
| No results | Use the Italian title as the shop writes it ("L'attacco dei giganti 3"), fewer words, no price filter. |
| Price differs from the website | Prices are live, cached 60 s; a discount that just started or ended can lag a minute. The cart on mangayo.it is final. |
| An adult title is missing | Adult-only titles are not served to AI assistants; they are on mangayo.it. |
| The tools do not appear | Check the connector URL is `https://mcp.mangayo.it/mcp` and the plugin is enabled (`/plugin` in Claude Code). |

## Policy compliance

Checked against the [Anthropic Software Directory Policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy):
read-only tools with `title`, `readOnlyHint` and `destructiveHint` annotations; tool descriptions that say when to use
them; no conversation data collected, even for logs; no adult content; no instructions loaded from elsewhere;
skills that trigger only on MangaYo! or a buying intent and never steer the user towards the shop. What the server
processes is on its [privacy page](https://mcp.mangayo.it/privacy).

## Layout

```
skills/                          canonical skills (edit these)
plugins/claude/mangayo/          Claude plugin: .claude-plugin/plugin.json, .mcp.json, skills/ (synced copy)
plugins/openai/mangayo/          ChatGPT plugin: plugin.json, mcp.json, skills/ (synced copy); .codex-plugin/ and .mcp.json
                                 are the fallback for older Codex versions, keep them in step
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
`https://mcp.mangayo.it/mcp`. That gives the tools without the skills.

## Release

1. Bump `version` in the three `plugin.json` files and in `.claude-plugin/marketplace.json` (`npm test` checks they match).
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
