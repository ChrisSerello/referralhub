import type { Metadata } from "next";
import CopyInvite from "@/components/CopyInvite";
import ReferralTree from "@/components/ReferralTree";
import { currentAffiliate, referralTree, summariseTree } from "@/lib/demo-data";
import {
  COMMISSION_RATES,
  calculateCommission,
  getTierProgress,
  roundMoney,
} from "@/lib/referral";

export const metadata: Metadata = { title: "Dashboard — ReferralHub" };

function formatEuro(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default function DashboardPage() {
  const byLevel = summariseTree(referralTree);
  const totalReferrals = byLevel.reduce((sum, row) => sum + row.count, 0);
  const totalCommission = roundMoney(
    byLevel.reduce((sum, row) => sum + calculateCommission(row.sales, row.level), 0),
  );
  const progress = getTierProgress(totalReferrals);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Welcome back, {currentAffiliate.name}
      </h1>
      <p className="mt-1 text-slate-600">
        Your referral network at a glance. Demo data — connect Supabase to go live.
      </p>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <CopyInvite inviteUrl={currentAffiliate.inviteUrl} code={currentAffiliate.code} />
      </section>

      <section aria-label="Stats" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
          <p className="text-sm text-slate-300">Commission this month</p>
          <p className="mt-1 text-3xl font-bold">{formatEuro(totalCommission)}</p>
          <p className="mt-1 text-xs text-slate-400">{totalReferrals} referrals in your network</p>
        </div>
        {byLevel.map((row) => (
          <div key={row.level} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Level {row.level} · {COMMISSION_RATES[row.level] * 100}%
            </p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{row.count}</p>
            <p className="mt-1 text-xs text-slate-500">
              {formatEuro(row.sales)} sales →{" "}
              <span className="font-semibold text-emerald-700">
                {formatEuro(calculateCommission(row.sales, row.level))}
              </span>
            </p>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900">
            {progress.current.name} tier
          </h2>
          <p className="text-sm text-slate-500">
            {progress.next
              ? `${progress.referralsToNext} more referrals to ${progress.next.name} (€${progress.next.bonus} bonus)`
              : "Top tier reached"}
          </p>
        </div>
        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progress.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progress to next reward tier"
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Your referral tree</h2>
        <p className="mt-1 text-sm text-slate-600">
          Codes grow by two digits per level, so every chain is traceable at a glance.
        </p>
        <div className="mt-4">
          <ReferralTree root={referralTree} />
        </div>
      </section>
    </div>
  );
}
