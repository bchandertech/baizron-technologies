# Sprint tracker

This tracker preserves the sprint sequence and acceptance criteria from the Build Specification. The overall delivery timeline is a target that begins only after Sprint 0 is complete; it is not a launch promise.

## Current status

- **Current sprint:** Sprint 2 — Design system and layout; reusable Button, Container/Section, and typography components are implemented and locally verified. Typography has owner visual approval; wait for owner approval before starting another task.
- **Sprint 0 status:** Owner-approved deferrals remain pending. External business setup, domain, hosting, email, analytics, and credentials do not block local development, local previews, or tests.
- **Sprint 1 status:** Local formatting, lint, typecheck, unit/integration coverage, audit, static preview build, Playwright/axe, and the production pending-value guard were verified locally on 23 December 2026. Acceptance remains incomplete: the temporary email-test Function is absent; GitHub-hosted CI/secret scanning and external hosting/email delivery are unverified.
- **Sprint 2 status:** The owner-approved visual direction, centralized palette and typography tokens, self-hosted fonts, reusable Button, Container/Section layout, and typography components are implemented and verified. Other Sprint 2 tasks remain pending.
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
- [ ] Menu is keyboard-operable, closes on Escape, and returns focus.
- [ ] No horizontal scroll at 320 px.
- [ ] Contrast passes AA and reduced motion is respected.
- [ ] Unknown URLs show the custom 404 page with a real 404 status.

## Sprint 3 — Homepage

**Scope:** Build homepage sections as separate components with typed content, in the exact order specified in `docs/SPEC.md`.

- [ ] Sections appear in the specified order.
- [ ] Hero names Delhi NCR and remote clients worldwide and has both CTAs.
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
