# AI workflow notes

## What I delegated
- Reading and mapping the full ~1,700-line prototype (markup, CSS, and the bottom
  `<script>`) into a spec for each of the 5 required sections before writing any Liquid.
- Scaffolding: cloning Dawn as the baseline commit, matching its conventions (scoped
  `{%- style -%}` blocks keyed to `section.id`, `{% schema %}` patterns, snippet
  structure) before adding anything custom.
- Writing all Liquid/CSS/JS for the 5 sections, the shared design tokens, and the
  metaobject/metafield reference doc.
- Generating the product-import CSV and validating it programmatically (see below).
- Self-checking with `shopify theme check` before handing anything back.
- Extracting the prototype's embedded base64 SVG bottle art as standalone image files,
  as a substitute for photography I don't have.

## Where it failed / needed a human
- **The CSV**: first attempt was hand-written with manually-counted commas — wrong
  column count on every row. Fixed by rewriting it as a small generator script that
  builds each row from a keyed object against the exact header array, so column
  alignment can't drift. Should have started there.
- **A real schema bug reached the live theme**: `padding_top`/`padding_bottom` had
  `step: 4` with `default: 34`, which isn't a valid step. Local `theme check` didn't
  flag it — Shopify's server-side validation on upload did, and it took a live debugging
  session (reading terminal error output) to catch. Lesson: passing the local linter is
  necessary but not sufficient; a section isn't verified until it's actually uploaded.
- **Anything account/credential-related had to stay with the human**: Shopify Partner
  signup, `shopify theme dev` login, GitHub authentication. When a `git push` failed on
  a permission mismatch between two GitHub accounts, that also had to be diagnosed and
  resolved by hand (turned out to be a stale local Git credential) rather than worked
  around.
- **A stuck section sync in the Theme Editor** (a section existed, was valid, but
  didn't show in the Add Section picker) took a few rounds of elimination — checked file
  encoding, JSON validity, git tracking, theme ID match — before the actual fix (forcing
  a re-save to trigger re-sync, which is when the real schema error surfaced).

## What I'd systematize for 20 more of these
- A pre-commit check specifically for range-setting `default` vs `step`/`min` alignment,
  since that's a class of bug the standard linter misses entirely.
- Treat any generated CSV/import file as code from the start — build it with a script
  and a header-driven row builder, never hand-type delimited data.
- A standing metafield/metaobject naming convention (namespaces like `reviews.*`,
  `combo.*`) reused across client builds, so this modeling decision doesn't get
  re-litigated per project.
- "Extract embedded design-system assets from the prototype file" as a default first
  move before reaching for stock photography on any similar handoff.
