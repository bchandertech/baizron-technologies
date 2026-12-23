# Cloudflare Pages setup (pending)

Cloudflare account creation, hosting, domain changes, and credentials are owner-controlled and have not been performed. Do not connect or deploy the project until approved.

## Build configuration

- Build command: `npm run build`
- Build output directory: `out`
- Node.js version: read from `.nvmrc`
- Production environment variable: `DEPLOY_ENV=production`

Set `DEPLOY_ENV=production` in Cloudflare Pages' production build environment. The `check:pending` guard and `next.config.ts` reject production builds while required business values remain pending. Do not change this variable to `preview` to bypass the guard for production.

## Git integration

When hosting is approved and configured:

- Connect the Pages project to this GitHub repository.
- Set `main` as the production branch so Cloudflare Pages deploys production automatically from `main`.
- Disable preview deployments for `dev` in the preview branch controls (or disable preview deployments entirely). Only `dev` and `main` are maintained branches.
- No Cloudflare deployment secrets or variables are needed in GitHub Actions.

The `public/_headers` file keeps `pages.dev` preview hosts `noindex` as a safeguard if a preview deployment is enabled later.

## GitHub branch protection

In repository settings, protect `main` with these basic rules:

- Require pull requests before merging; merge production changes from the same repository's `dev` branch only. The CI workflow enforces the source branch.
- Require the `Validate` status check from the `CI` workflow before merging.
- Block force pushes and branch deletion.

The workflow runs on pushes to `dev` and `main`, and on pull requests targeting `main`. Cloudflare Pages Git integration deploys from `main` after it is configured; it does not depend on a CI deployment job. Branch protection must remain enabled so a main-branch change cannot bypass the required CI check.

Do not commit token values, account credentials, or local `.dev.vars`. Keep `.env.example` and `.dev.vars.example` value-free.

Cloudflare account/project setup, domain/DNS/HTTPS configuration, email delivery credentials, and preview email verification remain pending until explicitly provided and configured by the owner.
