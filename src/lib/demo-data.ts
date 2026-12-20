/**
 * Fictional demo data. The app runs fully on this dataset when Supabase
 * environment variables are not configured, so the project can be cloned,
 * built and explored with zero credentials.
 */

export interface ReferralNode {
  id: string;
  name: string;
  code: string;
  joinedAt: string;
  salesThisMonth: number;
  children: ReferralNode[];
}

export const currentAffiliate = {
  name: "Alex Morgan",
  code: "42",
  inviteUrl: "https://referralhub.example.com/join/42",
  joinedAt: "2026-03-14",
};

export const referralTree: ReferralNode = {
  id: "root",
  name: "Alex Morgan (you)",
  code: "42",
  joinedAt: "2026-03-14",
  salesThisMonth: 1240,
  children: [
    {
      id: "l1-1",
      name: "Jamie Lee",
      code: "4207",
      joinedAt: "2026-04-02",
      salesThisMonth: 860,
      children: [
        {
          id: "l2-1",
          name: "Priya Nair",
          code: "420713",
          joinedAt: "2026-05-19",
          salesThisMonth: 430,
          children: [],
        },
        {
          id: "l2-2",
          name: "Tomás Silva",
          code: "420721",
          joinedAt: "2026-06-08",
          salesThisMonth: 295,
          children: [],
        },
      ],
    },
    {
      id: "l1-2",
      name: "Sofia Rossi",
      code: "4215",
      joinedAt: "2026-04-27",
      salesThisMonth: 1025,
      children: [
        {
          id: "l2-3",
          name: "Ben O'Connor",
          code: "421509",
          joinedAt: "2026-07-01",
          salesThisMonth: 510,
          children: [],
        },
      ],
    },
    {
      id: "l1-3",
      name: "Ken Watanabe",
      code: "4231",
      joinedAt: "2026-08-11",
      salesThisMonth: 640,
      children: [],
    },
  ],
};

/** Flatten the tree into per-level counts/sales for the dashboard stats. */
export function summariseTree(root: ReferralNode) {
  const byLevel = [
    { level: 1 as const, count: 0, sales: 0 },
    { level: 2 as const, count: 0, sales: 0 },
    { level: 3 as const, count: 0, sales: 0 },
  ];
  const walk = (node: ReferralNode, depth: number) => {
    if (depth >= 1 && depth <= 3) {
      byLevel[depth - 1].count += 1;
      byLevel[depth - 1].sales += node.salesThisMonth;
    }
    node.children.forEach((child) => walk(child, depth + 1));
  };
  walk(root, 0);
  return byLevel;
}

export type PaymentStatus = "paid" | "pending" | "processing";

export interface AdminAffiliate {
  id: string;
  name: string;
  code: string;
  referrals: number;
  commissionDue: number;
  status: PaymentStatus;
  lastPayoutAt: string;
}

export const adminAffiliates: AdminAffiliate[] = [
  { id: "a1", name: "Alex Morgan", code: "42", referrals: 6, commissionDue: 318.4, status: "pending", lastPayoutAt: "2026-11-30" },
  { id: "a2", name: "Jamie Lee", code: "4207", referrals: 2, commissionDue: 72.5, status: "processing", lastPayoutAt: "2026-11-30" },
  { id: "a3", name: "Sofia Rossi", code: "4215", referrals: 1, commissionDue: 51.0, status: "paid", lastPayoutAt: "2026-12-05" },
  { id: "a4", name: "Ken Watanabe", code: "4231", referrals: 0, commissionDue: 0, status: "paid", lastPayoutAt: "2026-12-05" },
  { id: "a5", name: "Priya Nair", code: "420713", referrals: 0, commissionDue: 43.0, status: "pending", lastPayoutAt: "2026-10-31" },
  { id: "a6", name: "Ben O'Connor", code: "421509", referrals: 0, commissionDue: 25.5, status: "processing", lastPayoutAt: "2026-11-30" },
];
