import type { ReferralNode } from "@/lib/demo-data";
import { COMMISSION_RATES, calculateCommission, type ReferralLevel } from "@/lib/referral";

const LEVEL_STYLES: Record<number, string> = {
  0: "bg-emerald-600 text-white",
  1: "bg-emerald-100 text-emerald-800",
  2: "bg-teal-50 text-teal-800",
  3: "bg-slate-100 text-slate-700",
};

function formatEuro(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function TreeNode({ node, depth }: { node: ReferralNode; depth: number }) {
  const commission =
    depth >= 1 && depth <= 3
      ? calculateCommission(node.salesThisMonth, depth as ReferralLevel)
      : null;

  return (
    <li>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${LEVEL_STYLES[depth] ?? LEVEL_STYLES[3]}`}
        >
          {depth === 0 ? "You" : `Level ${depth}`}
        </span>
        <span className="font-medium text-slate-900">{node.name}</span>
        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600">
          {node.code}
        </code>
        <span className="ml-auto text-sm text-slate-500">
          {formatEuro(node.salesThisMonth)} sales
          {commission !== null && (
            <span className="ml-2 font-semibold text-emerald-700">
              +{formatEuro(commission)} ({COMMISSION_RATES[depth as ReferralLevel] * 100}%)
            </span>
          )}
        </span>
      </div>
      {node.children.length > 0 && (
        <ul className="ml-5 mt-2 space-y-2 border-l-2 border-emerald-100 pl-4 sm:ml-8">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

/** Recursive 3-level referral tree. */
export default function ReferralTree({ root }: { root: ReferralNode }) {
  return (
    <ul className="space-y-2">
      <TreeNode node={root} depth={0} />
    </ul>
  );
}
