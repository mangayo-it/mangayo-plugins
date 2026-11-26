---
name: manga-recommendations
description: Recommend manga to read or to give as a gift, and check on MangaYo (mangayo.it) that they can be bought now. Use when the user asks "cosa leggo dopo X", "un manga simile a X", "un regalo per chi ama Y", or wants suggestions by genre, length, age or budget.
---

# Manga recommendations, available on MangaYo

A recommendation is only useful if the user can buy it. Suggest titles first, then check each one with the
MangaYo tools before you present it.

## Steps

1. **Understand the request.** Note any title the user liked, genre, mood, age of the reader, budget, and length.
   A complete short series and a 100-volume series that is still running are very different gifts. If it is
   unclear whether it is a gift or for themselves, or what the budget is, ask once.
2. **Draft candidates.** Use your own knowledge, or `search_products` with a descriptive query
   (`manga horror psicologico`, `shonen sportivo`). The search understands genres. Results carry `genres`,
   `authors` and `description`, so use them to explain why a title fits.
3. **Check every candidate.**
   - For a series, call `get_series` and see what is available. Prefer series whose first volume is in stock.
     A recommendation the reader cannot start is a bad one.
   - For a specific volume, call `search_products`. Set `availableOnly: true` and pass `maxPrice` when there is a
     budget.
4. **Present 3–5 options.** For each give the title, one line on why it fits, how many volumes and whether the
   series is finished (only if the tools or your knowledge are sure), the starting price (`priceEur` of volume 1),
   availability, and the link (`pageUrl`).
5. **Gifts.** Point out a box set or a complete series when one is available. Mention the series subscription
   when the reader will want to keep reading.

## Rules

- Prices, availability and links come only from the tools, and are never estimated (see the mangayo-shopping skill).
- Do not recommend something the tools say is `out_of_stock` without saying so plainly.
- Respect age: for a young reader, avoid titles whose `genres` include adult content (the shop's genres include
  `Hentai`, `Erotico`, `Ecchi`, `Splatter`), and say why you left them out if asked.
