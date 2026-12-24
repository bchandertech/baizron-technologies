# Sprint tracker

This tracker preserves the sprint sequence and acceptance criteria from the Build Specification. The overall delivery timeline is a target that begins only after Sprint 0 is complete; it is not a launch promise.

## Current status

- **Current sprint:** Sprint 3 — Homepage; the approved Hero Banner is in progress. Sprint 2 Footer and custom 404 are implemented and locally verified. Header is provisionally approved for continued development; final visual approval is planned with the Hero.
- **Sprint 0 status:** Owner-approved deferrals remain pending. External business setup, domain, hosting, email, analytics, and credentials do not block local development, local previews, or tests.
- **Sprint 1 status:** Local formatting, lint, typecheck, unit/integration coverage, audit, static preview build, Playwright/axe, and the production pending-value guard were verified locally on 23 December 2026. Acceptance remains incomplete: the temporary email-test Function is absent; GitHub-hosted CI/secret scanning and external hosting/email delivery are unverified.
- **Sprint 2 status:** Design tokens, self-hosted fonts, reusable components, Header, Footer, and custom 404 are implemented and locally verified. Final Header visual approval remains deferred to the combined Header/Hero review.
- **UI design specification:** Version 1.1's premium 3D direction was owner-approved on 24 December 2026. Hero implementation is authorized after Sprint 2; embedded artwork claims/marks and pending contact values remain unapproved.
- **Design system status:** Warm porcelain, midnight navy, cobalt, pale blue, and the Geist/Inter type pairing are centralized in Tailwind `@theme`; both variable WOFF2 fonts are self-hosted with their OFL licenses.
- **Local development rule:** Deferred external setup is not a blocker for local implementation, local preview, or tests. Keep all external acceptance pending and retain the production pending-value guard.
- **Rule:** Complete one task at a time, stop at its boundary, and wait for owner approval before starting the next task or sprint.
- A checked item requires verification evidence; items without evidence remain unchecked.

## Sprint 0 — Owner inputs and accounts

**Scope:** Confirm Day 0 decisions and access, or obtain written approval to defer them.

- [ ] Create `docs/pending-register.md` with needed-by stage, owner, due date, and value; collect owner decisions one group at a time.
- [ ] Draft all P0 page copy in `docs/content-draft.md`, marked DRAFT and limited to PRD/owner-confirmed facts.
- [ ] Write `docs/runbooks/dns.md` covering current records, Cloudflare, copying records (especially email), nameserver change, email verification, and rollback.
- [ ] Propose a keyword-to-URL table and mark search-demand validation as pending.
- [ ] Confirm business number and WhatsApp Business.
- [ ] Confirm `info@baizron.com` mailbox and mail host.
- [ ] Select email provider, analytics tool, and consent approach.
- [ ] Approve logo, palette, font, page copy, and copy owner.
- [ ] Confirm demo projects, count, and assets.
- [ ] Approve licensed character artwork, usage rights, maker, and pre-filled message.
- [ ] Verify domain registration and expiry at Namecheap.
- [ ] Confirm deliverable services, including payments and off-page SEO, and who delivers them.
- [ ] Confirm whether a public business address and in-person customer contact exist.
- [ ] Establish GitHub and Cloudflare accounts with two-factor authentication; copy existing DNS records, especially email, before any nameserver change.
- [ ] Before launch, confirm retention period and access, legal review, first-reply target, working hours, renewal reminders, target keywords, and priority international market.
- [ ] Before quoting, confirm budget ranges, currencies, packages, and international payment method.
- [ ] Before the first paid project, confirm legal business name and client agreement.

**Acceptance:** Every Day 0 item has an owner and due date and is confirmed, or its deferral is approved in writing.

## Sprint 1 — Foundation, CI, hosting, and email test

**Scope:** Project setup, static export, repository structure, pending-value configuration, lint/typecheck, Jest/RTL, Playwright, GitHub Actions, Cloudflare Pages Git integration for production from `main` with preview deployments disabled for `dev`, and a minimal preview-only email test function.

