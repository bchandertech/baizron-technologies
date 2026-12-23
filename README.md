# Baizron Technology

Static Next.js App Router foundation for Cloudflare Pages. The homepage, design
system, navigation UI, and other product screens are intentionally not built in
this sprint.

## Local development

```bash
npm ci
npm run dev
```

Local development needs no Cloudflare or email credentials. If you use local
environment files, copy `.env.example` to `.env.local` and
`.dev.vars.example` to `.dev.vars`; leave owner-controlled values unset until
they are approved. These local files are ignored by Git.

## Checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
```

`npm run build` defaults to preview behavior locally. Production builds must
set `DEPLOY_ENV=production` and remain blocked until all required site values
are confirmed; do not change the production guard to work around pending owner
inputs.

## Project layout

- `src/app`: App Router routes and root layout.
- `src/components`, `src/content`, `src/config`, `src/lib`, `src/types`,
  `src/utils`, `src/hooks`: reusable UI, content, shared configuration, and
  application logic.
- `functions`: Cloudflare Pages Functions, separate from browser code.
- `public`: static assets and Cloudflare headers.
- `scripts`: build and validation helpers.
- `tests`: unit, integration, and end-to-end coverage.
- `docs`: product/build specifications and operational runbooks.

Shared site identity, navigation data, and pending business values live in
`src/config/site.ts`.

## Cloudflare Pages

Hosting and account setup are owner-controlled and remain pending. Once
approved, configure the Pages build command as `npm run build`, the output
directory as `out`, and the Node version from `.nvmrc`. Deploy production from
`main`; keep `dev` as the development branch and do not enable its preview
deployments until approved. See
[`docs/runbooks/cloudflare-pages.md`](./docs/runbooks/cloudflare-pages.md).
