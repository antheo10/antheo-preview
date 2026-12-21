# Antheo design system

> Product interface contract. This document is the single source of truth for visual decisions in the Antheo preview.

## Product character

Antheo is a business companion for independent shop owners. It should feel like one carefully authored world: a real shop, its owner, familiar objects, and a growing understanding of the business.

The interface is an **illustrated editorial storybook**, not a generic SaaS dashboard. The recurring shop environment is a product asset and a narrative anchor. Screens should feel like different views of the same place and business, not unrelated templates.

## Non-negotiable visual direction

- Preserve the midnight-blue sky, stars, moon, rolling hills, and geometric storefront.
- Preserve the owner/shopkeeper motif and recurring business objects across Today, Advice, Report, Log, Shop, and Ask.
- Use a restrained palette: midnight navy, warm ivory, forest/sage, and brass as a rare accent.
- Use flat colour fields and deliberate hairlines. Avoid decorative gradients, random illustrations, gratuitous blur/glass, glowing borders, and generic dashboard cards.
- Every screen must share the same grid, edge alignment, spacing rhythm, navigation, control language, and hierarchy.
- Give each screen one clear visual priority. Do not make every card, number, and label compete.
- Use real business data and meaningful empty states. Never invent example performance numbers in a live state.

## Typography

One family pair only:
- **Instrument Serif**: editorial headlines, selected story moments, and restrained italic emphasis.
- **DM Sans**: navigation, body copy, controls, labels, tables, and data.

Legacy font aliases `--serif`, `--cover`, `--jost`, and `--display` must resolve to this pair. The final canonical type layer must be placed after every legacy style block so later CSS cannot silently override it. Gloock and Jost may remain embedded for historical compatibility, but no live component may request them. Use tabular numerals for comparable financial values.

## Colour semantics

- Navy: primary environment, navigation, and high-attention surfaces.
- Warm ivory: reading surfaces and calm content areas.
- Forest/sage: positive movement, growth, and healthy status.
- Brass: focus, selected moments, and important actions; use sparingly.
- Red: loss, risk, or destructive action.
- Yellow/brass: caution and uncertainty.

Never communicate status through colour alone. Pair colour with a label, icon, or plain-language explanation.

## Components and layout

- One page header pattern, one section-title hierarchy, one data-row pattern, and one control language.
- Use consistent component spacing and nested radii. Avoid one-off card treatments unless the content itself needs a distinct semantic treatment.
- Align content to shared left and right edges. Use optical alignment where it improves the result.
- Keep financial figures readable and stable; use tabular numerals and consistent currency precision within a context.
- Use native buttons for actions and links for navigation. Icon-only controls require accessible names.
- Mobile tap targets should be at least 44 × 44 CSS pixels. Inputs must use at least 16px text on mobile.
- Keyboard focus must be visible and unobscured. Respect reduced-motion preferences.
- Empty, loading, partial, error, and success states are part of the design, not afterthoughts.

## Motion

Motion explains continuity, hierarchy, and state. It must not become decoration.
- **Immediate feedback:** 90–120ms for pressed/selected feedback. Frequent controls should feel instant.
- **Micro transitions:** 140–180ms for toggles, disclosure, and local state changes.
- **Navigation:** 280–340ms for screen changes; preserve scroll and context.
- **Story/object transitions:** 380–560ms only when the same business object visibly travels or changes state.
- Use the shared `--ease` curve. Avoid mixing spring, bounce, blur, and linear easing without a specific physical reason.
- One focal motion per screen. No simultaneous decorative entrances on every card or row.
- Prefer opacity and transform; do not animate layout dimensions or expensive filters.
- Do not animate financial values again when the same value moves between screens.
- Never make a user wait for a decorative sequence before they can act.
- Honour `prefers-reduced-motion` by removing non-essential movement, not merely slowing it.

## Voice and AI interaction

- Voice is the primary capture path, but typed input must remain equally usable.
- Show what Antheo heard, what it inferred, and what it is about to record as distinct states.
- Let the owner correct structured data before committing it.
- Never imply an AI model, cloud sync, OCR, or external integration is active unless the implementation actually calls it.
- Answers must use the business engine's computed values; do not invent financial figures.