- [x] Pin Node in `.nvmrc`; provide `.env.example` and `.dev.vars.example`.
- [x] Configure pending-value guard and Cloudflare Pages setup instructions (build command, `out/`, variables, secrets).
- [x] Configure static security headers and `pages.dev` noindex rules.
- [x] Configure and verify the Build Specification folder structure, static export, centralized site identity/navigation, strict TypeScript and `@/*` alias, environment examples/ignore rules, and existing ESLint, Prettier, and Tailwind CSS setup.
- [ ] Implement the temporary email-test function as POST-only, secret-header protected, disabled in production, and limited to a fixed message/recipient; remove it in Sprint 6.
- [ ] CI runs dependency audit and secret scan as well as lint, typecheck, tests, and build.
- [x] Clean clone installs dependencies, lints, typechecks, tests, and builds.
- [ ] Cloudflare Pages Git integration deploys production from `main` when hosting is configured; preview deployments for `dev` are disabled.
- [ ] A test email from the preview function reaches the inbox.
- [ ] No secrets are present in the repository.

**External prerequisites remain pending:** Cloudflare account/hosting, email provider and inbox, credentials, and any other owner-controlled setup. By owner direction, these are not blockers to local development, local previews, or tests. Do not mark the related external acceptance as complete or weaken the production pending-value guard.

## Sprint 2 — Design system and layout

**Scope:** Approved design tokens, self-hosted font, reusable `Container`, `Button`, `Heading`, `Text`, `SectionHeading`, `Card`, `Badge`, `Field`, and `SkipLink`; header, accessible mobile menu, footer, and custom 404.

**Reusable Button task:** Complete. The owner approved the palette, typography, and button treatment on 23 December 2026. The development-only preview uses the actual component; see current task evidence for verification.

- [x] Reusable Container and Section components are implemented and verified.
- [x] Reusable Heading, Text, and SectionHeading components are implemented, verified, and visually approved by the owner.
- [x] Header and navigation use the approved theme, responsive menu, Services disclosure, and Request a Quote CTA; the owner provisionally approved continued development and deferred final visual approval to the Hero review.
- [x] Menu is keyboard-operable, closes on Escape, and returns focus.
- [x] No horizontal scroll at 320 px, including with the mobile Services disclosure open.
- [x] Header contrast passes AA and reduced motion is respected.
- [x] Footer uses the shared theme and links to confirmed route destinations; pending phone/email values are omitted.
- [x] Unknown URLs show the custom 404 page with a real 404 status.

### Header and Navigation — 24 December 2026

Completed the shared header and responsive navigation with a text-only Baizron wordmark, primary links, a Services disclosure with approved service routes, and the shared Request a Quote button treatment. The desktop disclosure opens on pointer hover or keyboard focus; Escape closes it and focus leaving the disclosure closes it. The mobile menu supports nested service links, Escape dismissal at both disclosure levels, and focus return. No reference-site copy, artwork, client marks, statistics, or code was reused. The font and asset attribution record is in `docs/ASSET-LICENSING.md`.

Visual verification: Digital Silk was viewed at 1440 × 1000 and 390 × 844. The Baizron preview was reviewed at 1440 × 1000, 390 × 844, and 320 × 844 with the mobile submenu expanded. Header text/CTA contrast ratios measured 17.58:1 (primary text), 6.27:1 (hover), and 5.28:1 (primary CTA).

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- `npm test -- --runInBand` passed: 7 suites, 59 tests.
- `npm run build` passed as a static export.
- `npm run test:e2e -- tests/e2e/navigation.spec.ts` passed: 2 Chromium tests; 320, 390, 768, 1024, and 1440 px; expanded mobile submenu at 320 px; desktop/mobile axe scans; reduced-motion behavior.
- Targeted Prettier check passed for the changed implementation, tests, and asset register. `npm run format:check` still reports issues in 32 files, including pre-existing tracker formatting; unrelated files and sections were not reformatted.
- The owner provisionally approved the Header for continued development and deferred final visual approval to the combined Header/Hero review. Footer and Sprint 3 implementation are authorized by subsequent owner direction.

### Footer and custom 404 — 24 December 2026

Added a responsive, keyboard-accessible Footer with navigation, contact, service-area, and legal groups. Unconfirmed phone and email values remain omitted. Added the branded root not-found page with Home, Services, and Contact recovery links; the static export returns a real 404 status.

Verification:

- `npm test -- --runInBand tests/integration/footer.test.tsx tests/integration/not-found.test.tsx` passed: 2 suites, 3 tests.
- `npm run typecheck` passed.
- Targeted ESLint passed for the Footer, not-found route, and related tests.
- `npm run build` passed as a static export; `/404.html` was emitted.
- `npm run test:e2e -- tests/e2e/footer.spec.ts tests/e2e/not-found.spec.ts` passed: responsive widths 320, 390, 768, 1024, and 1440 px; axe scans at 320/1440 px; unknown route returned HTTP 404.
- Desktop/mobile Footer and 404 screenshots were visually inspected.
- Targeted Prettier check passed for the changed Footer and 404 files.

