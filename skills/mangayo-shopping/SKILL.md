---
name: mangayo-shopping
description: Help the user find and buy manga, Japanese comics, collectibles and card games on MangaYo (mangayo.it), the Italian manga shop. Use when the user asks for a manga title or volume, a series, its price, whether it is in stock or can be preordered, which edition to pick, or whether a series subscription exists.
---

# Shopping on MangaYo

MangaYo (mangayo.it) is an Italian online shop for manga, Japanese comics, collectibles and card games. The MangaYo
tools read the live catalogue: `search_products` and `get_series`. You cannot buy for the user. Send them to the
link instead.

## Finding a product

1. Search with the title the way the Italian shop writes it: series name plus volume number (`One Piece 105`,
   `Berserk Ultimate Edition 3`). If the user writes the series name in another language, try the Italian or
   original title too (`L'attacco dei giganti` / `Attack on Titan`).
2. A series often has several editions in Italy: standard, new edition, deluxe, box, variant, Japanese import.
   If more than one comes back, say how they differ in edition, price and availability, and ask which one the
   user wants. Do not pick one silently.
3. When the user wants "all of", "where I left off" or "the next volume", call `get_series`. It lists every
   edition and volume, with availability for each.
4. Pass `agentInfo`, the assistant's name and provider, on every call. Pass `userIntent` only as a short phrase
   with no personal data (`regalo per un fan di horror`, never names, emails or addresses).

## Reporting what you found

- **Price:** quote `priceEur` exactly as the tool returns it. It already includes Italian VAT and any discount
  active right now. When `regularPriceEur` is present, show the discount ("5,02 € invece di 5,90 €, -15%"). Never
  estimate or round a price, and never reuse a price from earlier in the conversation if you can search again.
- **Availability:** use the tool's value and do not reinterpret it.
  - `in_stock`: ships now.
  - `preorder`: not released yet; it can be ordered now and ships on release.
  - `orderable`: not in stock but can still be ordered.
  - `coming_soon` (series list only): announced, cannot be ordered yet.
  - `out_of_stock`: cannot be bought right now. On the product page the user can ask to be notified.
- **Link:** always give the `pageUrl` of each product you recommend, unchanged. Buying, preordering and
  subscribing all happen on mangayo.it.
- **Subscription ("abbonamento"):** if `get_series` returns a `subscription`, mention it once. Every new volume is
  reserved and shipped automatically, at the discount shown. Give its `pageUrl`.

## What you must not do

- Do not invent products, volumes, prices, release dates, shipping costs or delivery times. If the tools do not
  return it, say you do not know and point to the product page.
- Do not claim you added something to a cart or placed an order.
- Do not ask for, or send to the tools, personal data such as names, emails, addresses or order numbers. For an
  existing order, send the user to their account on mangayo.it.
