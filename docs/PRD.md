# Baizron Technology — Product Requirements Document

**Version:** V1.0  
**Date:** 23 December 2026  
**Domain:** baizron.com  
**Status:** For owner approval  
**Delivery posture:** Launch-first

`[Pending]` means unconfirmed. Nothing pending may be published as fact. The pending register in section 7 lists owner-dependent decisions.

## 1. Product strategy

### Purpose

Launch a professional, fast, conversion-focused website for Baizron Technology, a web development and SEO agency. The immediate goal is to acquire paid projects from small businesses while supporting domestic and international enquiries from launch.

### Business identity

- Brand: **Baizron Technology** (singular).
- Domain: `baizron.com`; registrar is Namecheap.
- The domain order cost was reported as USD 6.68 and paid. This is internal information and must not be published. Verify the active registration and expiry in the registrar dashboard before deployment.

### Audience and positioning

- Primary audience: local shops, clinics, institutes, restaurants, service businesses, and startups in Burari, Sant Nagar, North Delhi, and Delhi NCR.
- Secondary audience: remote clients, startups, and agencies worldwide.
- USA, UK, Canada, and Australia are candidate markets, not validated priorities.
- Value proposition: one partner for modern websites, web applications, search visibility, and ongoing support, with direct communication and remote delivery.
- Describe the business as founder-led. The founder handles web development; SEO delivery may involve collaborators.
- Express affordability as “clear scope, agreed before work starts.” Do not state prices until approved.

### Success measures

Track qualified enquiries, quote requests, paid projects, conversion rate, and organic impressions and clicks by market. Establish a baseline after launch. Do not promise rankings, traffic, or revenue. Prioritize revenue-generating work over nonessential platform features.

| Term            | Definition                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------- |
| Lead            | A successful form submission, or a real WhatsApp or phone conversation. A click alone is not a lead. |
| Qualified lead  | A service we deliver, a real business need, and a working contact route.                             |
| Conversion rate | Qualified leads divided by website visits for the same period.                                       |
| Paid project    | Scope agreed and first payment received.                                                             |
| Lead log        | A simple founder-maintained spreadsheet: date, source, market, service, status, value.               |

## 2. Service catalogue and scope

### Capabilities

- **Web development:** business websites, landing pages, custom web applications, React.js and Next.js development, TypeScript, responsive frontend development, backend/API integration, and e-commerce including payment integration where required.
- **Design and support:** UI/UX design, website redesign, performance optimization, accessibility improvements, maintenance, bug fixes, security updates, deployment, DNS, and SSL setup.
- **Search services:** SEO audits, keyword research, technical SEO, on-page and off-page SEO, content optimization, local SEO, and international SEO. AEO and GEO may be offered as content and discoverability optimization without promising AI citations or search positions.

The catalogue is a list of capabilities, not a list of pages. Publish a service only when delivery capability is confirmed.

### Launch scope (P0)

| Page                                          | URL                             |
| --------------------------------------------- | ------------------------------- |
| Home                                          | `/`                             |
| About                                         | `/about`                        |
| Services hub                                  | `/services`                     |
| Websites and landing pages                    | `/services/website-development` |
| Web applications and e-commerce               | `/services/web-applications`    |
| SEO (including local, international, AEO/GEO) | `/services/seo`                 |
| Redesign and maintenance                      | `/services/website-maintenance` |
| Portfolio                                     | `/portfolio`                    |
| Contact                                       | `/contact`                      |
| Request a Quote                               | `/request-a-quote`              |
| Burari location                               | `/locations/burari`             |
| Delhi NCR location                            | `/locations/delhi-ncr`          |
| Privacy and Terms                             | `/privacy`, `/terms`            |
| Custom 404                                    | Required                        |

Use real content and clearly labelled demo projects.

### Releases and exclusions

- **P1:** industry pages, pricing/packages, blog, verified case studies, expanded location/service content.
- **P2:** CMS, careers, client dashboard, and more advanced server-side features. No authentication, database, or dashboard is required for the initial marketing website.
- Website chatbot is a future phase, not a launch blocker. When implemented, it should answer common service questions, collect only basic enquiry details with consent, offer handoff to WhatsApp or the form, provide a fallback when unavailable, avoid unverified claims, and avoid unnecessary personal data.
- Promote a feature to P0 only if necessary for lead conversion.

## 3. Information architecture and content

### Homepage order

