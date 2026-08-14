# Custom data required by the purelane-* sections

Create these in the dev store admin under **Settings → Custom data** before adding
content in the theme editor. Everything here is referenced by namespace/key or type
handle exactly as written — the section code depends on these exact names.

## 1. Metaobject: `review` (used by Purelane reviews)

Settings → Custom data → Metaobjects → Add definition. Type handle: `review`.

| Field name | Key       | Type                  | Required |
|---|---|---|---|
| Headline   | `headline` | Single line text      | optional |
| Quote      | `quote`    | Multi-line text       | yes |
| Author     | `author`   | Single line text      | yes |
| Context    | `context`  | Single line text      | optional (e.g. "Laundry detergent") |
| Rating     | `rating`   | Integer               | optional, 1–5 |

After creating the definition, add entries under Content → Review (one per
testimonial). In the theme editor, the Purelane reviews section has a "Review"
block per card — each block's setting picks one of these entries.

## 2. Product metafields, namespace `reviews` (used by the shop grid card)

Settings → Custom data → Products → Add definition.

| Name | Namespace and key | Type |
|---|---|---|
| Rating | `reviews.rating` | Decimal |
| Rating count | `reviews.rating_count` | Integer |

Both are optional per product — the rating row on a card only renders when
`reviews.rating_count` is set. Naming matches what review apps like Judge.me/Loox
create automatically, so installing one later can populate these without a code change.

## 3. Product metafields, namespace `combo` (used by combos + hero stage)

Settings → Custom data → Products → Add definition. These apply to "combo"
products — real products you create for each bundle (e.g. "Kitchen Essentials
Combo"), priced with the bundle price as `price` and the sum of the individual
items as `compare_at_price`.

| Name | Namespace and key | Type |
|---|---|---|
| Included products | `combo.included_products` | List of products |
| Item captions | `combo.item_captions` | List of single-line text |
| Flag | `combo.flag` | Single line text (optional, e.g. "Most popular") |
| Description | `combo.description` | Multi-line text |
| Featured | `combo.featured` | Boolean (optional) |

`item_captions` must be entered in the same order as `included_products` — caption
at index 0 describes product at index 0, etc. (e.g. "Cuts grease instantly" for the
kitchen cleaner).

## Why products instead of a metaobject for combos

A combo is a real, purchasable thing with its own price and a product page, so it's
modeled as an actual Shopify product rather than a metaobject — that gets you a real
price/compare-at-price/inventory/checkout flow for free, and the same product can be
referenced directly from a hero slide (Purelane hero → slide block → pick a combo
product) without duplicating any data.

## Tagging used by the shop grid (no metafield needed)

Add one of these tags to a product to show its badge pill on the shop grid card —
no custom field required, just tags:
- `best-seller`
- `new`
- `top-rated`
