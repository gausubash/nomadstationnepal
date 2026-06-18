-- Nomad Station Nepal schema

create extension if not exists "uuid-ossp";

create table if not exists packages (
  id text primary key,
  name text not null,
  duration_days int not null,
  price_usd int not null,
  stripe_price_id text,
  description text,
  created_at timestamptz default now()
);

create table if not exists bookings (
  id uuid primary key default uuid_generate_v4(),
  guest_name text not null,
  guest_email text not null,
  package_id text references packages(id),
  check_in date not null,
  check_out date not null,
  add_on_ids text[] default '{}',
  total_usd int not null,
  status text not null default 'pending',
  stripe_session_id text,
  stripe_payment_intent text,
  created_at timestamptz default now()
);

create table if not exists availability (
  date date primary key,
  max_beds int not null default 20,
  booked_beds int not null default 0
);

create table if not exists itineraries (
  id uuid primary key,
  email text,
  input_json jsonb not null,
  itinerary_json jsonb not null,
  created_at timestamptz default now()
);

-- Seed packages
insert into packages (id, name, duration_days, price_usd, description) values
  ('workation-week', 'Workation Week', 7, 349, '7 nights co-living + coworking'),
  ('two-week-immersion', 'Two-Week Immersion', 14, 649, 'Two full work weeks plus adventure weekends'),
  ('monthly-nomad', 'Monthly Nomad Pass', 30, 1199, 'Live the rhythm — deep work, deep Nepal')
on conflict (id) do nothing;

-- RLS: public read packages, service role handles writes
alter table packages enable row level security;
alter table bookings enable row level security;
alter table itineraries enable row level security;
alter table availability enable row level security;

create policy "Packages are publicly readable"
  on packages for select using (true);

create policy "Availability is publicly readable"
  on availability for select using (true);

create policy "Itineraries readable by id"
  on itineraries for select using (true);
