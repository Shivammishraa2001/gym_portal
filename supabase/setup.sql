-- ============================================================================
-- PowerHouse Gym — Supabase setup script
-- Run this once in the Supabase SQL Editor (Dashboard > SQL Editor > New query)
-- ============================================================================

-- 1) CLASSES — the weekly schedule (what you called `schedule` in the content file)
create table if not exists classes (
  id uuid primary key default gen_random_uuid(),
  activity text not null,          -- e.g. "Yoga"
  day_of_week text not null,       -- e.g. "Monday"
  start_time text not null,        -- e.g. "7:00 AM"
  trainer_name text,
  capacity int not null default 20,
  created_at timestamptz not null default now()
);

-- 2) BOOKINGS — visitor reservations for a class (no login required)
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references classes(id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

-- 3) MEMBERS — linked to Supabase Auth users, stores membership expiry
create table if not exists members (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  membership_expiry date,          -- you update this manually per member
  created_at timestamptz not null default now()
);

-- 4) CALLBACK_REQUESTS — the "Request a Callback" form submissions
create table if not exists callback_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  age int,
  gender text,
  message text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- SECURITY (Row Level Security) — controls who can read/write each table
-- ============================================================================

alter table classes enable row level security;
alter table bookings enable row level security;
alter table members enable row level security;
alter table callback_requests enable row level security;

-- Anyone (even logged-out visitors) can VIEW the class schedule
create policy "Anyone can view classes"
  on classes for select
  using (true);

-- Anyone can SUBMIT a booking (no login needed), but cannot read others' bookings
create policy "Anyone can create a booking"
  on bookings for insert
  with check (true);

-- Anyone can SUBMIT a callback request, but cannot read others' requests
create policy "Anyone can create a callback request"
  on callback_requests for insert
  with check (true);

-- Members can only view THEIR OWN membership row after logging in
create policy "Members can view their own record"
  on members for select
  using (auth.uid() = id);

-- ============================================================================
-- SEED DATA — your current placeholder schedule, so the booking flow has
-- something real to book against. Edit/replace anytime from the Table Editor.
-- ============================================================================

insert into classes (activity, day_of_week, start_time, trainer_name, capacity) values
  ('Yoga', 'Monday', '7:00 AM', 'Trainer Name 1', 15),
  ('Zumba', 'Monday', '6:00 PM', 'Trainer Name 2', 20),
  ('Bhangra', 'Tuesday', '6:00 PM', 'Trainer Name 2', 20),
  ('Sound Therapy', 'Wednesday', '8:00 PM', 'Trainer Name 1', 12),
  ('Yoga', 'Thursday', '7:00 AM', 'Trainer Name 1', 15),
  ('Zumba', 'Friday', '6:00 PM', 'Trainer Name 2', 20),
  ('Bhangra', 'Saturday', '10:00 AM', 'Trainer Name 2', 20);
