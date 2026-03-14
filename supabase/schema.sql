-- Inventory Management System Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Warehouses Table
create table public.warehouses (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  address text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Locations Table
create table public.locations (
  id uuid default uuid_generate_v4() primary key,
  warehouse_id uuid references public.warehouses(id) on delete cascade not null,
  name text not null,
  code text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (warehouse_id, code)
);

-- 3. Products Table
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  sku text unique not null,
  category text,
  unit_of_measure text not null default 'Units',
  reorder_level integer default 0 not null,
  initial_stock integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Stock Movements Table
-- movement_type: receipt, delivery, transfer, adjustment
create table public.stock_movements (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  quantity integer not null,
  from_location uuid references public.locations(id) on delete set null,
  to_location uuid references public.locations(id) on delete set null,
  movement_type text not null check (movement_type in ('receipt', 'delivery', 'transfer', 'adjustment')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Documents Table
-- status: draft, waiting, ready, done, cancelled
create table public.documents (
  id uuid default uuid_generate_v4() primary key,
  document_type text not null check (document_type in ('receipt', 'delivery_order', 'internal_transfer', 'inventory_adjustment')),
  status text not null default 'draft' check (status in ('draft', 'waiting', 'ready', 'done', 'cancelled')),
  partner text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) Setup

alter table public.warehouses enable row level security;
alter table public.locations enable row level security;
alter table public.products enable row level security;
alter table public.stock_movements enable row level security;
alter table public.documents enable row level security;

-- Create policies specifying that all authenticated users can view/edit for MVP.
-- We can lock these down further in a production scenario.

create policy "Enable full access for authenticated users to warehouses" 
on public.warehouses for all to authenticated using (true);

create policy "Enable full access for authenticated users to locations" 
on public.locations for all to authenticated using (true);

create policy "Enable full access for authenticated users to products" 
on public.products for all to authenticated using (true);

create policy "Enable full access for authenticated users to stock_movements" 
on public.stock_movements for all to authenticated using (true);

create policy "Enable full access for authenticated users to documents" 
on public.documents for all to authenticated using (true);

-- Functions
-- Helper function to calculate current stock for a product in a location
create or replace function get_current_stock(p_product_id uuid, p_location_id uuid)
returns integer as $$
declare
  stock_in integer;
  stock_out integer;
begin
  select coalesce(sum(quantity), 0) into stock_in
  from public.stock_movements
  where product_id = p_product_id and to_location = p_location_id;

  select coalesce(sum(quantity), 0) into stock_out
  from public.stock_movements
  where product_id = p_product_id and from_location = p_location_id;

  return stock_in - stock_out;
end;
$$ language plpgsql stable;
