import Link from "next/link";
import { COMMISSION_RATES, REWARD_TIERS } from "@/lib/referral";

const features = [
  {
    title: "Hierarchical referral codes",
    body: "Codes grow by two digits per level (42 → 4207 → 420713), so every referral chain is traceable from the code itself — no spreadsheet archaeology.",
  },
  {
    title: "Automatic commissions",
    body: "Earn 10% on direct referrals, 5% on the second level and 2% on the third, calculated and tracked automatically on every sale.",
  },
  {
    title: "Volume reward tiers",
    body: "Grow your network to unlock Bronze, Silver, Gold and Platinum tiers, each with a one-off bonus on top of your commissions.",
  },
  {
    title: "Affiliate dashboard",
    body: "See your whole 3-level tree, sales and earnings per level in one place — and share your invite link in one click.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-16 text-center sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
          Referral & affiliate platform
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Turn your network into income, three levels deep
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          ReferralHub replaces manual spreadsheet tracking with hierarchical referral
          codes, automatic multi-level commissions and reward tiers — built for
          affiliate programmes that outgrew Excel.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            View the dashboard
          </Link>
          <Link
            href="/simulator"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-emerald-400 hover:text-emerald-700"
          >
            Simulate your earnings
          </Link>
        </div>
        <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4">
          {([1, 2, 3] as const).map((level) => (
            <div key={level} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <dt className="text-sm text-slate-500">Level {level}</dt>
              <dd className="text-2xl font-bold text-emerald-700">
                {COMMISSION_RATES[level] * 100}%
              </dd>
              <dd className="text-xs text-slate-500">commission</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Features" className="grid gap-4 pb-16 sm:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
            <p className="mt-2 text-slate-600">{feature.body}</p>
          </article>
        ))}
      </section>

      <section aria-label="Reward tiers" className="pb-20">
        <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900">
          Reward tiers
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {REWARD_TIERS.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
            >
              <p className="font-semibold text-slate-900">{tier.name}</p>
              <p className="mt-1 text-sm text-slate-500">{tier.minReferrals}+ referrals</p>
              <p className="mt-2 text-xl font-bold text-emerald-700">
                {tier.bonus > 0 ? `€${tier.bonus} bonus` : "—"}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
