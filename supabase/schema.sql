create extension if not exists "pgcrypto";

create table if not exists clinic_settings (
  id uuid primary key default gen_random_uuid(),
  timezone text default 'America/Denver',
  booking_window_days int default 30,
  lead_time_minutes int default 0,
  created_at timestamptz default now()
);

insert into clinic_settings (timezone, booking_window_days, lead_time_minutes)
values ('America/Denver', 30, 0)
on conflict do nothing;

create table if not exists blocked_ranges (
  id uuid primary key default gen_random_uuid(),
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_at timestamptz default now()
);

create index if not exists blocked_ranges_start_end_idx on blocked_ranges (start_at, end_at);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  slot_start_at timestamptz not null,
  slot_end_at timestamptz not null,
  full_name text not null,
  confirmation_method text not null check (confirmation_method in ('sms', 'email')),
  phone text,
  email text,
  status text default 'confirmed',
  created_at timestamptz default now(),
  constraint appointments_slot_unique unique (slot_start_at)
);

create index if not exists appointments_slot_start_idx on appointments (slot_start_at);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  rating int not null check (rating between 1 and 5),
  comment text not null,
  display_name text not null,
  is_featured boolean default false,
  created_at timestamptz default now()
);

alter table appointments
  add constraint appointments_contact_required check (
    (confirmation_method = 'sms' and phone is not null) or
    (confirmation_method = 'email' and email is not null)
  );

alter table appointments
  add constraint appointments_slot_end check (
    slot_end_at = slot_start_at + interval '45 minutes'
  );

alter table clinic_settings enable row level security;
alter table blocked_ranges enable row level security;
alter table appointments enable row level security;
alter table reviews enable row level security;

create policy "Public read reviews" on reviews
  for select
  using (true);

create policy "Service role insert appointments" on appointments
  for insert
  with check (auth.role() = 'service_role');

create policy "Service role manage blocked ranges" on blocked_ranges
  for all
  using (auth.role() = 'service_role');

create policy "Service role manage settings" on clinic_settings
  for all
  using (auth.role() = 'service_role');

insert into reviews (rating, comment, display_name, is_featured)
values
  (5, 'They cured my Bell''s Palsy. So grateful for them.', 'Ivis M.', true),
  (5, 'Scheduling was seamless and the clinic is beautiful.', 'David K.', true),
  (5, 'I left each visit feeling lighter and supported.', 'Renee L.', false)
on conflict do nothing;