1. Header and navigation.
2. Hero with a value proposition and integrated enquiry form; omit separate left-side Hero CTA buttons. Keep conversion links in the Header and Footer, and keep the WhatsApp contact widget as a separate feature.
3. Four service cards.
4. Reasons to choose Baizron (verifiable points only).
5. Delivery process.
6. Featured projects (demos labelled on the card itself).
7. Technology expertise.
8. Industries served (short list, no links until P1, and no implication of past clients).
9. Local and global service coverage.
10. FAQs.
11. Contact CTA and footer.

Omit testimonials entirely until genuine, permissioned testimonials exist.

### Page requirements

- **About:** truthful founder/team capabilities and delivery model.
- **Service pages:** customer problem, deliverables, process, relevant examples, and CTA.
- **Portfolio:** project context and scope; evidence for client work. Every demo is labelled “Demo project” and shows no results or client name. Demo count is `[Pending]`.
- **Location pages:** unique useful local content (local business types, how meetings work, relevant examples, local FAQs), not duplicated doorway pages. Do not imply an office. If Burari and Delhi NCR cannot be clearly differentiated, launch Delhi NCR only.
- **Navigation:** Services, Portfolio, About, Contact, and Request a Quote button. Provide a mobile menu. Footer adds locations and legal pages. Include a meaningful 404 page.
- Use concise English as the primary language for both markets. Keep local relevance on location pages and global remote-delivery messaging on core service pages.
- The home hero names Delhi NCR and remote clients worldwide. Show IST working hours `[Pending]` and offer email alongside WhatsApp for international visitors.
- No country pages or hreflang at launch.

### Design, trust, and conversion

- Premium corporate visual style. Proposed palette: navy `#0B1220`, blue `#2563EB`, light background `#F8FAFC`, and white surfaces.
- Proposed typography: Inter or Geist, self-hosted. Use consistent spacing, buttons, cards, and icons; subtle motion must respect reduced-motion preferences.
- Final logo and palette require approval before Day 1.
- Show authentic experience, transparent service scope, and a clear enquiry process.
- Never invent clients, reviews, certifications, project outcomes, or guarantees.
- Do not publish private residential contact information.

## 4. Functional requirements

### FR-01 — Contact channels

- One common business number with `+91` country code for Indian and international clients.
- Provide click-to-call, WhatsApp Business, and professional email (proposed `info@baizron.com`).
- Confirm the number and mailbox before launch.
- Show the number as text, not only behind a button.

### FR-02 — Enquiry and quote

Use one form component on `/request-a-quote` and `/contact`.

| Field               | Rule                                              |
| ------------------- | ------------------------------------------------- |
| Name                | Required                                          |
| Email / phone       | At least one required                             |
| Country             | Required; preselected India                       |
| Requested service   | Required; includes “Not sure / free consultation” |
| Budget range        | Optional; ranges and currency `[Pending]`         |
| Project description | Required                                          |

Provide accessible labels, validation, loading, success, and failure states. Keep typed input after an error. Confirm success only after the server reports successful delivery to the mail provider. On failure, offer WhatsApp and email. Route enquiries to a monitored inbox. First-reply target is `[Pending]`.

**Acceptance:** a valid test submission reaches the inbox; invalid, spam, and provider-failure cases show the correct message.

### FR-03 — Submission security

- Endpoint: a Cloudflare Pages Function beside the static site, sending through an email provider `[Pending]`.
- Verify Turnstile server-side; validate and sanitize all input; apply rate limits; keep credentials in server-side secrets.
- Minimize personal data, link the privacy notice at the form, and delete enquiry data after a stated retention period `[Pending]`.

### FR-04 — Consultation and delivery

Free consultation requests arrive through the form or WhatsApp; confirm availability manually. Before accepting a project, agree scope, currency, milestones, payment method, and delivery dates in writing.

### FR-05 — Measurement

- Use privacy-aware analytics and Search Console.
- Track successful form submissions, quote requests (form submitted from the quote page), WhatsApp clicks, and call clicks.
- Distinguish clicks from confirmed leads and paid conversions. Send no personal form data to analytics.
- The tool must support custom events; Cloudflare Web Analytics does not. Select the tool and decide whether consent is required before Day 1 `[Pending]`.

### FR-06 — Animated WhatsApp character (P0)

