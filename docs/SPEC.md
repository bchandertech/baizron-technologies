# Baizron Technology — Build Specification

**Version:** V1.0  
**Based on:** PRD V1.0, 23 December 2026  
**Domain:** baizron.com  
**Status:** Draft for owner approval

This Markdown file is a faithful working conversion of the supplied Build Specification PDF. The PRD is the product authority; this specification defines engineering choices and sprint execution. `[Pending]` values are unconfirmed and must never be published as facts. Choices labelled **Proposed** are engineering/content choices from this specification and may change with approval.

## How to use this specification

- Finish Sprint 0 (owner inputs and accounts) before starting delivery work.
- For each sprint, use a fresh implementation task/session and complete only that sprint's scope.
- Do not advance until that sprint's acceptance list passes. Commit/tag each approved sprint (`sprint-1`, `sprint-2`, ...).
- This project has not completed Sprint 0 or Sprint 1 merely by converting this document.

## Decisions added to the PRD

| Topic                     | Issue                                                                                   | Specification decision                                                                       |
| ------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Rate limiting             | Pages Functions does not offer the Cloudflare Rate Limiting binding on a custom domain. | Use a Cloudflare WAF rate-limiting rule and verify it on the custom domain, not `pages.dev`. |
| CSP                       | A static Next.js export has inline scripts and cannot use nonces.                       | A post-build script adds per-page inline-script hashes in a CSP meta tag.                    |
| Function headers          | `_headers` rules do not apply to Pages Function responses.                              | The Function sets its own response headers.                                                  |
| Day 1 email               | The full form is built later.                                                           | A minimal preview-only email test is part of Sprint 1.                                       |
| Pending production values | Placeholders could reach production.                                                    | Production builds fail while required values remain pending.                                 |

## 1. Product summary and definitions

### Goal and positioning

Build a fast, professional, conversion-focused website that wins paid web-development and SEO projects from small businesses and supports domestic and international enquiries from launch.

- Brand: Baizron Technology (singular), founder-led.
- The founder handles web development; SEO delivery may involve collaborators.
- Primary audience: local shops, clinics, institutes, restaurants, service businesses, and startups in Burari, Sant Nagar, North Delhi, and Delhi NCR.
- Secondary audience: remote clients, startups, and agencies worldwide. USA, UK, Canada, and Australia are candidate markets only.
- Value proposition: modern websites, web apps, search visibility, and ongoing support with direct communication and remote delivery.
- Say “clear scope, agreed before work starts”; do not publish prices.

| Term            | Definition                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------ |
| Lead            | A successful form submission or a real WhatsApp/phone conversation; a click is not a lead. |
| Qualified lead  | A service we deliver, a real business need, and a working contact route.                   |
| Conversion rate | Qualified leads divided by website visits for the same period.                             |
| Paid project    | Scope agreed and first payment received.                                                   |
| Lead log        | Founder-maintained spreadsheet: date, source, market, service, status, value.              |

Track qualified enquiries, quote requests, paid projects, conversion rate, and organic impressions/clicks by market. Set a baseline after launch. Never promise rankings, traffic, or revenue.

### Content rules

- Never invent clients, reviews, testimonials, certifications, statistics, outcomes, years of experience, team members, or guarantees.
- Omit testimonials until genuine, permissioned testimonials exist.
- Every demo is labelled “Demo project” on the card and detail view, with no client name or results.
- Never claim an office or address, publish private residential details, or imply a fake location.
- AEO/GEO means content and discoverability optimization; never promise AI citations or positions.
- Publish a service only after delivery capability is confirmed, including payment handling and off-page SEO.
- Never publish internal information such as domain cost, registrar, renewal settings, or the pending register.
- Do not publish prices or budget ranges until approved.
- A critical defect loses enquiries, exposes data/secrets, breaks a P0 page, or publishes a false claim. These four criteria cannot be waived.

### Product scope