## Sprint 3 — Homepage

**Scope:** Build homepage sections as separate components with typed content, in the exact order specified in `docs/SPEC.md`.

- [ ] Sections appear in the specified order.
- [x] Hero names Delhi NCR and remote clients worldwide; separate left-side CTA buttons are omitted per owner-approved PRD update.
- [ ] Four service cards are present; industries have no links; no testimonials section appears.
- [ ] Every demo is labelled on its card.

## Sprint 4 — Services hub, four service pages, and About

**Scope:** `/services`, `/services/website-development`, `/services/web-applications`, `/services/seo`, `/services/website-maintenance`, and `/about`.

- [ ] Each service page covers the customer problem, deliverables, process, examples, FAQs, and CTA.
- [ ] Only confirmed services appear.
- [ ] Pages are distinct and each has one search intent.
- [ ] About describes the founder-led business truthfully.

## Sprint 5 — Portfolio and location pages

**Scope:** `/portfolio`, `/locations/burari`, and `/locations/delhi-ncr`.

- [ ] Every demo says “Demo project” and has no client name or claimed result.
- [ ] Location pages have distinct local business types, meeting process, examples, and FAQs.
- [ ] No office or address is implied.
- [ ] If the two location pages are not clearly distinct, owner approval is obtained to remove Burari from routes, footer, sitemap, and tests.

## Sprint 6 — Enquiry form and secure endpoint

**Scope:** One shared form on `/contact` and `/request-a-quote`; shared Zod validation; Cloudflare Pages Function; Turnstile; plain-text email adapter; 8-second timeout; generic errors; no-store and security headers; WAF and email-domain runbooks. Remove the temporary email-test function.

- [ ] Valid preview submission reaches the inbox.
- [ ] Invalid, spam, and provider-failure cases show the correct message and preserve entered input.
- [ ] Function tests cover every status code, XSS, header injection, oversized request, origin, token reuse, and provider failure.
- [ ] No personal data or secrets appear in logs or client bundles.
- [ ] Temporary email-test function is removed.

## Sprint 7 — Animated WhatsApp character and contact CTAs

**Scope:** Approved licensed artwork only; static link, animation/fallback, responsive presentation, dismissal, and contact routes.

- [ ] Link opens the approved number and pre-filled message on mobile and desktop.
- [ ] Works with JavaScript disabled; uses a static fallback for reduced motion or load failure.
- [ ] Dismissal persists and is keyboard-accessible.
- [ ] CLS is at most 0.1 and no content is covered on mobile.

## Sprint 8 — Legal pages, SEO, and analytics

**Scope:** Approved `/privacy` and `/terms`, metadata/canonicals, sitemap, robots, Organization and Service JSON-LD, analytics adapter/events, consent decision, and CSP/link checks.

- [ ] Privacy and Terms have approved text.
- [ ] Unique metadata and canonicals, valid sitemap, robots, and JSON-LD are verified.
- [ ] Four approved events fire without personal data.
- [ ] CSP produces no console errors.

## Sprint 9 — Accessibility, performance, security, and QA

**Scope:** No new features. Complete the test matrix and hardening against approved content and launch targets.

- [ ] axe reports no serious or critical issues; keyboard and screen-reader checks are completed.
- [ ] Lighthouse results are recorded against targets.
- [ ] Security tests pass with no unresolved critical defects.
- [ ] Visible content, metadata, and structured data contain no unapproved or false claims.
- [ ] Manual keyboard, screen-reader, and real-device checklist is completed.

## Sprint 10 — Production release and handover

**Scope:** Release only after approved launch acceptance; production domain, HTTPS, redirects, headers, form, analytics, and handover runbooks.

- [ ] All P0 pages have approved content and working navigation.
- [ ] Live HTTPS, `www` to apex redirect, real 404 status, and security headers are verified.
- [ ] Live successful/failed submissions, rate limit, and all contact links are tested.
- [ ] Analytics events are checked; production performance is recorded.
- [ ] Sitemap is submitted in Search Console and privacy notice is published.
- [ ] All unmet targets have written approval.

## Sprint 11 — P1 growth (after launch)

**Scope:** Industries pages, approved pricing/packages, blog, verified case studies with written permission, expanded location/service content, and evidence-led competitor review/outreach.

