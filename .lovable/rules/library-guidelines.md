# The Detail Shop — Guidelines

## Components

The design system exports these components — import them from `@ws-66a4036382ddd107e857/4a049631-ee71-5fcb-ba13-f5fc029a592f` and compose them before building anything from scratch:

`PorscheCoatingScene`

Per-component details (import stanzas, props, variants, examples) live in `.lovable/rules/libraries/{slug}/components.md` — on disk, not auto-loaded. Read that file or the component source when the name alone isn't enough.

## Theme Files

The design system's theme is delivered through the following files. The author's original source files carry the full wiring the design system needs — variable declarations, framework-specific directives, provider objects, etc. — and are the canonical import target.

- `@ws-66a4036382ddd107e857/4a049631-ee71-5fcb-ba13-f5fc029a592f/styles.css` (source — preferred import)
- `@ws-66a4036382ddd107e857/4a049631-ee71-5fcb-ba13-f5fc029a592f/dist/tokens.css` (auto-generated flat list of CSS custom properties — a raw-values fallback only; does NOT carry framework-specific wiring that the source files above provide)

