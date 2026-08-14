# Build notes

## What I'd flag about the original file
- The `.hero`, `.reviews` sections sit on a fixed, scroll-crossfading animated background
  (layered gradient "scenes" + turbulence-filtered water SVGs + rising bubbles). It's the
  single most expensive thing in the file relative to what it delivers — pure decoration,
  no content, animated SVG filters running continuously. Kept the gradient crossfade
  (real "colour and behaviour"), cut the water/bubble animation layer.
- The shop grid (`#shop`) actually defines the *same* products twice — Tap Cleaner and
  Kitchen Cleaner each appear twice, once with a simple placeholder graphic and once with
  a much more detailed inline SVG bottle illustration. Reads like unresolved prototype
  iteration rather than an intentional 8-product grid, so I didn't reproduce the
  duplication — built it as a real product grid driven by a collection instead.
- Fonts (Outfit/Inter) were pulled from Google Fonts directly in `<head>`, which is
  render-blocking and not swappable by a merchant. Wired to Shopify's native font
  picker/CDN instead (`var(--font-heading-family)` / `var(--font-body-family)`), so it's
  both faster and a Theme Editor setting.

## What I changed and why
- **Combos are real Shopify products**, not markup. Each combo (e.g. "Kitchen Essentials
  Combo") is its own product with its own price/compare-at-price, plus `combo.*`
  metafields for the included products, per-item captions, an optional flag, and the
  description blurb. This gets real checkout, inventory, and a real product page for
  free, and the hero's 2/3-product carousel slides reuse the same combo products instead
  of duplicating data.
- **Bundle tiers are blocks, not a metaobject.** There are only ever a handful of tiers
  and they're closer to editorial/marketing copy than structured repeatable content, so
  blocks are the right-sized tool — no schema to maintain for 3 items.
- **Reviews are a metaobject** (`review`), since that's genuinely reusable structured
  content with no native Shopify equivalent.
- **Badge pills use product tags** (`best-seller`/`new`/`top-rated`) instead of a
  metafield — one less field for a merchant to manage, and tags are the more idiomatic
  Shopify mechanism for this.
- **Rating fields use Shopify's standard metafield definitions** (`reviews.rating` /
  `reviews.rating_count`), the same namespace review apps like Judge.me populate
  automatically — installing one later won't require touching the theme.
- **Reused Dawn's own systems** rather than reinventing them: `scroll-trigger`/
  `animate--slide-in` for reveal-on-scroll (already reduced-motion-aware and Theme-Editor
  -safe), `product-form.js` for add-to-cart, and Dawn's translation strings for
  add-to-cart/sold-out/unavailable button states.
- **No-image / sold-out / long-title** are handled structurally, not with special-cased
  markup: `placeholder_svg_tag` for missing images (Shopify's own mechanism),
  `variant.available` for sold-out state (disables the form, swaps the label), and CSS
  `line-clamp` for long titles (so layout never breaks regardless of title length).

## What I'd do with more time
- Port the nav/ticker/progress-rail/sticky-CTA chrome and the remaining bonus sections
  (ingredients, pillars, proof/stats, full range strip, categories, trust bar, signup).
- Real product photography in place of the extracted prototype bottle art.
- A proper Lighthouse pass with real images in place (current build is untested for CWV
  with real image weights).
- Wire `shopify theme check` into CI so schema issues are caught before merge — one real
  bug (see AI workflow notes) only surfaced on live upload, not the local linter.
- Accessibility pass with an actual screen reader, not just semantic-markup review.