- [ ] Prioritization uses lead log and Search Console evidence and is approved before implementation.
- [ ] Each approved item is built one at a time with content, sitemap, and tests.
- [ ] No unapproved prices or case studies are published.

## Sprint 12 — P2 platform and chatbot (future)

**Scope:** Design only until separately approved: CMS/careers/client dashboard/server features or a consent-based chatbot with handoff, fallback, abuse protection, privacy, accessibility, and performance review.

- [ ] A separate architecture and cost specification is reviewed and approved before implementation.

## Pending inputs and external setup

The following remain pending; deferring them does not remove production safeguards:

- Business phone/WhatsApp, mailbox, email provider, analytics provider, consent decision, and credentials.
- Cloudflare account/hosting and deployment, domain activation/DNS/nameserver changes, and HTTPS.
- Approved logo, palette, font, page copy, demos, licensed character artwork/rights, and message wording.
- Confirmed service capabilities, public address/in-person eligibility, legal and privacy decisions, retention/access policy, working hours, response target, and renewal reminders.
- The referenced `homepage.webp`/`screen.webp` visual asset is not present in the supplied `docs` folder; no visual design has been inferred from it.

## Current task evidence

The testing and quality-assurance follow-up added Playwright static-export serving for `out/`, explicit only-on-failure screenshots, retained traces, HTML/local reports, test-result output configuration, and ignored report artifacts. The existing Jest configuration retains jsdom, TypeScript/Next integration, unit/integration folder matches, setup files, and 80% global branches/functions/lines/statements thresholds. The existing accessibility test now also verifies the exported root route response and document title. The CI workflow uses the Chromium install script and existing format, lint, typecheck, coverage, audit, build, E2E, report upload, and TruffleHog secret-scan steps.

Verified after `npm ci`: formatting, ESLint, strict TypeScript, 3 Jest suites/7 tests at 100% coverage, preview static build, and 1 Chromium Playwright/axe test passed. The Playwright test served the built `out/` directory locally with `serve` rather than the Next.js development server. `npm run audit -- --audit-level=high` passed with no high-severity findings; it reported 18 moderate advisories in Jest tooling dependencies. The repository has no `.env` or `.dev.vars` values tracked, with `.env.example` and `.dev.vars.example` explicitly allowed. GitHub-hosted CI execution and Cloudflare/email setup remain external and unverified.

The updated CI configuration and npm scripts were validated in an isolated working copy using a fresh `npm ci`. Formatting, ESLint, Next.js route type generation plus TypeScript, Jest unit/integration coverage (3 suites, 6 tests, 100% global coverage), dependency audit, preview static build, and one Chromium Playwright/axe test passed. The Playwright HTML report was generated, and the production pending-value guard correctly rejected all eight still-pending required site values. Prettier validated the workflow YAML and the full repository formatting check passed.

The audit reported 18 moderate advisories and no high-severity findings at the configured threshold. A GitHub-hosted workflow run and secret-scan execution have not been verified. Cloudflare Pages Git integration, main branch protection, production deployment, and preview email delivery remain pending owner setup. Sprint 1 remains incomplete.

The foundation follow-up removed the generated Next.js/Vercel page, fonts, icons, and README; the default route now only renders the confirmed brand name. `src/config/site.ts` centralizes that identity and the planned primary navigation alongside the existing pending business values. Static export, strict TypeScript, the `@/*` alias, environment-template ignore rules, and existing ESLint/Prettier/Tailwind configuration were verified; the CI workflow and local `dev`/`main` branches were inspected without modification.

