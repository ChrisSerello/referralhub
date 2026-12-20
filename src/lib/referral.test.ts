import { describe, expect, it } from "vitest";
import {
  calculateCommission,
  generateReferralCode,
  getRewardTier,
  getTierProgress,
  isDescendantOf,
  isValidReferralCode,
  parentReferralCode,
  referralCodeLevel,
  roundMoney,
  simulateEarnings,
} from "./referral";

describe("hierarchical referral codes", () => {
  it("generates a 2-digit root code", () => {
    expect(generateReferralCode(undefined, "42")).toBe("42");
  });

  it("appends two digits per level (2 -> 4 -> 6)", () => {
    const root = generateReferralCode(undefined, "42");
    const child = generateReferralCode(root, "07");
    const grandchild = generateReferralCode(child, "13");
    expect(child).toBe("4207");
    expect(grandchild).toBe("420713");
  });

  it("generates a random two-digit segment when none is given", () => {
    expect(generateReferralCode()).toMatch(/^\d{2}$/);
    expect(generateReferralCode("42")).toMatch(/^42\d{2}$/);
  });

  it("refuses to extend a chain beyond level 3", () => {
    expect(() => generateReferralCode("420713", "99")).toThrow(RangeError);
  });

  it("rejects malformed segments", () => {
    expect(() => generateReferralCode(undefined, "7")).toThrow(RangeError);
    expect(() => generateReferralCode(undefined, "ab")).toThrow(RangeError);
    expect(() => generateReferralCode(undefined, "123")).toThrow(RangeError);
  });

  it("validates code format", () => {
    expect(isValidReferralCode("42")).toBe(true);
    expect(isValidReferralCode("4207")).toBe(true);
    expect(isValidReferralCode("420713")).toBe(true);
    expect(isValidReferralCode("4")).toBe(false);
    expect(isValidReferralCode("420")).toBe(false);
    expect(isValidReferralCode("42071399")).toBe(false);
    expect(isValidReferralCode("42ab")).toBe(false);
    expect(isValidReferralCode("")).toBe(false);
  });

  it("derives the level from the code length", () => {
    expect(referralCodeLevel("42")).toBe(1);
    expect(referralCodeLevel("4207")).toBe(2);
    expect(referralCodeLevel("420713")).toBe(3);
    expect(() => referralCodeLevel("nope")).toThrow(RangeError);
  });

  it("finds the parent code", () => {
    expect(parentReferralCode("42")).toBeNull();
    expect(parentReferralCode("4207")).toBe("42");
    expect(parentReferralCode("420713")).toBe("4207");
  });

  it("detects descendants within a chain", () => {
    expect(isDescendantOf("420713", "42")).toBe(true);
    expect(isDescendantOf("420713", "4207")).toBe(true);
    expect(isDescendantOf("4207", "4207")).toBe(false);
    expect(isDescendantOf("42", "4207")).toBe(false);
    expect(isDescendantOf("990713", "42")).toBe(false);
    expect(isDescendantOf("bad", "42")).toBe(false);
  });
});

describe("commission calculation", () => {
  it("applies 10% / 5% / 2% by level", () => {
    expect(calculateCommission(200, 1)).toBe(20);
    expect(calculateCommission(200, 2)).toBe(10);
    expect(calculateCommission(200, 3)).toBe(4);
  });

  it("rounds to cents", () => {
    expect(calculateCommission(33.33, 1)).toBe(3.33);
    expect(roundMoney(1.005)).toBe(1.01);
    expect(roundMoney(0)).toBe(0);
  });

  it("handles zero and rejects negative or non-finite amounts", () => {
    expect(calculateCommission(0, 1)).toBe(0);
    expect(() => calculateCommission(-1, 1)).toThrow(RangeError);
    expect(() => calculateCommission(Number.NaN, 1)).toThrow(RangeError);
    expect(() => calculateCommission(Number.POSITIVE_INFINITY, 1)).toThrow(RangeError);
  });
});

describe("earnings simulation", () => {
  it("breaks commission down by level and totals it", () => {
    const result = simulateEarnings({
      level1Count: 10,
      level2Count: 20,
      level3Count: 30,
      averageTicket: 100,
    });
    expect(result.breakdown).toEqual([
      { level: 1, count: 10, rate: 0.1, commission: 100 },
      { level: 2, count: 20, rate: 0.05, commission: 100 },
      { level: 3, count: 30, rate: 0.02, commission: 60 },
    ]);
    expect(result.totalReferrals).toBe(60);
    expect(result.totalCommission).toBe(260);
    expect(result.tier.name).toBe("Gold");
  });

  it("returns zeros for an empty network", () => {
    const result = simulateEarnings({
      level1Count: 0,
      level2Count: 0,
      level3Count: 0,
      averageTicket: 100,
    });
    expect(result.totalCommission).toBe(0);
    expect(result.tier.name).toBe("Starter");
  });

  it("rejects negative inputs", () => {
    expect(() =>
      simulateEarnings({ level1Count: -1, level2Count: 0, level3Count: 0, averageTicket: 50 }),
    ).toThrow(RangeError);
    expect(() =>
      simulateEarnings({ level1Count: 1, level2Count: 0, level3Count: 0, averageTicket: -50 }),
    ).toThrow(RangeError);
  });
});

describe("reward tiers", () => {
  it("maps referral volume to tiers at the boundaries", () => {
    expect(getRewardTier(0).name).toBe("Starter");
    expect(getRewardTier(9).name).toBe("Starter");
    expect(getRewardTier(10).name).toBe("Bronze");
    expect(getRewardTier(24).name).toBe("Bronze");
    expect(getRewardTier(25).name).toBe("Silver");
    expect(getRewardTier(50).name).toBe("Gold");
    expect(getRewardTier(100).name).toBe("Platinum");
    expect(getRewardTier(10_000).name).toBe("Platinum");
  });

  it("exposes the tier bonus", () => {
    expect(getRewardTier(50).bonus).toBe(200);
  });

  it("reports progress towards the next tier", () => {
    const progress = getTierProgress(17);
    expect(progress.current.name).toBe("Bronze");
    expect(progress.next?.name).toBe("Silver");
    expect(progress.referralsToNext).toBe(8);
    expect(progress.percent).toBe(47);
  });

  it("reports 100% at the top tier", () => {
    const progress = getTierProgress(150);
    expect(progress.current.name).toBe("Platinum");
    expect(progress.next).toBeNull();
    expect(progress.referralsToNext).toBe(0);
    expect(progress.percent).toBe(100);
  });
});
