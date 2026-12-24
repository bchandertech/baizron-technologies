# Baizron Technology — UI Design Specification

**Version:** 1.1 · **Date:** 24 December 2026 · **Status:** Owner-approved — premium 3D visual direction

This is a Markdown conversion of `Baizron_Technology_UI_Design_Specification.docx`. The source refers to a “latest supplied screen.webp”; that image is not included in the supplied `docs` folder, so this conversion does not reconstruct or infer its contents.

The owner approved the premium 3D visual direction on 24 December 2026 and later authorized Hero implementation after Sprint 2. These approvals do not resolve the open PRD claim conflict or approve pending brand assets, embedded artwork claims/marks, or copy.

Create an original, premium corporate website that converts visitors into genuine enquiries for web development, software development, SEO, and maintenance. The owner-approved direction for future visual work is immersive and dimensional, with cinematic original 3D artwork, layered compositions, realistic lighting, and floating device mockups. It must remain distinctively Baizron, readable, accessible, fast, and grounded in verified business facts. Approval of this direction does not authorize implementation or change the sprint order.

## 1. Creative direction

- Primary direction: premium, immersive digital-agency experience using original 3D visuals and floating device mockups in selected high-impact compositions. Keep the existing approved navy/royal-blue identity, typography, and shared design tokens; this proposal does not approve new palette or font changes.
- Pair cinematic navy/royal-blue artwork, including restrained gradients in artwork, with clear editorial typography, purposeful negative space, and simple semantic UI. Depth belongs primarily in hero and selected content artwork; navigation, forms, and reading surfaces must remain calm, legible, and easy to use rather than becoming a generic 3D/SaaS template.
- Use smooth entrance transitions, subtle parallax, and restrained micro-interactions only where they improve hierarchy. Do not hijack scrolling, require motion to understand content, or use continuous heavy animation.
- Custom visual assets will be supplied separately as original AI-generated artwork. Before use, verify the generator's terms and commercial-use permissions, check outputs for recognizable third-party marks or copied compositions, and record creator/provider, source brief, rights, license/terms, modifications, file path, and usage in `docs/ASSET-LICENSING.md`. AI generation alone is not proof of usage rights.
- This website-art direction does not resolve or modify the separate WhatsApp character artwork/format decision in `docs/CONFLICTS.md`; that asset remains pending its own approval.
- Prefer pre-rendered, optimized WebP/AVIF artwork with reserved dimensions and an accessible static presentation. CSS perspective and animation are preferred when sufficient. WebGL/Three.js is not a default dependency; consider it only when the approved visual requirement cannot be met appropriately otherwise and performance, accessibility, mobile, and static-export constraints are verified.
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

References are inspiration, not a verified ranking or a performance audit. Digital Silk is a quality reference only: do not reproduce its UI, exact visual compositions, source code, copy, or assets. Decisions below are original Baizron design direction, not extracted competitor tokens. Source scope recorded in the document: `Baizron_Technology_PRD_V1(3).pdf` and the latest supplied `screen.webp`.

## 2. Brand colors and typography

Use the existing owner-approved light-first theme. These values document the shared tokens in `src/app/globals.css`; the approved 3D direction does not introduce new brand colors.

| Token/value | Name            | Use                                            |
| ----------- | --------------- | ---------------------------------------------- |
| `#101A2D`   | Midnight Navy   | Brand headings and high-impact dark surfaces   |
| `#315CF5`   | Royal Blue      | Primary CTA and active controls                |
| `#2347CE`   | Blue hover      | Primary-button hover and pressed state         |
| `#A8C0FF`   | Pale Sky        | Supporting artwork accent                      |
| `#E7EDFF`   | Pale Blue       | Hover surfaces and soft section separation     |
| `#D6E0FF`   | Pale Blue Press | Pressed surface                                |
| `#F5F4F0`   | Warm Porcelain  | Main page background                           |
| `#FFFEFA`   | Soft Surface    | Header, cards, and controls                    |
| `#111827`   | Ink             | Main text and high emphasis                    |
| `#596273`   | Muted Slate     | Secondary text                                 |
| `#E4E6EB`   | Border          | Dividers and noncritical outlines              |
| `#25D366`   | WhatsApp Green  | WhatsApp only; use dark foreground per the PRD |