Local verification: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:coverage -- --runInBand` (3 suites, 7 tests, 100% coverage), and `npm run build` passed. `npm run test:e2e` passed (1 Chromium/axe test) against the built static export served locally. The configured Next.js dev server could not start for that run because another dev process already held the project lock. The default preview build required no external credentials; the existing integration test verifies preview allowance and production rejection while values remain pending. Cloudflare account setup, Git integration, branch protection, and email delivery are still owner-dependent; Sprint 1 remains incomplete.

### Local revalidation and design preview — 23 December 2026

The existing baseline was rechecked after the preview changes:

- `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run test:coverage -- --runInBand` passed. Jest reported 3 suites, 7 tests, and 100% global coverage.
- `npm run audit` passed at the configured high-severity threshold; it reported 18 moderate advisories in test tooling and no high-severity findings.
- `npm run build` passed as a static preview build. `npm run test:e2e` passed (1 Chromium Playwright/axe test).
- The production export was checked to contain the site identity and exclude the local preview. With `DEPLOY_ENV=production`, `npm run check:pending` correctly rejected the build while all eight required business values remain pending.
- The development-only preview was inspected at 320, 390, 768, 1024, and 1440 px with no horizontal overflow. axe reported no violations at 390 px or 1440 px. Screenshots: `test-results/design-preview-desktop.png` and `test-results/design-preview-mobile.png`.
- At this pre-approval checkpoint, `globals.css` only imported Tailwind and `public/fonts` had no font files. The preview presented the proposed values; the shared tokens and Button were not yet implemented.
- Sprint 1 remains incomplete because the temporary email-test Function is absent; GitHub-hosted CI/secret scanning and external hosting/email delivery remain unverified. These deferred external items do not block local development, but no related acceptance is marked complete.

### Reusable Button implementation — 23 December 2026

The owner approved the proposed palette, typography pairing, button treatment, radius, and target sizes before implementation. Added centralized Tailwind theme colors/type/radius tokens; self-hosted variable Geist and Inter Latin WOFF2 fonts with their SIL Open Font License texts; and a strongly typed semantic Button with primary, secondary, outline, and ghost variants; small/medium/large sizes; disabled/loading states; leading/trailing decorative icons; full width; native attributes; visible focus; and reduced-motion behavior.

Verification:

- `npm run format:check`, `npm run lint`, and `npm run typecheck` passed.
- `npm run test:coverage -- --runInBand` passed: 4 suites, 22 tests, and 100% global coverage (including `button.tsx`).
- `npm run build` passed as a static export; the production HTML excludes the local review board. The output contains both self-hosted WOFF2 font assets.
- `npm run test:e2e` passed: 1 Chromium Playwright/axe test. The production pending-value guard still rejects all eight unconfirmed business values.
- The actual Button preview was inspected at 320, 390, 768, 1024, and 1440 px with no horizontal overflow. axe reported no violations at 390 px or 1440 px. Keyboard focus, hover/active colors, and both variable fonts were verified in Chromium.
- Screenshots: `test-results/design-preview-desktop.png` and `test-results/design-preview-mobile.png`.

Sprint 1 remains incomplete for its separately tracked email-test Function and external CI/hosting/email acceptance. Owner-approved external deferrals are not blockers to local development. No next component has been started.

### Reusable Container and Section implementation — 23 December 2026

The development-only preview now uses the strongly typed reusable Container and Section components. Container provides a 1200 px maximum width, centered alignment, responsive gutters, semantic element selection, nested content support, native attributes, and caller classes. Section provides semantic section markup, responsive 48–112 px vertical spacing, default/soft/slate/navy approved background variants, section IDs, aria labels, aria-labelledby support, and Container reuse.

Verification:

- `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run test:coverage -- --runInBand` passed. Jest reported 5 suites, 30 tests, and 100% global coverage (including Container and Section).
- `npm run audit -- --audit-level=high` passed with no high-severity findings. It reported 18 moderate advisories in Jest tooling dependencies.
- `npm run build` passed as a static export. The production HTML excludes the local preview.
- `npm run test:e2e` passed 2 Chromium tests, including no horizontal overflow at 320, 390, 768, 1024, and 1440 px.
- The live development preview was verified at 320, 390, 768, 1024, and 1440 px with 0 px horizontal overflow. axe reported 0 violations at 390 px and 1440 px.
- Development screenshots: `test-results/design-preview-desktop.png` and `test-results/design-preview-mobile.png`.

No Header, Footer, Homepage, or other unapproved Sprint 2 component was implemented.

### Reusable Typography implementation — 23 December 2026

Added semantic `Heading` levels h1–h6 with independent display/title/subtitle/compact visual variants; `Text` body/small/caption variants; and a `SectionHeading` with eyebrow, optional description, left/center alignment, and inverse/default treatments. Refined the shared responsive type scale and colors to the owner-approved warm porcelain, midnight navy, cobalt, and pale-blue direction; retained the self-hosted Geist Sans and Inter font pairing. Updated the development-only preview palette and aligned the existing Button with pill corners and restrained motion that respects reduced-motion preferences. The production route remains unchanged.

Verification:

- `npm run format:check`, `npm run lint`, and `npm run typecheck` passed.
- `npm run test:coverage -- --runInBand` passed: 6 suites, 52 tests, 100% statements, branches, functions, and lines.
- `npm run build` passed as a static export; `npm run test:e2e` passed 2 Chromium Playwright/axe tests, and the production export excludes the development-only review board.
- The live development preview was visually inspected at desktop and mobile sizes and measured at 320, 390, 768, 1024, and 1440 px with no horizontal overflow; both self-hosted fonts loaded.
- axe reported 0 violations at 390 px and 1440 px. Browser verification confirmed the Button hover lift is disabled when reduced motion is requested.

The owner approved this visual direction. Wait for owner approval before beginning another Sprint 2 task. No Header, Footer, Homepage, Hero Section, or other unapproved component was implemented.

### Footer and Hero Banner implementation — 24 December 2026

Completed the Footer and the approved Hero Banner preview on `dev`. The Footer reuses the approved theme and shared components and omits pending phone/email values. The Hero uses all four owner-provided optimized WebP files in `public/images/hero/`, semantic heading/CTA markup, keyboard-accessible manual carousel controls, restrained zoom/depth transitions, and reduced-motion styling. The preview is labelled Draft; future-dated newspaper content, embedded claims, third-party marks, Hero copy, and pending contact values remain restricted pending publication approval. No additional image was generated and no homepage section after the Hero was started.

Verification:

- `npm run lint` and `npm run typecheck` passed.
- `npm run test:coverage -- --runInBand --testPathIgnorePatterns=production-guard.test.ts` passed: 9 suites, 61 tests; 96.38% statements/lines, 92.70% branches, and 85.71% functions.
- `npm run test:e2e -- --workers=1` reported all 7 Chromium Playwright/axe cases passed, including Footer, Hero, Header/navigation, required viewport widths, and the 404 route. The local runner did not exit after reporting the final passing case and had to be interrupted, so a successful process exit was not verified.
- `npm run build --ignore-scripts` passed as a static export. Normal `npm run build` was blocked in its `prebuild` guard because the local Windows Node 22.18.0/tsx process failed with `uv_os_get_passwd returned ENOMEM`. The preview and production guard outcomes were separately verified using `node --experimental-strip-types scripts/check-pending.mjs`.
- Targeted Prettier checks passed for the changed Footer/Hero/test files. Repository-wide `npm run format:check` still reports 31 files, including pre-existing docs and setup files.
- `npm run audit` could not reach the npm registry audit endpoint; security audit status remains unverified locally.
- Desktop and mobile screenshots including Header and Hero were captured at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`; the folder is git-ignored.

