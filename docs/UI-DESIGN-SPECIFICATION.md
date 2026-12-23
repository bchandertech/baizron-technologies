# Baizron Technology — UI Design Specification

**Version:** 1.0  
**Date:** 23 December 2026  
**Status:** Proposed design baseline

This is a Markdown conversion of `Baizron_Technology_UI_Design_Specification.docx`. The source refers to a “latest supplied screen.webp”; that image is not included in the supplied `docs` folder, so this conversion does not reconstruct or infer its contents. Final owner approval is required for the proposed visual direction and assets below.

Create an original, premium corporate website that converts visitors into genuine enquiries for web development, software development, SEO, and maintenance. The website should feel carefully designed by an experienced UI/UX professional, with visual confidence, restrained motion, and clearly written content.

## 1. Creative direction

- Primary direction: modern editorial corporate UI, bold but controlled headings, clean white/navy section rhythm, royal-blue actions, and authentic photography.
- Founder-led positioning: professional and approachable for Delhi NCR small businesses and remote international clients. Capture leads without aggressive pop-ups.
- Scope: 15 P0 routes from PRD V1.0, designed for desktop and mobile. Add no product features, fake testimonials, customer logos, pricing, or result claims.

### Reference sites and learning goals

| Reference    | Learn from                                                    |
| ------------ | ------------------------------------------------------------- |
| Ramotion     | UI composition, confident hierarchy, and service presentation |
| Clay         | Typography rhythm, art direction, and project storytelling    |
| Flowtrix     | Modern B2B presentation and selective motion                  |
| Digital Silk | Corporate positioning, quote CTA, and conversion journey      |
| Netguru      | Clear service-detail architecture and evidence-led content    |
| WebFX        | Portfolio organization and conversion-minded content          |
| PageTraffic  | Local SEO service messaging and customer search intent        |

References are inspiration, not a verified ranking or a performance audit. Do not reproduce competitor UI, copy, or assets. Decisions below are proposed for Baizron and are not extracted competitor tokens. Source scope recorded in the document: `Baizron_Technology_PRD_V1(3).pdf` and the latest supplied `screen.webp`.

## 2. Brand colors and typography

Use a light-first theme: predominantly white, pale-slate section separation, deep navy for selected high-impact sections, royal blue for primary actions, sky blue as a supporting accent, and green only for WhatsApp.

| Token/value | Name           | Use                                                               |
| ----------- | -------------- | ----------------------------------------------------------------- |
| `#0B1220`   | Deep Navy      | Dark panels, footer, primary headline tone                        |
| `#2563EB`   | Royal Blue     | Primary CTA, active links, selected states                        |
| `#1D4ED8`   | Blue hover     | Primary-button hover and pressed state                            |
| `#60A5FA`   | Sky Blue       | Highlights and suitable contrast on navy; not small text on white |
| `#F1F5F9`   | Light Slate    | Soft section separation, muted card fill                          |
| `#F8FAFC`   | Off-white      | Optional subtle surface                                           |
| `#FFFFFF`   | White          | Main page surfaces and text on dark areas                         |
| `#0F172A`   | Ink            | Main body headings and high emphasis                              |
| `#475569`   | Slate text     | Secondary copy and labels; verify contrast                        |
| `#E2E8F0`   | Border         | Fine dividers and noncritical outlines                            |
| `#25D366`   | WhatsApp green | WhatsApp-specific cue; use dark text/icon if needed for contrast  |

### Typography

| Element          | Typeface and weight | Desktop / mobile                       |
| ---------------- | ------------------- | -------------------------------------- |
| Hero H1          | Geist Sans 700      | 56–60 / 34–40 px, 1.1–1.15 line height |
| H2               | Geist Sans 600–700  | 36–40 / 28–32 px, 1.2 line height      |
| H3               | Geist Sans 600      | 22–24 / 20–22 px, 1.3 line height      |
| Body             | Inter 400           | 16–18 / 16 px, 1.55–1.7 line height    |
| Buttons / labels | Inter 600 / 500     | 14–16 / 14–16 px, 1.4 line height      |