### Typography

| Element          | Typeface and weight | Existing shared scale                        |
| ---------------- | ------------------- | -------------------------------------------- |
| Display heading  | Geist Sans 700      | `--text-heading-display`, 46–72 px           |
| Title            | Geist Sans 600–700  | `--text-heading-title`, 32–48 px             |
| Subtitle         | Geist Sans 600      | `--text-heading-subtitle`, 20–24 px          |
| Compact heading  | Geist Sans 600      | `--text-heading-compact`, 17–20 px           |
| Body             | Inter 400           | 16 px, line-height 1.7                       |
| Small / caption  | Inter 400           | 14 px / 12 px                                |
| Buttons / labels | Inter 600           | Existing button sizing; minimum 44 px target |

Geist Sans and Inter are the existing owner-approved pairing, self-hosted as variable WOFF2 fonts with their SIL Open Font License texts. Use the shared tokens and system fallbacks; do not add another font family. The official logo asset remains pending, so use the existing text wordmark until an approved asset is supplied.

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

| Component            | Design and interaction                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Header / nav         | Compact approved logo/wordmark left; Services, Portfolio, About, Contact; blue Request a Quote at right. Use a visible navy-to-royal-blue gradient header band by default and keep it pinned to the viewport top while scrolling. Active route state and visible focus. Mobile menu has labelled close and Escape behavior. Keep the navigation light and responsive; do not invent a logo mark. |
| Buttons              | Solid-blue primary, outline/text secondary; WhatsApp green only. Hover, pressed, focus, disabled/loading states; no gratuitous gradients on controls.                                                                                                                                                                                                                                            |
| Service rows / cards | Four cohesive services. Editorial rows or simple cards with clear title, benefit, and visible detail link. Consistent icons; avoid excessive borders.                                                                                                                                                                                                                                            |
| Project card         | Real device preview, project type, short context, honest “Demo project” label; no fabricated client results.                                                                                                                                                                                                                                                                                     |
| FAQ accordion        | Clear question and expand control; accessible expanded/collapsed state.                                                                                                                                                                                                                                                                                                                          |
| Form controls        | Persistent label, helper text where needed, input border, error, focus, submitting, success, and failure states.                                                                                                                                                                                                                                                                                 |
| Footer               | Deep navy, separate columns for navigation, contact, locations, and legal links; no clutter.                                                                                                                                                                                                                                                                                                     |

Use original, brand-specific 3D artwork supplied by the owner or commercially licensed assets with recorded rights. Device mockups must not imply real clients, results, products, or partner relationships. Use a cohesive line-icon set. Realistic lighting, shadows, and depth may shape the approved artwork; keep UI surface shadows restrained and layouts spacious. Do not use fake staff/customer imagery, decorative badges, repeated empty cards, or stock imagery presented as Baizron work.

### Existing Header review against the approved 3D direction — 24 December 2026

The current Header uses the approved navy/cobalt theme, a text-only Baizron wordmark, primary navigation, a Services disclosure, and a prominent quote CTA. Per owner direction, it displays a navy-to-royal-blue gradient bar by default and stays pinned during scrolling. Its dropdown and mobile menu use lightweight CSS transitions and accessible keyboard/focus behavior. It contains no 3D artwork, parallax, or WebGL.

**Review:** The Header meets the navigation, brand-color, responsive, and accessibility requirements. It does not itself express the cinematic 3D art direction, by design. Keep 3D depth in the future Hero and selected content artwork while keeping global navigation lightweight. The official logo asset is still pending, so the existing text wordmark must not be replaced with an invented mark.

**Approval gate:** No Header redesign or 3D asset is authorized by this review. If the owner expects visible 3D treatment in the Header itself, approve a distinct Header composition and provide/approve its original asset before implementation. This review does not start Sprint 3.

## 4. Homepage composition

