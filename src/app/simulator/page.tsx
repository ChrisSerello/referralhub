import type { Metadata } from "next";
import CommissionSimulator from "@/components/CommissionSimulator";

export const metadata: Metadata = { title: "Commission simulator — ReferralHub" };

export default function SimulatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Commission simulator
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Drag the sliders to see how a 3-level network compounds: 10% on direct
        referrals, 5% on the second level and 2% on the third, plus volume
        reward tiers.
      </p>
      <div className="mt-8">
        <CommissionSimulator />
      </div>
    </div>
  );
}