The Hero implementation is ready for the requested combined Header/Hero visual review. Sprint 3 remains in progress; do not start another homepage section before owner approval.

### Hero interaction follow-up — 24 December 2026

The Hero now includes automatic artwork advancement every 7 seconds, a labelled pause/play control, region-level Left/Right arrow keyboard navigation, and a motion-off state for `prefers-reduced-motion`.

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- Targeted Jest integration tests passed: 3 suites and 6 tests, covering the Hero, Footer, and homepage shell.
- Targeted Prettier check passed for the changed Hero implementation and tests.
- `npm run build --ignore-scripts` passed and emitted the static `out/` export.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts tests/e2e/footer.spec.ts tests/e2e/navigation.spec.ts --workers=1` passed: 4 Chromium tests, including responsive widths, Header, Hero, Footer, and axe scans.
- Desktop and mobile full-page screenshots include the Header, Hero, and Footer at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`.

Combined visual approval of the Header and Hero remains pending. No section after the Hero was implemented.

### Homepage integration fix — 24 December 2026

The root route had a `NODE_ENV === "development"` branch that replaced the live homepage with the Sprint 2 typography review board. The branch was removed; `/` now always renders the existing Header layout, the Hero Banner, and the existing Footer layout. The Hero uses all four WebP artwork files and keeps the draft marker/review note restricted to local development. Carousel alt text uses neutral descriptions in production instead of describing embedded claims or marks.

Verification:

- `npm run typecheck` passed.
- Targeted homepage, Hero, and Footer Jest integration tests passed: 3 suites and 6 tests.
- The live Next.js development server was restarted on port 3000 and returned HTTP 200.
- Direct live-content checks confirmed the old Typography Review Board text is absent and the Hero heading and first WebP source are present.
- The live browser accessibility snapshot confirmed the Header, main Hero, carousel, and Footer.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed: 1 Chromium test.

### Continuous 3D Hero redesign — 24 December 2026