Design the master at desktop 1440 px and mobile 390 px. Preserve the exact PRD section order. The referenced Stitch screenshot is unavailable and must not be treated as a visual requirement or reconstructed by inference.

| Section                 | Layout and required content                                                                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Header                  | Compact navigation and clear blue quote CTA using the approved theme; logo and WhatsApp character are separate. Keep the header accessible and lightweight.                                                                                                                                                              |
| Hero                    | Two columns: Delhi NCR + remote-worldwide coverage and the enquiry form; omit the Draft preview eyebrow and separate left-side CTA buttons per owner direction. Use original, layered 3D artwork with realistic navy/royal-blue lighting. Stack in reading order on mobile and retain an accessible static presentation. |
| Core services           | Four aligned entries: Website Development & Landing Pages; Custom Web Applications & E-Commerce; SEO (local, international, AEO/GEO); Website Redesign & Maintenance.                                                                                                                                                    |
| Why Baizron             | Verifiable benefits: clear scope, direct founder-led communication, transparent technical quality. No unearned-results claims.                                                                                                                                                                                           |
| Delivery process        | Deep navy; four stages: discovery/planning, architecture/design, development/testing, launch/support. Clear reading order.                                                                                                                                                                                               |
| Featured demo projects  | Alternating text and realistic device previews from the latest reference. Actual demos only, labelled “Demo project”. If none are ready, owner approves omission/empty state.                                                                                                                                            |
| Technology expertise    | Verified stack only; compact icon/text row, not fake partner marks.                                                                                                                                                                                                                                                      |
| Industries served       | Short readable target-sector list; no implication of previous client work and no P0 industry pages.                                                                                                                                                                                                                      |
| Local + global coverage | Deep navy with subtle map-like illustration. No Mumbai/US office claims. Delhi NCR and remote coverage; link location pages.                                                                                                                                                                                             |
| FAQs                    | Open one question by default if appropriate; address cost, timing, maintenance, SEO, and international delivery without false guarantees.                                                                                                                                                                                |
| Final CTA and footer    | Quote CTA and confirmed contact routes; footer includes location/legal links.                                                                                                                                                                                                                                            |

### Hero Banner — Sprint 3 approved direction; implementation authorized after Sprint 2

- Use only owner-provided images located in `public/images/hero/`. If that directory has no approved assets, stop and request them; do not substitute root-folder images, generated replacements, or downloaded imagery.
- Build a premium edge-to-edge continuous 3D artwork wall using the four existing WebP images. Arrange repeated image sequences in multiple tilted vertical columns; use perspective, rotateX/rotateY/rotateZ, layered shadows, and GPU-friendly infinite keyframe movement. Tilt the wall about 17 degrees clockwise and move every column bottom-to-top so the perspective projects the movement diagonally upward to the right. Do not use a traditional image slider, arrows, pagination dots, or noticeable jumps.
- Place a full-width navy-to-royal-blue gradient between the artwork and all foreground content, with approximately 80–85% opacity on the left and 50–60% on the right. Keep the form above and unaffected by this overlay.
- Keep foreground headings and form stationary and semantic. Use pure-white supporting copy at 18–20 px, weight 500–600, and 1.6 line-height with a 580–640 px desktop maximum width, a narrower responsive mobile width, and a subtle dark text shadow. Slightly deepen the shared smooth gradient behind the copy for consistent contrast; do not add a separate text panel or overlay edge. Omit the separate left-side Hero CTA buttons and the preview-artwork note per owner direction. Preserve each newspaper image's brightness, proportions, and readable layout; avoid crops or dark overlays that obscure it. Artwork extends behind both the copy and form without displacing SEO-critical text.
- Keep the Hero's full-width gradient overlay and use the matching navy-to-royal-blue gradient on the pinned Header by default. Preserve white navigation text, the existing text wordmark, dropdown visibility, and navigation behavior.
- Provide a discreet, non-circular labelled motion control below the Header with a minimum 44 px hit target; pause automatically outside the viewport. Respect `prefers-reduced-motion` with a static presentation and no 3D motion.
- Keep the desktop Hero approximately 600–650 px tall with 24–32 px vertical padding, allowing the content to expand when necessary. Align the columns while keeping the left copy 24 px higher than the enquiry form; retain the stacked mobile layout. Use a compact 360–400 px enquiry form on the right desktop column and below the headline on mobile. Style it with an ivory `#FFFEFA` surface, the approved 5 px champagne `#E8D5A3` outer border, compact spacing, accessible touch targets, and a gold `#D9BC72` submit button with navy text. Inputs use an ivory fill, an 8 px radius, subtle champagne hover/focus treatment, meaningful placeholders, and clear validation/error states. Include only Name, Company Name, Email Address, Phone Number, privacy disclosure, accessible validation, and an honest frontend-only state until the scheduled backend sprint.
- Use responsive desktop/mobile layouts. Convert to WebP/AVIF only where file size justifies it and visual/text quality remains clear; retain original source files and record both source and optimized output in the asset register.
- Keep the implementation CSS-first and static-export compatible. Do not add Three.js/WebGL unless an approved requirement justifies it and performance testing supports it.