- **P0 launch:** pages listed below, custom 404, one enquiry form, secure endpoint, contact channels, animated WhatsApp character, SEO foundations, analytics events, legal pages, security baseline.
- **P1:** industry pages, pricing/packages, blog, verified case studies, expanded location/service content.
- **P2:** CMS, careers, client dashboard, advanced server features, chatbot.
- Out of launch scope: authentication, database, dashboard, chatbot, country pages, hreflang. Promote features to P0 only when needed for lead conversion. Evaluate scope changes against effort, cost, and business value.

## 2. Technical architecture

| Layer       | Choice                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework   | Next.js App Router, latest patched 16.x; check for security patches at setup. The source spec records 16.5.3 as released 16 December 2026. |
| Language    | React and TypeScript strict mode                                                                                                           |
| Styling     | Tailwind CSS v4; tokens in `@theme`                                                                                                        |
| Rendering   | Static export: `output: "export"`, `trailingSlash: false`, `images.unoptimized: true` with pre-optimized images                            |
| Server code | One Cloudflare Pages Function: `functions/api/enquiry.ts`                                                                                  |
| Validation  | Shared Zod schema for form and Function (**Proposed**)                                                                                     |
| Bot check   | Cloudflare Turnstile, verified server-side                                                                                                 |
| Email       | Provider `[Pending]`; Resend behind a small adapter is **Proposed**                                                                        |
| Analytics   | Tool `[Pending]`, must support custom events; Cloudflare Web Analytics does not qualify                                                    |

No Next.js Server Actions, middleware/proxy, ISR, or runtime image optimization in the static site. If runtime Next.js features are required later, reassess Cloudflare Workers (vinext, or OpenNext for existing OpenNext apps).

### Repository structure

```text
src/
  app/                  routes, layout, not-found, sitemap, robots
  components/
    layout/             Header, MobileMenu, Footer, SkipLink
    sections/           Hero, ServiceCards, Process, FAQ, CTA, ...
    ui/                 Button, Card, Field, Badge, Container
    whatsapp/           WhatsAppCharacter, WhatsAppButton
    forms/              EnquiryForm, Turnstile
  content/              typed page content, services, demos, FAQs
  config/site.ts        contacts, hours, navigation, pending flags
  lib/                  analytics, SEO, schema, validation
  types/
  utils/
  hooks/
functions/
  api/enquiry.ts
  _lib/                 security, email adapter
public/                 images, fonts, _headers, _redirects
scripts/                check-pending, inject-csp, check-links
tests/
  unit/
  e2e/
docs/                   SPEC.md, PRD, runbooks
```

Keep content separate from presentation where practical. Keep server-only code and secrets out of client bundles.

### Configuration and environments

- `src/config/site.ts` stores each business value as `{ value, status: "confirmed" | "pending" }`: phone, email, WhatsApp message, working hours, reply target, retention period, demo list, confirmed services.
- Pending values are hidden or show a visible `[Pending]` marker in preview only.
- `scripts/check-pending.mjs` fails a production build if a required value is still pending.
- Provide `.env.example` and `.dev.vars.example`; never commit credentials. Separate preview and production secrets.

## 3. Design system

- Premium corporate style with consistent buttons, cards, and a single icon set.
- Motion is subtle and disabled under `prefers-reduced-motion`.
- Targets are at least 44 × 44 px; every control has visible focus.
- WhatsApp-green buttons use dark text because white text on bright green fails contrast.
- Logo and palette require owner approval. Keep the logo separate from the character.

## 4. Information architecture, content, and metadata

### Navigation

Header: Services, Portfolio, About, Contact, “Request a Quote” button. The keyboard-accessible mobile menu must work. Footer: same links plus Burari, Delhi NCR, Privacy, Terms, phone as text, and email.

### P0 route and search-intent table

Keywords are **Proposed** and must be validated for demand and competition before launch.