## Design references incorporated

These resources inform the craft and review process; they are not a mandate to copy their visual styles or React components.

1. [AffectUI](https://www.affectui.com/) — clear agent states, useful feedback, coherent component primitives. Antheo is currently vanilla HTML/CSS/JS, so React components are not transplanted.
2. [Impeccable](https://impeccable.style/) — document the design system, audit before polishing, preserve decisions.
3. [Taste Skill](https://github.com/Leonxlnx/taste-skill) — strong art direction, product-specific visual language, browser-based finish checks.
4. [Make Interfaces Feel Better](https://github.com/jakubkrehel/make-interfaces-feel-better) — optical alignment, hit areas, typography, icon states, and interaction details.
5. [ThinkUI](https://thinkui.xyz/) — use real shipped-product references to resolve concrete design questions; never copy a screen without understanding its context. Its authenticated reference service is not assumed to be connected.
6. [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) — accessibility, responsive behaviour, semantic controls, performance, and complete states.
7. [Anti UI Slop](https://uizze.com/) — start from the product and its existing design language; avoid generic templates and run a finish gate.
8. [Emil Design Engineering](https://github.com/emilkowalski/skills) — deliberate interaction states, restrained motion, and polish in the details.

## Change discipline

Before adding a component or screen:
1. Identify the user task and the business object it operates on.
2. Reuse the existing design tokens and component patterns.
3. Check how the same object appears in other screens.
4. Design empty, partial, error, success, and keyboard states.
5. Check narrow mobile widths, safe areas, focus, and reduced motion.
6. Remove obsolete CSS/JS only after confirming no live screen or interaction depends on it.

Do not add a new font, colour, radius scale, shadow style, navigation pattern, or motion system without updating this document and explaining why the existing system cannot serve the need.


## Finish standard

A screen is not finished because it is attractive in isolation. It must pass these checks:
- **Composition:** one clear focal point, deliberate negative space, consistent optical edges, no unexplained empty masthead or clipped content.
- **Typography:** one editorial voice and one interface voice; deliberate line breaks; no fallback font surprises; figures align when compared.
- **Shape:** use the existing radius scale with consistent nesting; square or sharp-edged elements are reserved for the storybook's intentional geometric motifs, not applied randomly.
- **Motion:** each animation has a user-facing purpose, correct origin, stable surrounding layout, reversible interruption, and reduced-motion behavior.
- **States:** empty, partial, loading, error, success, disabled and focus states are designed, not improvised.
- **Phone QA:** inspect 320, 360, 390 and 430 CSS-pixel widths; check safe areas, keyboard, scrolling, sticky navigation, and long business/product names.
- **Restraint:** remove any ornament that does not reinforce the shop storyworld or explain a business state.

## Cinematic material pass

The cinematic reference informs material and interaction craft, not a replacement brand identity. The implementation keeps the existing midnight/ivory shop storyworld and business-first hierarchy.

- Atmosphere stays in the scene and shell: restrained ambient light, soft depth, and a translucent top bar.
- Translucency is selective: bottom navigation, contextual controls, and the Ask composer. Reading surfaces remain legible and primarily opaque.
- Navy financial surfaces use quiet layered depth and a fine inner highlight; flat reading cards retain their paper character.
- The Today profit figure receives the editorial serif role; labels, controls, and supporting data remain DM Sans.
- Motion is limited to press feedback and small object responses. No pointer-following effects, gratuitous glow, or animated card entrances.
- The existing storefront, landscape, moon, owner motif, palette, and navigation remain the identity anchors.


## Dramatic editorial overhaul — 22 December 2026

The interface has been re-composed around a clear night-shop / printed-ledger contrast. Today now gives the profit figure a dedicated dark editorial field, Business uses an asymmetrical set of operational tiles, and Report, Advice, Shop and Log share a consistent page grid, heading scale, control treatment and navigation. This is a visual layer only: it does not change business calculations, storage, capture, or AI capabilities. The original moonlit storefront world, navy/ivory/forest/brass palette, Instrument Serif + DM Sans pairing, and recurring shop objects remain the identity anchors.
