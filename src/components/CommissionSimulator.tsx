"use client";

import { useMemo, useState } from "react";
import { simulateEarnings } from "@/lib/referral";

function formatEuro(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

interface Field {
  key: "level1Count" | "level2Count" | "level3Count" | "averageTicket";
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
}

const FIELDS: Field[] = [
  { key: "level1Count", label: "Level 1 referrals (10%)", hint: "People you invite directly", min: 0, max: 100, step: 1 },
  { key: "level2Count", label: "Level 2 referrals (5%)", hint: "People your referrals invite", min: 0, max: 200, step: 1 },
  { key: "level3Count", label: "Level 3 referrals (2%)", hint: "Third level of your network", min: 0, max: 500, step: 1 },
  { key: "averageTicket", label: "Average sale (€)", hint: "Average monthly sale per referral", min: 0, max: 1000, step: 10 },
];

export default function CommissionSimulator() {
  const [values, setValues] = useState({
    level1Count: 10,
    level2Count: 25,
    level3Count: 40,
    averageTicket: 120,
  });

  const result = useMemo(() => simulateEarnings(values), [values]);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {FIELDS.map((field) => (
          <div key={field.key}>
            <label htmlFor={field.key} className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-800">{field.label}</span>
              <span className="font-mono text-sm font-semibold text-emerald-700">
                {field.key === "averageTicket"
                  ? formatEuro(values[field.key])
                  : values[field.key]}
              </span>
            </label>
            <p className="text-xs text-slate-500">{field.hint}</p>
            <input
              id={field.key}
              type="range"
              min={field.min}
              max={field.max}
              step={field.step}
              value={values[field.key]}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, [field.key]: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-emerald-600"
            />
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
        <p className="text-sm text-slate-300">Estimated monthly commission</p>
        <p className="mt-1 text-4xl font-bold tracking-tight">
          {formatEuro(result.totalCommission)}
        </p>
        <dl className="mt-6 space-y-2 text-sm">
          {result.breakdown.map((row) => (
            <div key={row.level} className="flex justify-between border-b border-white/10 pb-2">
              <dt className="text-slate-300">
                Level {row.level} · {row.count} referrals · {row.rate * 100}%
              </dt>
              <dd className="font-semibold">{formatEuro(row.commission)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-slate-300">
          {result.totalReferrals} total referrals unlock the{" "}
          <span className="font-semibold text-emerald-400">{result.tier.name}</span> tier
          {result.tier.bonus > 0 && <> with a {formatEuro(result.tier.bonus)} bonus</>}.
        </p>
      </div>
    </div>
  );
}
