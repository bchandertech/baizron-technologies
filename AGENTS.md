<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Baizron Technology project instructions

### Source of truth and scope

- Follow the approved sprint sequence in `docs/SPRINT-TRACKER.md`. Work on one task or feature at a time, only within the current approved sprint.
- Stop when the requested task is complete and wait for the owner's approval before starting another task or sprint.
- Use `docs/PRD.md` as the product authority, `docs/SPEC.md` for the implementation and sprint specification, and `docs/UI-DESIGN-SPECIFICATION.md` for approved design direction. The PRD takes precedence if requirements conflict. Record unresolved conflicts and ask before making a consequential product decision.
- Treat `[Pending]` and proposed choices as unconfirmed. Never publish them as facts or silently promote a proposed value to approved.
- Do not invent clients, testimonials, credentials, addresses, prices, metrics, results, guarantees, service capabilities, or business contact details. Label demos clearly and make no client or results claims for demo projects.
- Do not implement homepage, navigation, footer, design-system, or other UI work before its sprint is approved.
- Owner-approved deferral: external business setup, domain, hosting, email, analytics, and credentials do not block local development, local previews, or tests. Keep those items pending, do not claim external acceptance, and preserve production safeguards.

### Engineering standards

- Use the existing Next.js App Router, React, and strict TypeScript setup. Before changing Next.js code or configuration, read the relevant guide shipped in `node_modules/next/dist/docs/` for the installed Next.js version.
- Follow the documented folder boundaries. Keep route composition in `src/app`, reusable components in `src/components`, typed content in `src/content`, shared configuration in `src/config`, and reusable logic in `src/lib`, `src/utils`, and `src/hooks`. Keep Cloudflare functions separate from browser code.
- Prefer small, typed, reusable modules and server-rendered components. Do not add dependencies or abstractions without a demonstrated need.
- Every feature must include meaningful unit, integration, and/or end-to-end tests appropriate to its behavior. Add visual verification for UI changes and accessibility checks for user-facing flows.
- Preserve WCAG 2.2 AA intent, keyboard access, visible focus, reduced-motion preferences, responsive layouts, semantic HTML, and descriptive metadata. Automated accessibility scores do not replace manual checks.
- Treat user input as untrusted. Keep secrets server-side, never log personal enquiry data or credentials, and preserve validation, privacy, and security safeguards even when external services are deferred.
- Prefer static-compatible, performant implementations unless an approved requirement changes the hosting model. Do not add server-only features to static routes without first checking the export constraints in the installed Next.js documentation.

### Verification and reporting

- Run the narrowest relevant lint, typecheck, test, build, and visual checks for each change; run the full applicable suite before completing a sprint.
- Report exact commands and results. Do not claim a check, acceptance criterion, deployment, manual review, or external integration passed unless it was actually verified.
- Keep `docs/SPRINT-TRACKER.md` accurate. Mark work complete only after its acceptance evidence is verified; leave owner actions and external setup pending.

### Branching and CI/CD

- `dev` is the development branch. Push development work to `dev`; do not develop directly on `main`.
- `main` is production. Production changes must arrive through a pull request from `dev` to `main`; never bypass CI or the production pending-value guard.
- `.github/workflows/ci.yml` is the required CI workflow. Pull requests into `main` must come from `dev`; CI validates formatting, lint, strict TypeScript, unit/integration coverage, Playwright/axe, dependency audit, secrets, and the static build.
- Require the CI status checks and pull requests in GitHub branch protection for `main`; the workflow cannot prevent an administrator from changing repository rules.
- CI builds PRs and `dev` as preview. A build for `main` uses `DEPLOY_ENV=production`, and must fail while required values remain pending.
- After Cloudflare Pages is configured, a successful `dev` push publishes a noindex preview and a successful, verified merge from `dev` to `main` deploys production. Enable the repository deployment variable only after the Pages project and least-privilege token are configured; see `docs/runbooks/cloudflare-pages.md`.
- Never put secrets in workflow YAML, logs, examples, artifacts, or client bundles. Use GitHub secrets for the Cloudflare API token and repository variables for non-secret identifiers.
- Lighthouse CI is a Sprint 9 hardening gate, not a Sprint 1 workflow dependency.
