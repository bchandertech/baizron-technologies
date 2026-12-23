# Baizron Technology project instructions

## Authority and workflow

- Follow `docs/SPRINT-TRACKER.md` in order. Work on one approved task or feature at a time, within the current sprint only.
- Stop after the requested task is complete and wait for the owner's approval before beginning another task or sprint.
- Product requirements in `docs/PRD.md` take precedence over `docs/SPEC.md`; use `docs/UI-DESIGN-SPECIFICATION.md` only as design direction, not as approval to build unapproved UI.
- Treat proposed and `[Pending]` values as unconfirmed. Record unresolved document conflicts and ask before making consequential product decisions.
- Do not implement the homepage, header, footer, design system, or other UI before its sprint is approved.

## Product integrity

- Never invent clients, testimonials, credentials, addresses, prices, metrics, outcomes, guarantees, service capabilities, or business contact details.
- Clearly label demo projects; never give a demo a client name or claimed result.
- Do not publish internal business information or pending owner inputs.
- External account setup, hosting, domain, email, analytics, and credentials remain pending until explicitly approved. Deferral must not weaken production safeguards.

## Engineering requirements

- Use the existing Next.js App Router, React, and strict TypeScript conventions. Read the installed-version guidance under `node_modules/next/dist/docs/` before making Next.js changes.
- Keep routes, reusable UI, content, configuration, shared logic, Cloudflare functions, and tests in their documented folders. Keep server-only code and secrets out of client bundles.
- Every feature needs meaningful tests and applicable visual verification. Preserve accessibility, responsive behavior, security, SEO, and performance requirements.
- Prefer small, typed, reusable changes and avoid unnecessary dependencies. Validate all user input and do not log personal enquiry data or secrets.

## Verification

- Run the relevant lint, typecheck, tests, build, and (for UI work) visual/accessibility checks.
- Report what was actually run and its result. Never mark an incomplete or unverified requirement as complete.
- Update the sprint tracker only when acceptance evidence exists; keep external and owner-dependent work pending.
