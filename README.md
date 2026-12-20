# ReferralHub

[![CI](https://github.com/ChrisSerello/referralhub/actions/workflows/ci.yml/badge.svg)](https://github.com/ChrisSerello/referralhub/actions/workflows/ci.yml)

A 3-tier referral & affiliate platform demo built with **Next.js, TypeScript,
Tailwind CSS and Supabase**. It is a public, sanitised rebuild of the kind of
system I previously built in production for 100+ affiliate users — all data
here is fictional.

## The problem

Affiliate programmes often start in spreadsheets: referrals, commissions and
reward tiers tracked by hand, with no reliable way to trace who referred whom
across multiple levels. ReferralHub replaces that with:

- **Hierarchical referral codes** — codes grow by two digits per level
  (`42` → `4207` → `420713`), so the full referral chain is traceable from the
  code itself
- **Automatic multi-level commissions** — 10% / 5% / 2% across three levels
- **Volume reward tiers** — Bronze → Platinum bonuses as the network grows
- **Affiliate dashboard** with a recursive 3-level referral tree
- **Commission simulator** and an **admin payout view**

## Features

| Route | What it shows |
| --- | --- |
| `/` | Landing page: value proposition, commission rates, reward tiers |
| `/dashboard` | Affiliate stats per level, referral code + copyable invite link, tier progress bar, recursive referral tree |
| `/simulator` | Interactive commission simulator (client component) with per-level breakdown |
| `/admin` | Affiliates table with commission due and payout status |

## Stack

- **Next.js (App Router)** + **React** + **TypeScript**
- **Tailwind CSS** for styling
- **Supabase** (PostgreSQL + Auth) — schema with row-level security in
  [`supabase/migrations/`](supabase/migrations/)
- **Vitest** for unit tests, **ESLint** for linting
- **GitHub Actions** CI: install → lint → test → build

## Architecture

```
src/
  app/                  Routes (landing, dashboard, simulator, admin)
  components/           Nav, ReferralTree (recursive), CommissionSimulator, CopyInvite
  lib/
    referral.ts         Pure business logic: codes, commissions, tiers
    referral.test.ts    Vitest suite for the business logic
    demo-data.ts        Fictional dataset used when Supabase is not configured
    supabase.ts         Supabase client from env vars (null when absent)
supabase/migrations/    SQL schema: profiles, referrals, commissions + RLS
```

Key design choice: **all business rules live in one pure, framework-free
module** (`src/lib/referral.ts`). The UI, the simulator and the tests all call
the same functions, so commission maths can never drift between screens.

The app **runs with zero credentials**: without Supabase env vars it serves
local demo data. Add real keys and the same code paths talk to Supabase,
where RLS policies ensure affiliates only ever see their own referrals and
commissions.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Optional — connect Supabase:

```bash
cp .env.example .env.local   # fill in your project URL and anon key
# then apply supabase/migrations/*.sql to your Supabase project
```

## Tests & quality

```bash
npm test           # Vitest unit tests for the referral logic
npm run lint       # ESLint (Next.js + TypeScript rules)
npm run build      # production build
```

The test suite covers hierarchical code generation/validation, parent and
descendant lookups, commission rounding, earnings simulation, reward-tier
boundaries and invalid-input handling. CI runs lint, tests and build on every
push and pull request.

## Technical decisions

- **Codes encode the chain.** A 2→4→6 digit scheme makes ancestry a string
  prefix check instead of a recursive query, and keeps codes short enough to
  share verbally.
- **Money is rounded to cents at every step** to avoid floating-point drift in
  commission totals.
- **Demo-first data layer.** Reviewers can clone and run the project without
  accounts or secrets; Supabase is an opt-in upgrade, not a requirement.
- **RLS over API checks.** Authorisation lives in the database policies, so
  the anon key is safe to expose in the browser.

## Roadmap

- [ ] Supabase Auth sign-up flow with referral-code capture (`/join/[code]`)
- [ ] Server-side commission creation on recorded sales
- [ ] Playwright end-to-end tests for dashboard and simulator
- [ ] CSV/Excel ranking export for the operations team
- [ ] Audit log for payout status changes

## License

MIT — see [LICENSE](LICENSE).

---

Built by [Christian Serello](https://github.com/ChrisSerello), Junior Full-Stack
Developer based in Dublin.