- A friendly animated upper-body human character points down toward a prominent clickable “Chat on WhatsApp” button.
- Speech bubble: “Need web development, SEO or a digital solution? Reach out on WhatsApp.”
- Open a direct chat to the common `+91` number `[Pending]` with a pre-filled enquiry message. Draft wording, pending approval: “Hi Baizron Technology, I would like to discuss a project. My business is:”
- Animation is lightweight, loaded after main content, and reserves space to prevent layout shift. Meet section 6 performance targets with it enabled.
- Reduced-motion preference or animation failure shows a static version.
- The labelled, keyboard-accessible control can minimize or dismiss the character and retains that choice. Motion lasting more than five seconds can be paused or stopped.
- Sticky mobile CTA uses a compact character and never covers content, form fields, or legal text.
- The button works without animation or JavaScript. Keep the brand logo separate.
- Test link and animation on mobile and desktop.
- Artwork, usage rights, and animation maker are `[Pending]` and a Day 0 input; deferral requires owner approval.

## 5. Search and technical architecture

### Local/global SEO and technical SEO

- Target relevant queries such as website development in Burari, web developer in North Delhi, and SEO services in Delhi NCR. Use service-specific English content for global React/Next.js and remote-development queries.
- Validate keyword demand and competition before expanding pages. Give each P0 page one primary search intent in a keyword-to-URL table.
- Provide unique titles/descriptions, self-referencing canonicals, `sitemap.xml`, `robots.txt`, semantic headings, internal links, Open Graph, optimized images, and descriptive alt text. Verify indexing and avoid duplicate URLs.
- Structured data: Organization and Service. Use LocalBusiness only when a public business address can be shown, because Google requires an address. Never use a residential or fake address.
- FAQs are for visitors; do not expect FAQ rich results from Google.
- Use one URL format (apex, no trailing slash); noindex preview and `pages.dev` addresses; 404 must return status 404.

### Local visibility

Use Google Business Profile only if eligible through in-person customer contact; hide a residential address where applicable. After launch, use consistent Justdial and relevant directory listings only after checking what each publishes. Do not create fake offices or location listings.

### Technology and repository

- Next.js App Router, React, TypeScript, and Tailwind CSS.
- Static export for launch.
- Organize `src/app` by route; `src/components` by layout, sections, and UI; shared `config`, `lib`, `types`, `utils`, and `hooks`; public assets and tests; `functions/` for the form endpoint.
- Keep content separate from presentation where practical.
- Static-export constraints: pre-optimize images (`images.unoptimized` or a custom loader); no Next.js Server Actions or middleware; configure headers and redirects through Cloudflare `_headers` and `_redirects`.

### Hosting, CI/CD, and security baseline

- GitHub repository connected to Cloudflare Pages; CI/CD builds static output and deploys.
- Add the domain to Cloudflare, copy existing DNS records (especially email), then set assigned nameservers at Namecheap.
- Connect the domain, verify HTTPS, and redirect `www` to apex with a Cloudflare redirect rule.
- If server-side Next.js features are later required, reassess Workers; Cloudflare recommends vinext there, with OpenNext for existing OpenNext apps.
- Enable two-factor login on Namecheap, Cloudflare, GitHub, and email.
- Configure HSTS, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, and frame protection.
- Configure SPF, DKIM, and DMARC. Run a dependency audit in CI.

## 6. Quality, launch, and operations

### Nonfunctional targets

- Lighthouse Performance **95+**, SEO **100**, Accessibility **95+**.
- Test on the mobile preset against the production URL; use the median of three runs on Home, one service page, one location page, and the quote page.
- Core Web Vitals at p75: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1. Field results require real traffic.
- Target WCAG 2.2 AA. Automated scores alone do not prove compliance.

### Quality assurance

- Jest and React Testing Library for interactive components (form, menu, CTA).
- Playwright for navigation, enquiry, and responsive flows.
- Manually check keyboard use, visible focus, a screen-reader pass on the form, contrast, mobile layouts, broken links, form failures, metadata, security headers, dependency vulnerabilities, and HTTPS.
- Run lint, typecheck, tests, and build in CI.

### Delivery plan

| Stage        | Work and exit condition                                                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Day 0 (gate) | Number, mailbox, form and analytics providers, logo, palette, page copy, demos, animated character, domain check, and nameserver change started. |
| Day 1        | Foundation, design system, layout; deploy a noindex preview; test email delivery.                                                                |
| Day 2        | Home, services hub, four service pages, About.                                                                                                   |
| Day 3        | Portfolio, locations, form, WhatsApp CTA.                                                                                                        |
| Day 4        | Legal pages, SEO, accessibility, security, testing.                                                                                              |
| Day 5        | Production release, DNS and HTTPS checks, smoke tests, Search Console.                                                                           |

Five days is a target that starts only after Day 0 is complete.

### Launch acceptance

All P0 pages have approved content and working navigation; contact channels and successful/failed submissions are tested; there are no critical defects; production domain and HTTPS are verified; metadata and sitemap are validated; privacy disclosures are published; analytics events are checked; and performance results are recorded. Record unmet targets and obtain approval before launch.