Owner-provided draft Hero copy (local preview only until `heroContentApproval` is confirmed): “Transform Your Business with Expert Web Development & AI-Driven SEO.” Supporting copy: “We build high-performance websites, scalable web applications and intelligent SEO strategies to help businesses boost their digital visibility and grow worldwide.”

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

### 3D, motion, and performance

- Keep all essential copy, navigation, and CTAs as selectable semantic HTML; artwork is supplementary and must not contain the only copy or contact information.
- Prefer pre-rendered WebP/AVIF assets with explicit dimensions. Use CSS for restrained perspective/entrance effects where suitable; provide a static fallback and avoid layout shift.
- Respect `prefers-reduced-motion`: disable parallax and nonessential movement and show a static presentation. Preserve keyboard access, reading order, and usable content when animation or JavaScript is unavailable.
- Use WebGL/Three.js only after design approval and only when a static/CSS composition cannot satisfy the approved requirement. Verify bundle/startup cost, CPU/GPU use, mobile behavior, accessibility, static-export compatibility, and the PRD performance targets before adoption.
- Validate the finished pages against the PRD's Lighthouse and Core Web Vitals targets; visual effects do not waive those targets.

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

| Deliverable       | Acceptance                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Master theme      | Coherent light-first navy/royal-blue identity, color/text tokens, approved logo, icon style, typography.                                                      |
| Homepage          | High-fidelity 1440 px desktop and 390 px mobile, all PRD sections and WhatsApp states.                                                                        |
| Inner pages       | All 15 routes or an approved scope exception; desktop/mobile and consistent reusable templates.                                                               |
| Component library | Nav, buttons, service/project cards, accordion, footer, form states, WhatsApp widget states.                                                                  |
| Asset package     | Original AI-generated or commercially licensed artwork with documented rights, optimized media/static fallbacks, icons, font source/licenses, and OG artwork. |
| Prototype and QA  | Navigation/CTA journey, menu, accordion, enquiry state, WhatsApp dismissal; reflow, focus, contrast, readability.                                             |

### Design approval sequence

1. Keep the existing approved palette and typography. The owner approved this 3D art direction on 24 December 2026; logo and character concept/rights remain separate pending decisions.
2. Approve desktop/mobile homepage master; freeze approved sections and tokens.
3. Design service detail, location, portfolio, contact/quote, legal, and 404 screens by reusing the master.
4. Review every route, component state, breakpoint, and claim against the PRD; revise only defects or approved changes.
5. Export design assets and hand off spacing/type tokens, component states, and approved copy.

### No-go criteria

- Generic AI-looking templates or artwork, fake customer evidence, overcrowded cards, dull contrast, heavy motion, unreadable mobile UI, or a WhatsApp widget covering critical content.
- Unapproved scope additions, competitor copies, or unverified contact details, prices, credentials, locations, or claims.

**Source status:** Approved visual direction, not a completed visual prototype or audited implementation. The owner authorized Hero implementation after Sprint 2; final Header/Hero visual approval, asset rights, embedded claims/marks, logo, contact details, and copy remain subject to their separate reviews.
