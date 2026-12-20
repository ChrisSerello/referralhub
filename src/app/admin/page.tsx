import type { Metadata } from "next";
import { adminAffiliates, type PaymentStatus } from "@/lib/demo-data";
import { roundMoney } from "@/lib/referral";

export const metadata: Metadata = { title: "Admin — ReferralHub" };

const STATUS_STYLES: Record<PaymentStatus, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-sky-100 text-sky-800",
};

function formatEuro(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default function AdminPage() {
  const totalDue = roundMoney(
    adminAffiliates
      .filter((affiliate) => affiliate.status !== "paid")
      .reduce((sum, affiliate) => sum + affiliate.commissionDue, 0),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Admin</h1>
      <p className="mt-1 text-slate-600">
        Affiliates and payout status. Demo data — in production this reads from
        Supabase with row-level security.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Affiliates</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{adminAffiliates.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Outstanding payouts</p>
          <p className="mt-1 text-3xl font-bold text-amber-600">{formatEuro(totalDue)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pending / processing</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {adminAffiliates.filter((a) => a.status !== "paid").length}
          </p>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Affiliate</th>
              <th scope="col" className="px-4 py-3 font-medium">Code</th>
              <th scope="col" className="px-4 py-3 font-medium">Referrals</th>
              <th scope="col" className="px-4 py-3 font-medium">Commission due</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium">Last payout</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {adminAffiliates.map((affiliate) => (
              <tr key={affiliate.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{affiliate.name}</td>
                <td className="px-4 py-3">
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
                    {affiliate.code}
                  </code>
                </td>
                <td className="px-4 py-3 text-slate-600">{affiliate.referrals}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {formatEuro(affiliate.commissionDue)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_STYLES[affiliate.status]}`}
                  >
                    {affiliate.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{affiliate.lastPayoutAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
