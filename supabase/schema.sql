-- Enable UUID extension if not already enabled
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users(id) on delete cascade not null primary key,
  full_name text,
  avatar_url text,
  is_verified boolean default false,
  rating float default 5.0,
  created_at timestamptz default now()
);

-- Row Level Security for Profiles
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Enums
create type vehicle_type as enum ('sedan', 'suv', 'pickup');
create type trip_status as enum ('open', 'full', 'completed');

-- Trips table
create table trips (
  id uuid default gen_random_uuid() primary key,
  driver_id uuid references profiles(id) not null,
  origin text not null,
  destination text not null,
  departure_time timestamptz not null,
  vehicle_type vehicle_type not null,
  space_description text,
  status trip_status default 'open',
  car_photo_url text,
  license_plate text, 
  created_at timestamptz default now()
);

-- RLS for Trips
alter table trips enable row level security;
create policy "Trips are viewable by everyone" on trips for select using (true);
create policy "Verified drivers can create trips" on trips for insert with check (auth.uid() = driver_id); -- simplified

-- Bookings Enums
create type booking_status as enum ('pending', 'accepted', 'delivered');

-- Bookings table
create table bookings (
  id uuid default gen_random_uuid() primary key,
  trip_id uuid references trips(id) not null,
  sender_id uuid references profiles(id) not null,
  item_name text not null,
  item_photo_url text,
  price_offered decimal(10,2) not null,
  status booking_status default 'pending',
  created_at timestamptz default now()
);

-- RLS for Bookings
alter table bookings enable row level security;
create policy "Users can see their own bookings" on bookings for select using (auth.uid() = sender_id or auth.uid() in (select driver_id from trips where id = trip_id));
