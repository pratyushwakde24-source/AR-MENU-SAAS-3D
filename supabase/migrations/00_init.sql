-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles Table
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  role text default 'restaurant_admin' check (role in ('admin', 'restaurant_admin', 'staff', 'customer')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Restaurants Table
create table if not exists restaurants (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  slug text unique not null,
  logo_url text,
  address text,
  settings jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Categories Table
create table if not exists categories (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references restaurants(id) on delete cascade not null,
  name text not null,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Menu Items Table
create table if not exists menu_items (
  id uuid default uuid_generate_v4() primary key,
  category_id uuid references categories(id) on delete cascade not null,
  restaurant_id uuid references restaurants(id) on delete cascade not null,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  image_url text,
  model_3d_url text,
  is_available boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tables Mapping
create table if not exists tables (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references restaurants(id) on delete cascade not null,
  table_number text not null,
  qr_code_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(restaurant_id, table_number)
);

-- Orders Table
create table if not exists orders (
  id uuid default uuid_generate_v4() primary key,
  restaurant_id uuid references restaurants(id) on delete cascade not null,
  table_id uuid references tables(id) on delete set null,
  customer_id uuid references profiles(id) on delete set null,
  items jsonb not null,
  total_amount decimal(10, 2) not null,
  status text default 'pending' check (status in ('pending', 'preparing', 'served', 'paid', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies (Row Level Security)
alter table profiles enable row level security;
alter table restaurants enable row level security;
alter table categories enable row level security;
alter table menu_items enable row level security;
alter table tables enable row level security;
alter table orders enable row level security;

-- Example Policy (profiles can see their own data)
create policy "Users can view their own profile" on profiles
  for select using (auth.uid() = id);

create policy "Restaurants visible to everyone" on restaurants
  for select using (true);

create policy "Menu items visible to everyone" on menu_items
  for select using (true);