| URL                             | Primary search intent                         | Proposed title                                                 |
| ------------------------------- | --------------------------------------------- | -------------------------------------------------------------- |
| `/`                             | Web development and SEO agency Delhi NCR      | Web Development & SEO Agency in Delhi NCR · Baizron Technology |
| `/about`                        | About Baizron Technology                      | About Our Founder-Led Studio · Baizron Technology              |
| `/services`                     | Web development and SEO services              | Services · Baizron Technology                                  |
| `/services/website-development` | Business website and landing-page development | Business Website & Landing Page Development · Baizron          |
| `/services/web-applications`    | React and Next.js developer, remote           | React & Next.js Web Application Development · Baizron          |
| `/services/seo`                 | SEO services Delhi NCR                        | SEO Services: Local, Technical & International · Baizron       |
| `/services/website-maintenance` | Website redesign and maintenance              | Website Redesign & Maintenance Services · Baizron              |
| `/portfolio`                    | Web-development demo projects                 | Portfolio & Demo Projects · Baizron Technology                 |
| `/contact`                      | Contact Baizron                               | Contact Us · Baizron Technology                                |
| `/request-a-quote`              | Website project quote                         | Request a Website or SEO Quote · Baizron                       |

Also provide `/locations/burari`, `/locations/delhi-ncr`, `/privacy`, `/terms`, and a custom 404. If Burari and Delhi NCR cannot be meaningfully distinguished, launch Delhi NCR only and remove Burari from footer, sitemap, and tests.

### Homepage order

1. Header.
2. Hero: value proposition; names Delhi NCR and remote clients worldwide; integrated enquiry form and no separate left-side CTA buttons per owner-approved PRD update. Owner-provided headline and supporting copy are local-preview-only until content approval.
3. Services: four cards linking to the four service pages.
4. Why Baizron: verifiable points only, such as direct communication, founder handling development, clear scope agreed before work, remote delivery.
5. Delivery process: Discuss → Scope in writing → Design → Build and review → Launch and support.
6. Featured demo projects, labelled on the card.
7. Technology expertise.
8. Industries served: short list without links; no implication of past clients.
9. Local/global coverage; IST hours `[Pending]`; email alongside WhatsApp.
10. FAQs.
11. Contact CTA.
12. Footer.

### Page content

| Page              | Required content                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| Each service page | Customer problem, deliverables, process, relevant examples, FAQs, CTA                                       |
| Portfolio         | Context and scope per project; evidence for client work; demo labels. Count `[Pending]`; 3 is **Proposed**. |
| Contact           | Enquiry form, phone as text with click-to-call, WhatsApp, email, hours `[Pending]`                          |
| Request a Quote   | Same form component; source recorded as `quote`; free-consultation option                                   |
| Location pages    | Local business types, how meetings work, relevant examples, local FAQs, unique content, no implied office   |
| Privacy and Terms | As specified in section 9                                                                                   |
| 404               | Helpful message with links to Home, Services, Contact; real 404 status                                      |

### Service capability map

Only publish confirmed capabilities.

| Page                            | Capabilities                                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Websites and landing pages      | Business websites, landing pages, responsive frontend, UI/UX design, deployment, DNS, SSL                               |
| Web applications and e-commerce | Custom web apps, React.js, Next.js, TypeScript, backend/API integration, e-commerce, payment integration where required |
| SEO                             | Audits, keyword research, technical, on-page, off-page, content optimization, local, international, AEO/GEO             |
| Redesign and maintenance        | Redesign, performance, accessibility, maintenance, bug fixes, security updates                                          |

## 5. Functional specification

### 5.1 Contact channels

- One business number with `+91` `[Pending]`, shown as visible text, with `tel:` and `https://wa.me/<digits>?text=<encoded message>` links.
- Email `info@baizron.com` is **Proposed**; confirm mailbox.
- Pre-filled WhatsApp message `[Pending approval]`: “Hi Baizron Technology, I would like to discuss a project. My business is:”
- Offer email beside WhatsApp for international visitors.

### 5.2 Enquiry form

One accessible form on Contact and Request a Quote with states: idle, validating, submitting (button disabled), success, and error.

- Persistent accessible labels and inline errors connected with `aria-describedby`.
- Error summary receives focus; announce status with `aria-live`.
- Preserve typed input after every error.
- Show success only after the server confirms that the email provider accepted the message.
- Errors offer WhatsApp and email; reset Turnstile after every attempt.
- Link the privacy notice beside submit.
- Without JavaScript, show a `noscript` block with phone, email, and WhatsApp.