Self-host only necessary variable WOFF2 fonts. Geist Sans and Inter are the proposed pairing; use system sans-serif fallbacks and no more than two families. Logo, palette, imagery, and font pairing require approval; no new branded color scheme is implied.

## 3. Grid, components, and visual rules

| Token             | Desktop                  | Mobile                          |
| ----------------- | ------------------------ | ------------------------------- |
| Design canvas     | 1440 px master           | 390 px master; test 320 px      |
| Content width     | Max 1200 px, centered    | Full width within safe gutters  |
| Grid              | 12 columns; 24 px gap    | 4 columns; 16 px gap            |
| Page padding      | 48–64 px at large widths | 20–24 px; 16 px at narrow width |
| Section spacing   | 80–112 px vertical       | 48–64 px vertical               |
| Component spacing | 8 px rhythm; 16/24/32/48 | 8 px rhythm; 12/16/24/32        |
| Buttons / targets | Minimum 44 px            | Minimum 44 px                   |
| Radius            | 8–12 px controls/cards   | Same tokens                     |

### Reusable components

| Component            | Design and interaction                                                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header / nav         | Compact logo left; Services, Portfolio, About, Contact; blue Request a Quote at right. Active route state and visible focus. Mobile menu has labelled close and Escape behavior. |
| Buttons              | Solid-blue primary, outline/text secondary; WhatsApp green only. Hover, pressed, focus, disabled/loading states; no gratuitous gradients.                                        |
| Service rows / cards | Four cohesive services. Editorial rows or simple cards with clear title, benefit, and visible detail link. Consistent icons; avoid excessive borders.                            |
| Project card         | Real device preview, project type, short context, honest “Demo project” label; no fabricated client results.                                                                     |
| FAQ accordion        | Clear question and expand control; accessible expanded/collapsed state.                                                                                                          |
| Form controls        | Persistent label, helper text where needed, input border, error, focus, submitting, success, and failure states.                                                                 |
| Footer               | Deep navy, separate columns for navigation, contact, locations, and legal links; no clutter.                                                                                     |

Use authentic licensed technology/workspace photography, minimal props, and consistent crops. Use a cohesive line-icon set. Shadows are subtle and layouts spacious. Do not rely on decorative badges, repeated empty cards, glass effects, or stock images presented as staff.

## 4. Homepage composition

Design the master at desktop 1440 px and mobile 390 px. Preserve the latest Stitch screenshot's editorial direction and exact PRD section order. Improve spacing, contrast, and visual impact without unnecessary restructuring.

| Section                 | Layout and required content                                                                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header                  | Compact white navigation and clear blue quote CTA; logo and WhatsApp character are separate.                                                                                                        |
| Hero                    | Two columns: outcome-focused heading and concise Delhi NCR + remote-worldwide copy with Request a Quote and Chat on WhatsApp on the left; premium device/work visual on the right. Stack on mobile. |
| Core services           | Four aligned entries: Website Development & Landing Pages; Custom Web Applications & E-Commerce; SEO (local, international, AEO/GEO); Website Redesign & Maintenance.                               |
| Why Baizron             | Verifiable benefits: clear scope, direct founder-led communication, transparent technical quality. No unearned-results claims.                                                                      |
| Delivery process        | Deep navy; four stages: discovery/planning, architecture/design, development/testing, launch/support. Clear reading order.                                                                          |
| Featured demo projects  | Alternating text and realistic device previews from the latest reference. Actual demos only, labelled “Demo project”. If none are ready, owner approves omission/empty state.                       |
| Technology expertise    | Verified stack only; compact icon/text row, not fake partner marks.                                                                                                                                 |
| Industries served       | Short readable target-sector list; no implication of previous client work and no P0 industry pages.                                                                                                 |
| Local + global coverage | Deep navy with subtle map-like illustration. No Mumbai/US office claims. Delhi NCR and remote coverage; link location pages.                                                                        |
| FAQs                    | Open one question by default if appropriate; address cost, timing, maintenance, SEO, and international delivery without false guarantees.                                                           |
| Final CTA and footer    | Quote CTA and confirmed contact routes; footer includes location/legal links.                                                                                                                       |