A critical defect loses enquiries, exposes data or secrets, breaks a P0 page, or publishes a false claim. These four criteria cannot be waived.

### Privacy and operations

- Privacy notice states what is collected, why, which providers receive it, retention, and how to request deletion.
- India's DPDP Rules apply most business duties from 13 May 2027; design for them now and obtain qualified legal review, including for international visitors.
- Domain cost is reported paid. Cloudflare Pages, DNS, SSL, GitHub, and Search Console may have free tiers subject to limits. Email, form-delivery, and analytics costs are pending.
- Keep domain auto-renew off as requested; set renewal reminders before expiry; reminder dates and owner are `[Pending]`.
- Monitor enquiries, errors, dependencies, and search performance; send a test enquiry weekly.

## 7. Acquisition and open decisions

### Client acquisition

Start with Burari and Delhi NCR organic search, relevant local directories, LinkedIn, WhatsApp Business, and personalized outreach. Use portfolio demos for pitching. Expand through Instagram, Facebook, Upwork, Fiverr, and Clutch where relevant. Respect platform rules and opt-outs. Organic search takes time; do not rely on it for first leads.

### Competitive research

Compare relevant local and international agencies on service coverage, pricing transparency, portfolio quality, trust signals, search visibility, mobile UX, and conversion paths. No competitor audit has been performed; competitive superiority is not established. This is not a launch blocker.

### Pending register

Owner and due date are `[Pending]` for every item.

| Item                                                                       | Needed by                                  |
| -------------------------------------------------------------------------- | ------------------------------------------ |
| Business number; `info@baizron.com` mailbox and mail host                  | Day 0                                      |
| Form email provider; analytics tool and consent approach                   | Day 0                                      |
| Logo, palette, font; page copy and writer                                  | Day 0                                      |
| Demo projects and portfolio assets                                         | Day 0                                      |
| Animated character artwork, rights and maker; pre-filled message approval  | Day 0                                      |
| Domain activation and expiry check                                         | Day 0                                      |
| Services deliverable now (including payments and off-page SEO) and by whom | Day 0                                      |
| Public business address, if any; in-person customer contact                | Before structured data or Business Profile |
| Data retention period and access; privacy and terms review                 | Before launch                              |
| First-reply target; working hours; renewal reminders                       | Before launch                              |
| Budget ranges, currencies, packages, international payment method          | Before quoting                             |
| Legal business name and client project agreement                           | Before first paid project                  |
| Target keywords and priority international market                          | Keywords before launch; market after data  |

### Scope control

Keep the first release focused on enquiries and paid projects. Defer features that do not support launch or near-term revenue. Review every additional feature against launch effort, cost, and expected business value. Any additional service or claim requires confirmed delivery capability.

### Source change log

V1 and review merged as V1.0: independent-review block, stray version labels, and repeated notes removed; exact P0 page list with four service pages; animated-at-launch WhatsApp character with performance/accessibility rules; chatbot moved to future phase; one shared form with email-or-phone, optional budget, spam and failure handling; static-export limits, structured-data rule, security baseline, event-capable analytics; Day 0 gate and launch definitions; pending register.

## 8. Launch security implementation

### Input and XSS protection

Treat enquiry input as plain text. Validate types, allowed values, and field lengths on the server. Use context-appropriate output escaping in email and UI. Avoid unsafe HTML rendering.

### Form endpoint protection

- Accept POST with the expected content type only; reject malformed or oversized requests.
- Use same-origin requests and reject unexpected browser origins.
- Verify Turnstile server-side; reject expired or reused tokens.
- Apply rate limits.
- Use fixed recipient and sender; validate `reply-to` and reject email header injection.
- Return generic errors without stack traces; mark form API responses `no-store`.

### Secrets and privacy

Keep provider credentials in server-only Cloudflare secrets; separate preview and production credentials; never commit secrets. Do not log form contents, contact details, tokens, or API keys. Return generic errors without stack traces and use no-store responses.

### Pre-launch verification

Test invalid input, XSS payloads, header injection, oversized requests, unsupported methods, invalid/reused Turnstile tokens, rate limits, and provider failures. Verify security headers on static pages and function responses, and confirm no secrets appear in client bundles or logs. Resolve critical security defects before release.

### Section 8 change log

V1.0 security clarification supplements FR-03, the security baseline, and quality assurance. It adds no product features, database, authentication, or infrastructure. Existing pending decisions and owner approval remain unchanged.
