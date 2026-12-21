# Antheo preview audit

Date: 20 December 2026  
Target: public preview repository, `antheo10/antheo-preview`  
Scope: static source inspection of `index.html`; a real-browser visual and interaction pass is still required.

## Changes applied

- Added a documented design authority in `DESIGN.md`.
- Added repository-wide implementation and review rules in `AGENTS.md`.
- Added a small final quality layer to `index.html` to alias legacy display fonts to the chosen Instrument Serif + DM Sans pair, strengthen visible keyboard focus, improve mobile input sizing and tap targets, and reinforce reduced-motion/forced-colour behaviour.
- Preserved the existing storefront illustration, business logic, navigation, and screen compositions.

## Static findings

| Area | Finding | Priority |
|---|---|---|
| CSS architecture | 56 style blocks and a large append-only override history. There are 625 `!important` declarations. This is the main source of future styling drift. | High |
| Typography | Legacy font aliases include Instrument Serif, DM Sans, Gloock, and Jost. The final quality layer maps the legacy aliases back to the two-family system. | Fixed in preview |
| Interaction | 306 interactive controls and 96 explicit `aria-label` attributes were found by static scan. Dispatch is delegated through `ACT` plus dedicated submit/change handlers. This is not proof that all remaining controls have accessible names; browser/accessibility-tree review is still needed. | High |
| Mobile | Some controls are styled below the recommended 44px target and inputs need a consistent 16px floor. A final interaction layer now reinforces these requirements. | Improved |
| Persistence | The primary adapter stores business operations in browser `localStorage`. An optional host integration (`window.claude.use('user')` and `window.claude.use('db')`) can load and sync operation records and the business registry when the host SDK is available. Without that host capability, the app remains local to the browser. This is not a general-purpose authenticated backend contract, and conflict handling, authorization boundaries, backup guarantees, and production recovery still need verification. | Conditional capability; production gap |
| AI | The optional LLM is explicitly set to `null`. Ask currently falls back to deterministic business-engine answers. Do not market this prototype as having a live LLM assistant. | Product/backend gap |
| Voice | Capture uses browser `SpeechRecognition` / `webkitSpeechRecognition`. Availability and recognition quality depend on the browser; there is no MediaRecorder upload pipeline in this file. Typed entry remains necessary. | Product/backend gap |
| Language | The account/settings copy says Indonesian is planned; the interface is currently English-first. | Product gap |
| Deployment | GitHub Pages deploys the repository root on pushes to `main`. The latest verified deploy run before the final copy correction completed successfully; each later commit is checked against its own workflow run. | Active |
| QA | Source inspection does not replace rendering the app at mobile/desktop sizes or testing every flow in a browser. | Required |

## Product gaps to close before production

1. **Backend persistence and recovery:** replace browser-only storage with authenticated server persistence, backups, migrations, and a tested export/import recovery path.
2. **Identity and access:** define owner, outlet PIC, cashier, and multi-outlet permissions; add tenant isolation and auditability on the server.
3. **Voice capture:** add a reliable capture/transcription pipeline, explicit permission/error states, editable structured extraction, and confirmation before committing.
4. **AI boundary:** connect a real model only after the deterministic business engine and number-grounding rules are enforced server-side. Keep a useful no-AI fallback.
5. **Indonesia readiness:** complete Bahasa Indonesia, locale-aware dates/numbers, IDR formatting, and local business terminology. The current settings copy says Indonesian is planned.
6. **Receipt capture:** define image/PDF intake, OCR/extraction, duplicate detection, line-item correction, and reconciliation states if receipt capture is in the product scope.
7. **Operational resilience:** handle offline/slow network, retries, duplicate submissions, conflicts, and device changes.
8. **Automated verification:** add unit tests for financial calculations and business rules, plus browser tests for onboarding, voice/typed capture, record correction, outlet switching, reports, and export/import.

## Automated source checks

A dependency-free Node validator now checks the HTML shell, document metadata, inline JavaScript syntax, CSS block balance, typography aliases, and reduced-motion support. It runs on pushes and pull requests through `.github/workflows/quality.yml`. The validator passed on commit `7c1f26f705414cd68bf5073fb1a755feeb93bf82`; the subsequent copy-only change must pass its own run before being considered verified.

## Browser finish gate

The GitHub Pages deployment workflow is configured. A successful deployment run was verified for commit `fb8feadbbee9132a3d1de53bb0384e7754b4b1c8`; this does not substitute for inspecting the rendered site. Not yet completed in this source-only pass:
- Render and inspect at 320px, 360px, 390px, tablet, and desktop.
- Verify all navigation and sheets, especially Log tray, Ask, and report period transitions.
- Verify keyboard order, focus return from sheets, screen-reader names, and contrast.
- Test voice unsupported/denied/interrupted states in Safari and Chromium.
- Confirm no console errors and no layout shift or horizontal overflow.