Draft hero headline: “Websites & software engineered for real business growth.” Supporting copy: “Founder-led development and search visibility for businesses in Delhi NCR and remote clients worldwide.” Final copy needs owner approval.

## 5. Page templates and launch screens

Each route shares header, footer, colors, type, and CTA logic. Use unique page content rather than repetitive marketing templates. Design desktop and mobile for every route.

| Route                           | UI structure                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/`                             | Homepage master from section 4.                                                                                     |
| `/about`                        | Founder-led hero, actual experience/capabilities, delivery model, honest values, enquiry CTA.                       |
| `/services`                     | Service overview with four links, process, quote CTA.                                                               |
| `/services/website-development` | Customer problem, website/landing deliverables, responsive design, process, real demo if available, FAQ, quote CTA. |
| `/services/web-applications`    | Custom app/integration/e-commerce scope, process, example if available, FAQ, quote CTA.                             |
| `/services/seo`                 | Search-visibility goals, service scope, audit/process, local/international/AEO/GEO; no ranking guarantees.          |
| `/services/website-maintenance` | Redesign/support problems, deliverables, process, quote CTA.                                                        |
| `/portfolio`                    | Actual work or labelled demos; concise context, scope, image, live link if available.                               |
| `/contact`                      | Contact details, approved business hours, email/WhatsApp/call, shared enquiry form.                                 |
| `/request-a-quote`              | Project form as focus; simple next-step copy and fallback contact channels.                                         |
| `/locations/burari`             | Unique local audience, meeting arrangements, relevant examples/FAQs, CTA.                                           |
| `/locations/delhi-ncr`          | Region-specific value proposition, unique relevant content, CTA.                                                    |
| `/privacy`, `/terms`            | Separate readable legal pages, logical headings, effective date, approved copy only.                                |
| 404                             | Friendly error and direct Home, Services, Contact links; no fake content.                                           |

The source describes 15 launch routes including 404; legal pages are separate designs sharing a template. Burari can be deferred only with owner approval if unique content is not feasible.

## 6. Lead generation and WhatsApp interaction

### WhatsApp character — required at launch

- Visual: realistic, friendly, professionally dressed human visible waist-up; natural smile, gentle head movement, index finger pointing downward. No cartoon or generic 3D avatar. Artwork must be licensed or owner-provided.
- Desktop: compact bottom-right widget with clear viewport-edge padding, above the button. Do not obscure text, navigation, quote form, or legal footer. Do not overlay the logo.
- Speech bubble: “Need web development, SEO or a digital solution? Reach out on WhatsApp.”
- Green primary action: “Chat on WhatsApp”. Link to the single approved `+91` business number using a URL-encoded pre-filled enquiry message.
- Mobile: compact layout and safe-area offset; hide expanded character if it would cover essential content. Keep direct WhatsApp discoverable and test short/narrow screens.
- Motion: lightweight optimized web video or equivalent; lazy-load after essential content and reserve layout footprint. Show static poster on failure or reduced motion. Motion longer than five seconds must pause/stop on request.
- Controls: visible, labelled minimize/dismiss and pause; persist minimized/dismissed choice. Button works without JS or animation. Never auto-open chat or send automatic messages.

### Enquiry and quote form — one shared design

| Field               | Visual behavior                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| Name                | Required, persistent label.                                                                                 |
| Email / phone       | At least one required; both may be supplied.                                                                |
| Country / service   | Required; default India; four services plus “Not sure / free consultation”.                                 |
| Budget range        | Optional; only approved ranges/currency.                                                                    |
| Project description | Required, multiline; useful validation.                                                                     |
| Submit              | Loading, successful accepted submission, or failure with entered data retained and email/WhatsApp fallback. |

Show privacy link and honest next-step expectations. Verify communication details before publishing. Do not use fake urgency or unsupported first-response promises.

## 7. Responsive, accessible, and SEO-ready UI

### Responsive design

- Design/test at desktop 1440, tablet 768, mobile 390, narrow 320 px, and intermediate 1024 px.
- Stack hero and multi-column sections in natural reading order; keep CTA visible without obstruction.
- No horizontal overflow, clipped paragraphs, or illegible miniature text. Avoid fixed-height text boxes; long titles and content wrap naturally.
- Keep consistent header/footer behavior. Show focus, menu close, expanded FAQ state, form validation, and loading feedback.

### Accessible visual design

- Target WCAG 2.2 AA: verify contrast (4.5:1 normal text, 3:1 large text), visible focus, accessible labels, and keyboard-only operation. 44 px touch targets are a design goal.
- Give icons meaningful accessible names when needed; mark decorative images decorative. Do not convey status only by color.
- Form errors use text and focus. Respect reduced motion and allow pause.
- Use descriptive links distinct from body copy. Preserve reading order at every responsive layout.

### SEO-ready handoff

Use Google Search Central SEO Starter Guide as reference for crawlable navigation, helpful people-first content, and sensible URL organization.

- Use real selectable text, one primary H1 per page, meaningful H2/H3 hierarchy, unique page titles, and useful descriptions.
- Link related service/location pages naturally.
- Reserve image dimensions, optimize images, use meaningful alt text, and provide Open Graph design asset.
- Do not place important service copy only inside screenshots.
- FAQs should be concise and answer-oriented. Keep local/global service content useful.
- Avoid duplicate location pages, fabricated proof, keyword stuffing, rank guarantees, or misleading AI-citation claims.

Performance acceptance from the PRD: mobile Lighthouse Performance ≥95, SEO 100, Accessibility ≥95, median of three runs on the specified production pages; Core Web Vitals LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at p75 when field data is available. These are targets, not verified results.

## 8. Final handoff and design acceptance

### Designer deliverables

| Deliverable       | Acceptance                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Master theme      | Coherent light-first navy/royal-blue identity, color/text tokens, approved logo, icon style, typography.          |
| Homepage          | High-fidelity 1440 px desktop and 390 px mobile, all PRD sections and WhatsApp states.                            |
| Inner pages       | All 15 routes or an approved scope exception; desktop/mobile and consistent reusable templates.                   |
| Component library | Nav, buttons, service/project cards, accordion, footer, form states, WhatsApp widget states.                      |
| Asset package     | Licensed images, optimized character media/static poster, icons, font source/licenses, OG artwork.                |
| Prototype and QA  | Navigation/CTA journey, menu, accordion, enquiry state, WhatsApp dismissal; reflow, focus, contrast, readability. |

### Design approval sequence

1. Approve palette, typography, art direction, logo, and character concept.
2. Approve desktop/mobile homepage master; freeze approved sections and tokens.
3. Design service detail, location, portfolio, contact/quote, legal, and 404 screens by reusing the master.
4. Review every route, component state, breakpoint, and claim against the PRD; revise only defects or approved changes.
5. Export design assets and hand off spacing/type tokens, component states, and approved copy.

### No-go criteria

- Generic AI-looking templates, fake customer evidence, overcrowded cards, dull contrast, heavy motion, unreadable mobile UI, or a WhatsApp widget covering critical content.
- Unapproved scope additions, competitor copies, or unverified contact details, prices, credentials, locations, or claims.

**Source status:** Proposed design baseline, not a completed visual prototype or audited implementation. Owner approval is required for theme, font pairing, logo, image/character rights, contact details, and copy.
