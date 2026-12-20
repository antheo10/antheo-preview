# Antheo agent instructions

Read `DESIGN.md` before changing any interface.

## Product and design
- Preserve Antheo's illustrated shop storyworld and the existing business-first information architecture.
- Treat `DESIGN.md` as the visual authority. Extend the existing system; do not introduce a parallel design language.
- Do not create generic SaaS dashboards, gradient hero sections, decorative glassmorphism, random illustrations, or gratuitous motion.
- Keep Instrument Serif + DM Sans as the only type pairing. Reuse existing colour, spacing, radius, and motion tokens.
- Keep business figures grounded in the business engine. Never fabricate data for visual completeness.
- Design all relevant states: empty, loading, partial, error, success, disabled, and keyboard focus.
- Keep mobile layouts first-class. Respect safe areas, 44px touch targets, 16px mobile input text, and reduced motion.

## Implementation
- This repository's preview is a self-contained vanilla HTML/CSS/JavaScript application. Do not introduce React/Tailwind or a build system solely to use a component library.
- Prefer small, scoped changes over another large append-only CSS layer.
- Before adding a CSS rule, search for the existing selector and token. Before deleting a rule, verify that no screen or dynamic state relies on it.
- Avoid adding `!important`. Use it only when a documented legacy cascade conflict makes it necessary.
- Do not add network calls, API credentials, analytics, or external dependencies without an explicit product decision.
- Do not claim that voice AI, OCR, cloud sync, multi-user access, or backend persistence works unless the code actually implements and tests it.

## Review gate
- Check all six primary areas: Today, Advice, Report, Log, Shop, and Ask, plus onboarding and business setup.
- Check narrow mobile widths (320px, 360px, 390px), keyboard-only navigation, visible focus, accessible names, contrast, and reduced motion.
- Check that the same business object and number remain consistent when navigating between screens.
- Check console errors and critical interactions in a real browser before claiming visual QA is complete.
- Record unresolved product/backend gaps in `DESIGN_AUDIT.md`; do not disguise them with UI.


## Automated source validation
- Run `node scripts/validate-preview.mjs` after every source change.
- The GitHub Actions quality workflow runs this check on pushes and pull requests.
- A passing source check is not a substitute for browser-based visual and interaction QA.