## Follow-up source review

- The action system is delegated through a central `ACT` map; the first static scan that compared action names only with `UI.*` methods produced false positives. Special submit/change handlers and later `ACT` extensions are part of the dispatch contract.
- A number of apparent duplicate HTML IDs are inside template strings and are instantiated in mutually exclusive flows; the static text scan cannot establish whether runtime duplicates occur. Verify the rendered DOM during browser QA.
- The preview contains a receipt camera/upload surface, but its own source describes receipt reading as simulated. Do not describe this as production OCR.
- Voice uses browser SpeechRecognition and preserves typed alternatives; actual support varies by browser and device.
- A source-only pass cannot certify visual spacing, clipping, contrast, runtime exceptions, screen-reader announcements, or successful end-to-end data flows. Those require a real browser and representative test data.


## Final copy and state clarity pass

- The prototype tester copy now distinguishes browser-local storage from the optional private account sync available in a supported host. It no longer says that nothing is shared in all cases.
- Receipt image intake remains explicitly labelled as a simulation; the photo is displayed while a sample receipt is used to demonstrate the review flow.
- Subscription plan switching remains a prototype simulation in the tester area, not billing or entitlement enforcement.


## Visual-system audit and repair — 21 December 2026

### Static findings
- The page contained 57 separate style blocks, with a long sequence of overlapping visual revisions.
- Typography declarations referenced legacy Gloock and Jost names even though the embedded font pair is Instrument Serif and DM Sans. This created inconsistent font resolution and visual hierarchy.
- The mobile navigation was changed to an inset width below 390px while the app frame and content remained full width, producing inconsistent horizontal alignment.
- A late quality layer made section headings and rows wrap broadly, which could misalign headings, controls and data.
- Buttons inherited multiple incompatible treatments: square corners, pill corners, different heights, uppercase tracking and local overrides.
- Motion had accumulated across staggered text, animated charts, object fills, blur/translate entrances, view transitions and pointer-position decoration.
- The decorative pointer-tracking layer used a MutationObserver and pointermove handler without improving a business task.

### Repairs applied
- Added a final, explicit visual system that resolves all legacy type aliases to the embedded Instrument Serif + DM Sans pair.
- Re-established shared content gutters and aligned section headings, cards, rows, page headers and bottom navigation to the 430px app frame.
- Normalised primary, secondary, destructive and quiet button styles, control radii, touch targets and focus visibility.
- Removed decorative gradients from key card surfaces and returned them to flat navy/forest/ivory fields.
- Reduced motion to short state feedback and a restrained screen fade; removed decorative stagger/blur/chart animations and pointer tracking.
- Kept the existing business engine, screen information architecture, data and navigation actions unchanged.

### Verification status
- The source validator checks HTML metadata, inline JavaScript syntax, CSS block balance, font aliases, reduced-motion support and presence of this final visual layer.
- A successful source check does not prove visual alignment in Safari or Chromium. Browser screenshots and interaction checks at 320px, 360px, 390px and desktop remain a required final gate. Do not describe the interface as fully browser-verified until that gate has been completed.


## Correction — 21 December 2026

The global visual override introduced in the previous visual repair caused regressions on the live mobile interface. The user-provided screenshots show dark-on-dark text, large empty areas, clipped page content and an overbearing navigation treatment. Those are not acceptable results.

The override has been removed in full. This restores the original page-specific visual rules and theme tokens rather than imposing a global paper background, global typography substitutions, forced non-wrapping rows, and a one-size-fits-all navigation layout across screens with different structures.

The decorative pointer-tracking script remains removed. No new global layout override is being added in this correction. Re-run the source checks and complete browser-based mobile visual QA before making further design changes.


## Typography cascade correction — 21 December 2026

The first canonical typography layer was inserted before later legacy style blocks, so its aliases could still be overridden. That placement was incorrect. The layer has now been moved to the final position in the document's style cascade, immediately before the closing body tag. The final layer explicitly maps `--serif` and `--cover` to the embedded Instrument Serif face, and `--jost` and `--display` to DM Sans. The source validator now checks that this is the last style block and that both font roles and all aliases are present.

The embedded Gloock and Jost font-face declarations remain in the file as legacy assets; they are not intended to be used by live components. This is a cascade-level correction, not proof of actual rendered font appearance. Safari/iOS screenshots and computed-font inspection are still required.


## Dramatic visual overhaul — 22 December 2026

- Re-composed Today around a dark editorial profit feature and a clearly separated attention area.
- Rebuilt the Business overview into an asymmetric operational tile layout.
- Unified page headers, section titles, list rows, action controls, and bottom navigation across Report, Advice, Shop, and Log.
- Kept the change visual-only; domain calculations and persistence code were not changed.
- Automated source validation and deployed browser checks are still required. No claim is made here that a human visual/accessibility review has been completed.