Replaced the traditional Hero carousel with a full-width continuous 3D image wall using duplicated sequences of the four existing WebP assets. The full wall is tilted 17 degrees clockwise; all three columns loop bottom-to-top so the movement reads diagonally upward-right. A full-width navy-to-royal overlay (84% left, 72% center, 56% right) sits above the images and below the stationary content and form. A pause/play control, IntersectionObserver viewport pause, and reduced-motion fallback remain in place. The Header uses a connected navy/royal-blue gradient with white navigation text without changing navigation structure or the text wordmark.

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- Targeted Hero and form integration tests passed: 2 suites and 5 tests.
- `npm run build --ignore-scripts` passed as a static export.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed: 1 Chromium test with responsive viewport, full-width wall/layer checks, pause/resume, reduced motion, and axe scans.
- The live `http://localhost:3000/` returned HTTP 200.
- Desktop and mobile full-page screenshots were captured at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`.
- The prior Playwright recording demonstrating continuous motion and pause/resume remains at `hero-continuous-3d-form.webm` in session storage.

### Hero lead-generation form integration — 24 December 2026

The approved 3D Hero was extended with a compact premium white consultation form on the desktop right side and a stacked mobile layout. The Hero-only form has Name, optional Company Name, Email Address, Phone Number, privacy consent, accessible validation, and an honest frontend-only notice. It does not claim or simulate submission success and no backend architecture or sprint sequence was changed.

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- Targeted Jest integration tests passed: 4 suites and 13 tests.
- `npm run build --ignore-scripts` passed and emitted the static `out/` export.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts tests/e2e/navigation.spec.ts tests/e2e/footer.spec.ts --workers=1` passed: 4 Chromium tests across responsive widths.
- Desktop and mobile screenshots were captured at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`.
- Playwright recorded the continuous Hero and pause/resume interaction at `test-results/hero-banner-the-Homepage-u-8d1ec-wall-with-a-paused-fallback-chromium/video.webm`; the final copy is in session storage as `hero-continuous-3d-form.webm`.
- A reusable frontend-only enquiry form is verified to show required-field errors and an honest unconnected preview notice without claiming successful submission.

Combined visual approval remains pending. No section after the Hero was implemented.

### Hero sizing and enquiry form styling refinement

The existing Hero now uses a compact 600–650 px desktop minimum-height range with 40 px vertical layout padding and can expand to fit content. The existing consultation form retains its four fields and behavior, with a 360–400 px desktop column, ivory surface, thin champagne border and restrained glow, compact spacing, 44 px input targets, and the existing blue submit button. Header and animated-wall styling were not changed.

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- `npx jest tests/integration/hero-enquiry-form.test.tsx --runInBand` passed: 1 suite, 3 tests.
- `npm run build --ignore-scripts` passed and emitted the static `out/` export.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed: 1 Chromium test, including desktop Hero height and form width bounds, responsive layouts, reduced motion, accessibility, and screenshot capture.
- The refreshed desktop and mobile full-page screenshots are at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`. Both were visually inspected.
- `http://localhost:3000/` returned HTTP 200; direct content checks confirmed the Hero heading and consultation form are present.

Combined Header/Hero visual approval remains pending. No section after the Hero was implemented.

### Hero form visual refinement

The existing Hero enquiry form now has a more prominent 5 px champagne border, a layered restrained glow, rounder corners, and a gold submit button with navy text. Fields and submission behavior remain unchanged.

Verification:

- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed with a computed 5 px form-border assertion, responsive layout checks, reduced-motion behavior, and axe scans.
- Updated desktop and mobile screenshots were captured at `test-results/hero-desktop.png` and `test-results/hero-mobile.png`.

### Hero content and form styling update

Per owner direction, removed the two left-side CTA buttons, preview-artwork note, and Draft preview eyebrow from the Hero. The Header/Footer conversion links and Hero enquiry form remain. The Submit button uses a gold fill with navy text; inputs have warmer borders, a champagne hover/focus treatment, and a distinct invalid state. The PRD and UI design specification record the approved Hero CTA exception. The production pending-value guard remains unchanged.

Verification:

- `npm run lint` passed.
- `npm run typecheck` passed.
- Targeted Jest passed: 2 suites, 5 tests.
- `npm run build --ignore-scripts` passed, including TypeScript validation and static export.
- The Hero Playwright test passed: responsive layout and axe scans, no Hero CTA links/preview copy, gold Submit colors, input focus ring, 5 px form border, and reduced-motion behavior.
- Updated desktop and mobile full-page screenshots at `test-results/hero-desktop.png` and `test-results/hero-mobile.png` were captured and visually inspected.
- The restarted `http://127.0.0.1:3000/` returned HTTP 200; live HTML contains the Hero/form and omits the preview badge/note.

