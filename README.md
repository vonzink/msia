# MSIA Next.js Website Rebuild

This repository contains the verified Next.js rebuild of the Mountain State
Insurance Agency (MSIA) marketing site and its clearly labeled client-service
demo. The experience follows the approved **Local Protection Desk** direction:
an accessible public website paired with deterministic, fictional service
workflows.

This handoff is a **local-only demonstration**. It does not authenticate users,
store or transmit visitor data, connect to agency or carrier systems, accept
payments, upload files, file claims, or change insurance coverage. No production
adapter is implemented. Deployment, DNS changes, WordPress changes, credentials,
and production configuration are not part of this handoff.

## Requirements

- Node.js 20.9.0 or newer (the minimum required by the locked Next.js 16.3.0)
- npm (the committed `package-lock.json` is authoritative)
- Google Chrome or Chromium installed and discoverable for local Lighthouse runs

The local demo requires no environment variables. `.env.example` documents that
boundary and contains no values.

## Install and run locally

Install the exact locked dependencies:

```bash
npm ci
npx playwright install chromium
```

The Playwright command installs its managed Chromium browser for the end-to-end
suite. Lighthouse runs separately and requires a local Google Chrome or Chromium
installation.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with
`Control-C`.

To inspect the optimized build locally:

```bash
npm run build
npm run start
```

## Quality and verification commands

Run the formatter when intentionally updating files:

```bash
npm run format
```

Run each required quality gate:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run test:lighthouse
git diff --check
```

The end-to-end suite starts its own development server on port `3407` and runs
all browser journeys at 360x800, 768x1024, 1280x800, and 1440x900. Lighthouse
starts the previously built production application on port `3417` and writes
ignored local reports under `tests/lighthouse/`.

## Demo scenarios and query commands

Start `npm run dev`, then use these exact commands on macOS to open the normal
demo and each supported deterministic list-state query:

```bash
open 'http://localhost:3000/demo'
open 'http://localhost:3000/demo/policies?scenario=success'
open 'http://localhost:3000/demo/policies?scenario=empty'
open 'http://localhost:3000/demo/policies?scenario=unavailable'
open 'http://localhost:3000/demo/policies?scenario=error'
```

The same `?scenario=success`, `?scenario=empty`,
`?scenario=unavailable`, and `?scenario=error` queries can be appended to these
demo routes while the development server is running:

```text
/demo/policies
/demo/documents
/demo/claims
/demo/payments
/demo/service-requests
/demo/messages
/demo/appointments
/demo/renewals
```

Scenario overrides are intentionally disabled in production mode. Interactive
forms expose validation, local-only success, and safe simulated-error behavior
through their controls and the automated browser suite.

## Handoff documentation

- `docs/verification/MSIA-REBUILD-VERIFICATION.md` records the tested routes,
  viewports, browser coverage, accessibility review, Lighthouse results, and
  intentionally absent production integrations.
- `docs/CONTENT-APPROVALS.md` is the business and legal approval register. Values
  observed on the former site are evidence to review, not approved facts.
- `docs/INTEGRATION-HANDOFF.md` maps every current provider contract to the
  systems, data, security, and operational decisions required for a future real
  adapter.
- `docs/RELEASE-CHECKLIST.md` is the mandatory pre-deployment gate.

## Production boundary

The canonical production origin is `https://msins.us`. A future
`zvzsolutions.com/msia` location may be used only as a non-canonical preview; it
must not replace the production canonical URL in page metadata, sitemap data,
structured data, redirects, or launch configuration.

Do not deploy this handoff. Production work may begin only after every blocking
item in the content approval register, integration handoff, and release checklist
has an accountable approver and written approval.
