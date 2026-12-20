"use client";

import { useState } from "react";

export default function CopyInvite({ inviteUrl, code }: { inviteUrl: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Your referral code
        </p>
        <p className="font-mono text-2xl font-bold tracking-widest text-slate-900">{code}</p>
      </div>
      <div className="flex flex-1 items-center gap-2">
        <code className="min-w-0 flex-1 truncate rounded-lg bg-slate-100 px-3 py-2 font-mono text-sm text-slate-700">
          {inviteUrl}
        </code>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          {copied ? "Copied!" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