### Continuous Hero overlay and discreet motion control

The Hero retains its single full-width gradient overlay using smooth 86%/74%/56% stops; no copy-column pseudo-overlay or separate text panel is used. The pinned Header has a visible opaque navy-to-royal-blue gradient band by default. The Footer border is removed only when it follows the Hero. The animation pause/play control retains a 44 px accessible hit target and a smaller 26 px visual indicator; image-wall animation direction and reduced-motion behavior are unchanged.

Verification:

- Supporting copy is pure white, weight 500, 18–20 px, 1.6 line-height, limited to 580–640 px on desktop, with a subtle dark shadow. The desktop copy is 24 px higher than the form; mobile remains stacked.
- `npm run lint` and `npm run typecheck` passed.
- Targeted Jest passed: 3 suites, 7 tests.
- `npm run build --ignore-scripts` passed and generated the static preview.
- `npm run test:e2e -- tests/e2e/hero-banner.spec.ts tests/e2e/navigation.spec.ts --workers=1` passed: 3 browser tests across 320, 390, 768, 1024, and 1440 px, including axe scans at 320/1440 px and keyboard navigation.
- The test captured and the owner-facing result was visually inspected in `test-results/hero-desktop.png` and `test-results/hero-mobile.png`.
- The live `http://127.0.0.1:3000/` preview showed white 18 px, 500-weight, 1.6-line-height copy at desktop and mobile widths; the Header uses the navy-to-royal-blue gradient at the top and during scroll.
- With `DEPLOY_ENV=production`, `npm run check:pending` correctly rejected pending business values including `heroContentApproval`; publication safeguards remain active. Final combined Header/Hero visual approval remains pending.

### Sticky Header on scroll

The existing Header bar now sticks to the top of the viewport with its navy-to-royal-blue gradient visible by default and during scrolling.

Verification:

- The static build and lint passed.
- `npm run test:e2e -- tests/e2e/navigation.spec.ts tests/e2e/hero-banner.spec.ts --workers=1` passed: all 3 tests, including sticky-position checks at five responsive widths.
- The live homepage kept the Header at viewport `top: 0` after scrolling at 1440 px and 390 px widths; the gradient background remains visible.

### Hero artwork replacement

Synced the owner's latest replacement `public/images/sceen-2.png` into the Hero source assets and regenerated `public/images/hero/sceen-2.webp` as a lossless, pixel-identical derivative (1,286,420 bytes, 28.7% smaller). The Hero already references this WebP path, so no component changes were needed. The replacement depicts browser marks and mock product/domain UI with accessibility/performance claims; keep it in local preview until accuracy, rights, and publication approval are confirmed.

Verification:

- Confirmed root/source PNG copies have matching SHA-256 hashes and compared decoded pixels between PNG and WebP.
- `npm run build --ignore-scripts`, `npm run lint`, and `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed.
- Refreshed desktop and mobile Hero screenshots were captured and visually inspected.

### Pre-push validation

- `npm run test:coverage -- --runInBand`: 11 suites and 67 tests passed.
- `npm run test:e2e -- --workers=1`: 7 Playwright/axe tests passed.
- `npm run lint`, `npm run typecheck`, and preview `npm run build` passed.
- Changed source, tests, and docs pass targeted Prettier checks. Repository-wide `npm run format:check` still fails on 26 pre-existing, unmodified files; they were left untouched.
- `npm run audit` completed with no high-severity findings; it reports 18 moderate dependency advisories.
- Owner approved inclusion of the current Hero assets in the public GitHub `dev` source branch. This does not approve their use in a deployed website or marketing; accuracy/rights review and the production pending-value guard remain in effect.

### Screen 4 artwork replacement

Synced the owner's latest `public/images/screen-4.png` into the Hero source assets and regenerated `public/images/hero/screen-4.webp` as a lossless, pixel-identical derivative (1,302,640 bytes, 27.5% smaller). The existing Hero path remains unchanged. The artwork contains framework/technology marks and mock app/API/localhost details; verify that stack and implied capabilities before publication, and keep it in local preview meanwhile.

Verification:

- Confirmed root/source PNG copies have matching SHA-256 hashes and compared decoded pixels between PNG and WebP.
- `npm run build --ignore-scripts`, `npm run lint`, and `npm run test:e2e -- tests/e2e/hero-banner.spec.ts --workers=1` passed.
- Refreshed desktop and mobile Hero screenshots were captured and visually inspected.
