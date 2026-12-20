-- ReferralHub schema: profiles, referrals, commissions with RLS.
-- Hierarchical referral codes: 2 digits (level 1), 4 (level 2), 6 (level 3).

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  referral_code text not null unique
    check (referral_code ~ '^\d{2}(\d{2}(\d{2})?)?$'),
  referred_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles (id) on delete cascade,
  referred_id uuid not null references public.profiles (id) on delete cascade,
  level smallint not null check (level between 1 and 3),
  created_at timestamptz not null default now(),
  unique (referrer_id, referred_id),
  check (referrer_id <> referred_id)
);

create table public.commissions (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.profiles (id) on delete cascade,
  referral_id uuid references public.referrals (id) on delete set null,
  level smallint not null check (level between 1 and 3),
  sale_amount numeric(12, 2) not null check (sale_amount >= 0),
  rate numeric(5, 4) not null check (rate > 0 and rate <= 1),
  amount numeric(12, 2) not null check (amount >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'paid')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index referrals_referrer_idx on public.referrals (referrer_id);
create index referrals_referred_idx on public.referrals (referred_id);
create index commissions_affiliate_idx on public.commissions (affiliate_id);
create index commissions_status_idx on public.commissions (status);

alter table public.profiles enable row level security;
alter table public.referrals enable row level security;
alter table public.commissions enable row level security;

-- Profiles: users can read and update only their own profile.
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Referrals: an affiliate sees the referrals they made.
create policy "referrals_select_own" on public.referrals
  for select using (auth.uid() = referrer_id);
create policy "referrals_insert_own" on public.referrals
  for insert with check (auth.uid() = referrer_id);

-- Commissions: an affiliate sees only their own earnings.
-- Inserts/updates (payout processing) happen server-side with the
-- service-role key, which bypasses RLS, so no write policy is exposed.
create policy "commissions_select_own" on public.commissions
  for select using (auth.uid() = affiliate_id);
