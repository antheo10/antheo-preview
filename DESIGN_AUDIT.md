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
| Interaction | 306 interactive controls and 96 explicit `aria-label` attributes were found by static scan. This is not proof that all remaining controls have accessible names; browser/accessibility-tree review is still needed. | High |
| Mobile | Some controls are styled below the recommended 44px target and inputs need a consistent 16px floor. A final interaction layer now reinforces these requirements. | Improved |
| Persistence | The current adapter stores business operations in browser `localStorage`; there is no network API or IndexedDB implementation in this preview. Data is not synchronised between devices or users. | Product/backend gap |
| AI | The optional LLM is explicitly set to `null`. Ask currently falls back to deterministic business-engine answers. Do not market this prototype as having a live LLM assistant. | Product/backend gap |
| Voice | Capture uses browser `SpeechRecognition` / `webkitSpeechRecognition`. Availability and recognition quality depend on the browser; there is no MediaRecorder upload pipeline in this file. Typed entry remains necessary. | Product/backend gap |
| Language | The account/settings copy says Indonesian is planned; the interface is currently English-first. | Product gap |
| Deployment | The repository is public and has `index.html` on `main`. The GitHub Pages URL was not verifiable during this audit, so deployment status is not asserted. | Verify |
| QA | Source inspection does not replace rendering the app at mobile/desktop sizes or testing every flow in a browser. | Required |

## Product gaps to close before production

1. **Backend persistence and recovery:** replace browser-only storage with authenticated server persistence, backups, migrations, and a tested export/import recovery path.
2. **Identity and access:** define owner, outlet PIC, cashier, and multi-outlet permissions; add tenant isolation and auditability on the server.
3. **Voice capture:** add a reliable capture/transcription pipeline, explicit permission/error states, editable structured extraction, and confirmation before committing.
4. **AI boundary:** connect a real model only after the deterministic business engine and number-grounding rules are enforced server-side. Keep a useful no-AI fallback.
5. **Indonesia readiness:** complete Bahasa Indonesia, locale-aware dates/numbers, IDR formatting, and local business terminology.
6. **Receipt capture:** define image/PDF intake, OCR/extraction, duplicate detection, line-item correction, and reconciliation states if receipt capture is in the product scope.
7. **Operational resilience:** handle offline/slow network, retries, duplicate submissions, conflicts, and device changes.
8. **Automated verification:** add unit tests for financial calculations and business rules, plus browser tests for onboarding, voice/typed capture, record correction, outlet switching, reports, and export/import.

## Browser finish gate

Not yet completed in this source-only pass:
- Render and inspect at 320px, 360px, 390px, tablet, and desktop.
- Verify all navigation and sheets, especially Log tray, Ask, and report period transitions.
- Verify keyboard order, focus return from sheets, screen-reader names, and contrast.
- Test voice unsupported/denied/interrupted states in Safari and Chromium.
- Confirm no console errors and no layout shift or horizontal overflow.
