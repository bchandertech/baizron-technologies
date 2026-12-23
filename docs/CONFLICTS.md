# Source-document conflicts and open decisions

The documents mostly align on product scope and sequence. The following items need explicit resolution before the affected work is approved:

## Conflicts or ambiguities

1. **Growth claim in proposed hero copy.** The UI design draft says “Websites & software engineered for real business growth.” The PRD prohibits promising revenue, traffic, or rankings and requires verifiable claims. Treat the line as unapproved draft copy and review it for an implied outcome before publication; use only owner-approved, substantiated wording.
2. **WhatsApp animation implementation.** The Build Specification proposes CSS-animated SVG or short Lottie (100 KB compressed). The UI Design Specification calls for optimized web video or equivalent and describes natural human movement. These are alternative implementation directions, not a settled choice. Confirm licensed artwork, delivery format, and performance budget before Sprint 7; accessibility, reduced-motion, no-JavaScript, and no-layout-shift requirements remain mandatory.
3. **Delivery-process stages.** The Build Specification proposes five stages (Discuss → Scope in writing → Design → Build and review → Launch and support); the UI Design Specification describes four (discovery/planning, architecture/design, development/testing, launch/support). The PRD does not specify a stage count. Use the five-stage Build Specification sequence unless the owner approves another presentation.
4. **Demo count/empty state.** The PRD leaves the demo count pending, the Build Specification proposes three, and the UI Design Specification allows omission/empty state only with owner approval. Do not assume three demos or omit the section without an owner decision.
5. **WhatsApp green contrast.** The PRD requires dark text on a bright WhatsApp-green button because white-on-green fails contrast. The UI Design Specification says dark text/icon “if needed.” Apply the stricter PRD requirement and verify contrast; do not treat the softer wording as approval for low contrast.

## Unavailable source asset

The UI Design Specification refers to the “latest supplied screen.webp” and “latest Stitch screenshot.” No matching homepage/screen image exists in the supplied `docs` folder or elsewhere in the repository search. Its visual content could not be reviewed or converted; obtain the referenced asset before using it as a design requirement.

The UI document cites `Baizron_Technology_PRD_V1(3).pdf`, while the supplied PRD is `Baizron_Technology_PRD_V1.pdf`. The conversion used the supplied PRD; confirm whether the UI document was authored against the same PRD revision.

## Implementation gaps (not source-document disagreements)

- The installed Next.js configuration does not enable the Build Specification's required static export (`output: "export"`), `trailingSlash: false`, or `images.unoptimized: true`.
- The current project has no test, integration/E2E, CI, pending-value, Cloudflare header, or deployment configuration yet.
- These are unimplemented Sprint 1 requirements, not document conflicts. They were not changed in this documentation-and-review task.

## Agreed authority and sequence

The Build Specification says PRD → Build Specification → sprint prompt. The UI Design Specification is a proposed visual baseline and cannot override the PRD's product/truth constraints. When a conflict remains, stop before implementation and obtain owner approval.
