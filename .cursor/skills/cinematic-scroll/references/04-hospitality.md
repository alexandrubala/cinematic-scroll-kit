# 04 — Hospitality sites

Primary vertical: restaurants, wine bars, hotels, chef's tables. Engine is generic; this is the page recipe.

## Who this is for

High-intent brand sites where atmosphere sells the booking. Not delivery menus, not pizza-by-the-slice conversion pages.

## Page spine

```
Navbar (name, Menu, Visit, Reserve)
Hero sequence          ← video 1
Story / chef (short)
Second sequence        ← video 2 (kitchen, dining room, or craft)
Menu highlights        ← 6–12 dishes, not the full PDF
Visit                  ← hours, address, map link, dress code
Reserve                ← WhatsApp / form / OpenTable
Footer
```

Optional third sequence only if the films are distinct (e.g. guest room for a hotel).

## Copy rules

- One idea per heading. No fake Michelin poetry.
- Eyebrow = location or service line (`București · Fine dining`), not a HUD serial number.
- Beats on the canvas are short: a dish name, a chef line, a house rule — not movie quotes.
- Language: use `config.locale`. Do not mix RO/EN in one heading unless the brand does.

## Menu section

Render `config.menu` grouped by `group`. Each item: name, note, price. If they have a full PDF, link it — do not dump 80 items on a cinematic page.

## Booking

`config.booking.type`:

| type | Action |
|------|--------|
| `whatsapp` | `https://wa.me/<e164>` with a prefilled message |
| `tel` | `tel:` |
| `opentable` / `sevenrooms` / `url` | outbound link |
| `form` | simple name / date / covers form (Turnstile if Cloudflare) |

Do not embed a heavy widget above the fold.

## Mobile

Most restaurant traffic is a phone. Check:

- Canvas zoom 1.3× already in the engine
- Reserve CTA visible in the navbar on small screens
- Hours and Google Maps link above the fold of Visit
- Beats stack as cards, not a 420px right column

## What not to clone from the demo

No arc reactors, no “systems nominal”, no gold HUD corners unless the brand is explicitly sci-fi. Hospitality chrome is quiet: small type, warm accent, lots of black around the food.