### 5.3 `POST /api/enquiry` endpoint

Process checks in this order:

1. Allow POST only (`405` with `Allow: POST`).
2. Require `Content-Type: application/json` (`415`).
3. Require an Origin in `ALLOWED_ORIGINS` (`403`); no wildcard CORS.
4. Read at most 20 KB, counting actual bytes (`413`).
5. Parse and validate with the shared schema; reject unknown fields (`400`).
6. Reject a filled honeypot with a generic `400`.
7. Verify Turnstile server-side, including hostname; reject expired/reused tokens (`403`).
8. Build a plain-text email with fixed sender and recipient; `reply_to` only from validated email; reject CR/LF in any header value.
9. Send with an 8-second timeout. Provider failure returns `502`.
10. Return `200 {"ok": true}` only after provider success.

Errors use `{"ok": false, "code": "...", "fields": {}}` with codes `VALIDATION`, `BOT_CHECK`, `ORIGIN`, `TOO_LARGE`, `RATE_LIMITED`, `PROVIDER`, or `SERVER`. Never return stack traces.

Every Function response carries `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, HSTS, and CSP `default-src 'none'; frame-ancestors 'none'`.

- Never log contents, contact details, tokens, or keys. Log only timestamp, result code, and random request ID.
- Rate limit `/api/enquiry` with a Cloudflare WAF rule using the strictest period/threshold the plan allows. Verify on the custom domain. It does not protect `pages.dev`; keep production origins and secrets off preview.
- The rate-limit response may be a non-JSON 429; the client must handle it.
- Domain email: one SPF record covering mailbox and sending provider, DKIM, DMARC starting at `p=none`, then tighten after review.

### 5.4 Consultation and delivery

Consultation requests arrive by form or WhatsApp; confirm availability manually. Before accepting a project, agree scope, currency, milestones, payment method, and dates in writing. A client agreement and legal business name are needed before the first paid project.

### 5.5 Animated WhatsApp character (P0)

- Friendly upper-body human character points at a “Chat on WhatsApp” button. Speech bubble: “Need web development, SEO or a digital solution? Reach out on WhatsApp.”
- Artwork, rights, and maker are `[Pending]`; do not use artwork without written rights. If artwork is missing, stop; a neutral placeholder is allowed in preview only.
- The server-rendered, plain `<a href>` works without JavaScript or animation.
- Reserve a fixed-size box to prevent layout shift; load animation after main content. **Proposed:** CSS-animated SVG or short Lottie, 100 KB compressed.
- Use static image for reduced motion, animation failure, or save-data.
- Labelled, keyboard-accessible Minimise/Dismiss control. Persist choice in guarded `localStorage`; header/footer links remain available.
- Motion longer than five seconds has Pause control or stops by itself within five seconds (**Proposed default**).
- On mobile use a compact sticky version that never covers content, form fields, legal text, or Turnstile; reserve bottom padding and hide while a field is focused.

## 6. SEO, privacy, quality, security, and operations

### SEO

- Unique title and description per page; self-referencing canonical; Open Graph and Twitter tags; one H1; logical headings; internal links; descriptive alt text.
- `sitemap.xml` lists only indexable canonical P0 URLs; `robots.txt` points to it.
- One URL format: HTTPS apex, no trailing slash; `www` redirects to apex.
- Preview builds and all `pages.dev` hosts are noindex. A 404 returns status 404.
- JSON-LD: Organization and Service. LocalBusiness only with a real public business address. No review/rating markup. FAQs are for visitors, not rich results.
- English only; no hreflang or country pages.
- Local queries on location pages; global React/Next.js and remote queries on service pages.
- After launch: Search Console, sitemap submission, eligible Google Business Profile (hide residential address), and consistent Justdial/directories after checking published information.

### Privacy and legal

Privacy notice explains data collected and why, recipients (Cloudflare, Turnstile, email, analytics), retention `[Pending]`, access, deletion request process, and contact details. Terms cover site use, demo-project disclaimer, intellectual property, and governing law. Both require qualified legal review, including for international visitors. The PRD states most DPDP Rules business duties apply from 13 May 2027; design for them now. Delete enquiry emails when retention expires and assign an owner.

### Quality targets and test matrix

| Area            | Target                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Lighthouse      | Performance 95+, SEO 100, Accessibility 95+                                                    |
| Test method     | Mobile preset on production URL, median of 3 runs: Home, one service, one location, quote page |
| Core Web Vitals | p75 LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (field data requires traffic)                         |
| Accessibility   | WCAG 2.2 AA plus manual checks                                                                 |

| Type                    | Coverage                                                                                                                                |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Unit (Jest, RTL)        | Schema, form states, menu, CTA, character controls, analytics adapter                                                                   |
| Function                | Each status; XSS; header injection; oversize; wrong method/type; bad origin; invalid/reused token; provider failure; secret/log hygiene |
| End-to-end (Playwright) | Navigation, 404, enquiry success/failure, mobile menu, responsive widths 360/768/1280, JavaScript disabled                              |
| Manual                  | Keyboard, focus, form screen-reader pass, contrast, broken links, metadata, headers, HTTPS, live-domain rate limit                      |
| CI                      | ESLint CLI, typecheck, unit tests, build, E2E, dependency audit, secret scan                                                            |

### Static page security headers

Place static-site headers in `public/_headers`:

```text
/*
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; formaction 'self'; object-src 'none'

https://:project.pages.dev/*
  X-Robots-Tag: noindex
https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
```

`_headers` does not apply to Function responses; Functions set their own headers. `scripts/inject-csp.mjs` adds a CSP meta tag before scripts in every exported HTML page:

```text
default-src 'self'; script-src 'self' <sha256 hashes> https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'
```

Add analytics origins only after the tool is chosen. Test for zero console CSP violations. Add `includeSubDomains` to HSTS only after every subdomain supports HTTPS.

### Measurement and operations

- Send no personal form data to analytics. Decide on consent before loading the tool. Record events through an adapter; undecided tool remains a no-op.
- Enable two-factor login on Namecheap, Cloudflare, GitHub, and email.
- Verify domain and expiry. Keep auto-renew off as requested; set reminders (**Proposed:** 60, 30, 14, and 7 days before expiry); reminder owner `[Pending]`.
- Send a test enquiry weekly; review errors, dependencies, and search performance.
- Free tiers have limits; email and analytics costs remain pending.

## 7. Sprint plan and acceptance criteria

The PRD's five-day target starts only after Sprint 0 is complete and remains a target, not a promise.

### Sprint 0 — Owner inputs and accounts

Confirm business number/WhatsApp, mailbox/mail host, email and analytics providers/consent, logo/palette/font/copy, demos/assets, character artwork/rights/maker/message, domain registration/expiry, deliverable services/providers (including payments and off-page SEO), public address/contact eligibility, GitHub/Cloudflare accounts with two-factor authentication, and copied DNS records before nameserver changes. Before launch confirm retention/access, legal review, response target, hours, renewal reminders, and keywords. Before quoting confirm budgets/currencies/packages/international payments. Before the first paid project confirm legal business name and client agreement.

Sprint 0 also produces:

- `docs/pending-register.md`, listing every pending item with needed-by stage, owner, due date, and value; gather values one group at a time.
- `docs/content-draft.md`, containing draft copy for every P0 page, visibly marked DRAFT and using only PRD facts and owner-confirmed facts.
- `docs/runbooks/dns.md`, recording existing DNS records, Cloudflare setup, record copying (especially MX/SPF/DKIM), Namecheap nameserver changes, email verification, and rollback steps.
- A proposed keyword-to-URL table marked as needing search-demand validation.

**Acceptance:** every Day 0 item has an owner and due date and is confirmed or its deferral is approved in writing.

### Sprint 1 — Foundation, CI, preview, and email test

**Tasks**

- Configure project, static export, folder structure, and `config/site.ts` pending flags.
- Configure lint, typecheck, Jest/RTL, Playwright, and GitHub Actions.
- Use Cloudflare Pages Git integration for production deployments from `main` when hosting is configured; disable preview deployments for `dev` and do not add workflow-managed deployment jobs.
- Keep the minimal preview-only email test Function as a separate, still-pending Sprint 1 item.
- Configure security headers, pending-value guard, environment examples, and setup instructions.
- Pin Node in `.nvmrc`; provide `.env.example` and `.dev.vars.example`.
- CI runs lint, typecheck, tests, build, `npm audit`, and a secret scan.
- Create `public/_headers` with security headers and `pages.dev` noindex rules.
- Add temporary `functions/api/email-test.ts`: POST only, protected by a secret header, disabled when `DEPLOY_ENV=production`, and sends a fixed message to `ENQUIRY_TO`. Delete it in Sprint 6.
- Document Cloudflare Pages build command, `out/` output directory, variables, and secrets. Account/hosting setup itself remains owner-controlled.

**Acceptance**

- Clean clone installs, lints, typechecks, tests, and builds.
- Cloudflare Pages Git integration is configured to deploy production from `main`, and preview deployments for `dev` are disabled.
- Preview test email reaches the inbox.
- No repository secrets.

### Sprint 2 — Design system and layout

Define tokens in Tailwind `@theme`; self-host approved font with `next/font`; implement Container, Button, Card, Badge, Field, SectionHeading, SkipLink, Header, accessible MobileMenu, Footer, and not-found page. Pending contact values must not appear in production.

**Acceptance:** keyboard menu closes on Escape and returns focus; no horizontal scroll at 320 px; contrast passes AA and reduced motion is respected; unknown URL returns custom 404 with status 404. Add menu/button component tests and a 404 E2E test.

### Sprint 3 — Homepage

Build every section separately with typed content in `src/content`; exact section order; copy must be approved or marked DRAFT in preview. Reasons to choose Baizron must be verifiable. FAQs use native `details`/`summary`. Use plain WhatsApp link for now; character belongs to Sprint 7. Optimize images in advance with explicit dimensions. Add E2E order and CTA test.

**Acceptance:** exact section order; hero names Delhi NCR and remote clients worldwide with both CTAs; four service cards; no industry links or testimonials; demo cards are labelled “Demo project”.

### Sprint 4 — Services hub, service pages, and About

Build `/services`, `/services/website-development`, `/services/web-applications`, `/services/seo`, `/services/website-maintenance`, and `/about`. Use one `ServicePage` template driven by typed content with unique page content. SEO covers local, international, AEO/GEO without ranking or AI-citation promises. Publish only services confirmed in `config/site`. Use unique title, description, and canonical from route table.

**Acceptance:** service pages include problem, deliverables, process, examples, FAQs, CTA; only confirmed services shown; distinct pages with one intent each; truthful founder-led About.

### Sprint 5 — Portfolio and locations

Build `/portfolio` from typed data with context, scope, technology, and mandatory `isDemo` flag. Types must make client name/results impossible for demos. Build `/locations/burari` and `/locations/delhi-ncr` with distinct useful content; no address, office, or map pin. If not distinct, tell owner and add a config switch removing Burari from routes, footer, sitemap, and tests.

**Acceptance:** demos labelled, no client names/results; location pages distinct with no implied office.

### Sprint 6 — Enquiry form and secure endpoint

Use one `EnquiryForm` on Contact (`source=contact`) and Request a Quote (`source=quote`). Shared Zod schema in `src/lib/validation`. Implement `functions/api/enquiry.ts` in the specified ten-step order; Turnstile, plain-text email adapter in `functions/_lib`, 8-second timeout, generic errors, no-store, and security headers. Use official Turnstile test keys in development and tests. Provide dashboard instructions for WAF rate limit and SPF/DKIM/DMARC. Delete `functions/api/email-test.ts`.

**Acceptance:** valid preview mail arrives; invalid, spam, and provider-failure states are correct and preserve input; all Function test-matrix scenarios pass; no personal data or secrets in logs/client bundle; email-test Function removed.

### Sprint 7 — Animated WhatsApp character and contact CTAs

Use only approved licensed artwork; if unavailable, stop and report it or show a neutral placeholder in preview only. Server-render the link; lazy-load animation after main content into a reserved box. Provide static fallback, reduced-motion handling, pause/auto-stop, guarded persistent minimize/dismiss, and compact sticky mobile mode hidden while a form field is focused. Provide click-to-call with number as text and email link. Test links, fallback, dismissal, overlap at 360/768/1280 px.

**Acceptance:** correct link/message on desktop/mobile; works without JavaScript; static fallback for reduced motion/failure; persistent keyboard-accessible dismissal; CLS ≤ 0.1; no mobile overlap.

### Sprint 8 — Legal pages, SEO, and analytics

Build `/privacy` and `/terms`; mark DRAFT until legal review. Add metadata helpers, canonicals, Open Graph image, `sitemap.ts`, static `robots.ts`, Organization/Service JSON-LD; no LocalBusiness without approved public address. Add analytics adapter and four events; load approved tool with approved consent, or keep no-op while undecided. Add `scripts/inject-csp.mjs` and `scripts/check-links.mjs` to build and CI. Only `DEPLOY_ENV=production` is indexable.

**Acceptance:** approved legal text; unique metadata/canonicals, valid sitemap/robots/JSON-LD; four events with no personal data; no CSP console errors.

### Sprint 9 — Accessibility, performance, security, and QA

No new features. Add axe checks on every P0 route and Lighthouse CI (mobile, 3 runs, median). Fix findings, critical first. Run full test matrix; provide keyboard/screen-reader/real-device checklist. Audit visible text, metadata, JSON-LD against truth rules and source each claim. Write `docs/launch-report.md` with results, unmet targets requiring approval, and open defects.

**Acceptance:** no serious/critical axe issue and manual keyboard/screen-reader checks done; Lighthouse results recorded; security tests pass, no critical defects; no unapproved/false claims.

### Sprint 10 — Production release and handover

Confirm pending guard and exact production variable/secret list. Write `docs/runbooks/release.md` for merge, deploy, custom domain, HTTPS, `www` → apex, WAF, `pages.dev` noindex, rollback. Provide smoke-test script for `https://baizron.com`. Write `docs/runbooks/operations.md` for weekly test enquiry, lead-log CSV (`date, source, market, service, status, value`), dependency updates, renewal reminders, data deletion, and incident steps.

**Acceptance:** approved P0 pages/navigation; live HTTPS, www redirect, real 404, headers; successful/failed live submissions, rate limit, contact links; analytics and production performance; sitemap submitted; privacy published; unmet targets approved in writing.

### Sprint 11 — P1 growth after launch

Use analytics, Search Console, and lead-log data to rank industry pages, pricing, blog, case studies, and location content by expected lead value and effort. Also compare competitors on service coverage, pricing transparency, portfolio, trust, search, mobile UX, and conversion. Consider LinkedIn, WhatsApp Business, directories, Instagram, Facebook, Upwork, Fiverr, and Clutch where relevant; follow platform rules and opt-outs. Wait for approval, then build one item at a time using file-based MDX, sitemap, and tests. Never publish unapproved prices/case studies.

### Sprint 12 — P2 platform and chatbot (future)

Design only, no code. Write a separate CMS/chatbot spec covering user value, architecture, Pages vs Workers, cost, consent, retention, abuse protection, fallback, accessibility, and performance. Wait for approval.

### Fix and review workflow

- Bug report format: `BUG: [what happened] / EXPECTED: [...] / STEPS: [...]`. Find root cause, explain it, add a failing test, then make the smallest fix.
- For review, inspect the sprint diff against this specification. List security, accessibility, performance, content-truth, and missing-requirement issues by severity. Do not modify code until owner approval.

## 8. Project-specific permanent engineering rules

- Work only on the approved current sprint; never implement a later sprint automatically.
- Follow source authority: PRD, then this specification, then the task prompt. UI design is a proposed design baseline and cannot override product requirements.
- Never convert pending values to facts or weaken safeguards to accommodate deferred hosting, domain, email, analytics, or credentials.
- Read the installed Next.js version's local docs before framework changes.
- Pin dependency versions, test behavior, run lint/typecheck/tests/build, and report only verified outcomes.
- Every feature requires meaningful tests; user-facing UI additionally requires visual and accessibility verification.
