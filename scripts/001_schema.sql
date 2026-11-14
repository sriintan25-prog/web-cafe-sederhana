-- Web Cafe Sederhana: schema, RLS, order RPC, storage

-- ADMINS (profile linked to Supabase Auth; passwords are hashed and stored by Supabase Auth in auth.users)
create table if not exists public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  username text not null unique,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id bigint generated always as identity primary key,
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id bigint generated always as identity primary key,
  category_id bigint references public.categories(id) on delete restrict,
  name text not null,
  description text,
  price integer not null check (price >= 0),
  image text,
  availability boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products(category_id);

create table if not exists public.customers (
  id bigint generated always as identity primary key,
  name text not null,
  phone text not null,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  customer_id bigint not null references public.customers(id) on delete restrict,
  order_date timestamptz not null default now(),
  order_type text not null check (order_type in ('dine_in','takeaway','delivery')),
  total_price integer not null check (total_price >= 0),
  status text not null default 'pending' check (status in ('pending','processing','completed','cancelled')),
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists orders_customer_idx on public.orders(customer_id);
create index if not exists orders_status_idx on public.orders(status);

-- order_items keeps a snapshot of product name & price so history survives product edits/deletes
create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders(id) on delete cascade,
  product_id bigint references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  price integer not null check (price >= 0),
  subtotal integer not null check (subtotal >= 0)
);
create index if not exists order_items_order_idx on public.order_items(order_id);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
for each row execute function public.set_updated_at();

-- is_admin helper
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins a where a.id = auth.uid());
$$;

-- RLS
alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy admins_select_self on public.admins for select using (auth.uid() = id);

create policy categories_public_read on public.categories for select using (true);
create policy categories_admin_insert on public.categories for insert with check (public.is_admin());
create policy categories_admin_update on public.categories for update using (public.is_admin()) with check (public.is_admin());
create policy categories_admin_delete on public.categories for delete using (public.is_admin());

create policy products_public_read on public.products for select using (true);
create policy products_admin_insert on public.products for insert with check (public.is_admin());
create policy products_admin_update on public.products for update using (public.is_admin()) with check (public.is_admin());
create policy products_admin_delete on public.products for delete using (public.is_admin());

create policy customers_admin_read on public.customers for select using (public.is_admin());
create policy orders_admin_read on public.orders for select using (public.is_admin());
create policy orders_admin_update on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy order_items_admin_read on public.order_items for select using (public.is_admin());

-- Public order placement: prices are recomputed from the products table, never trusted from the client
create or replace function public.place_order(
  p_name text,
  p_phone text,
  p_address text,
  p_order_type text,
  p_notes text,
  p_items jsonb
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer_id bigint;
  v_order_id bigint;
  v_total integer := 0;
  v_count integer;
  v_total_qty integer;
  r record;
begin
  if p_name is null or length(trim(p_name)) < 2 or length(p_name) > 100 then
    raise exception 'Nama tidak valid';
  end if;
  if p_phone is null or p_phone !~ '^[0-9+]{9,16}$' then
    raise exception 'Nomor WhatsApp tidak valid';
  end if;
  if p_order_type not in ('dine_in','takeaway','delivery') then
    raise exception 'Metode pemesanan tidak valid';
  end if;
  if p_order_type = 'delivery' and (p_address is null or length(trim(p_address)) < 5) then
    raise exception 'Alamat pengantaran wajib diisi';
  end if;
  if p_notes is not null and length(p_notes) > 500 then
    raise exception 'Catatan terlalu panjang';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Keranjang kosong';
  end if;

  create temp table _items on commit drop as
  select (e->>'product_id')::bigint as product_id, sum((e->>'quantity')::integer) as quantity
  from jsonb_array_elements(p_items) e
  group by 1;

  if exists (select 1 from _items where quantity is null or quantity <= 0 or quantity > 50) then
    raise exception 'Jumlah produk tidak valid (1-50 per produk)';
  end if;
  select coalesce(sum(quantity),0) into v_total_qty from _items;
  if v_total_qty > 100 then
    raise exception 'Maksimal 100 item per pesanan';
  end if;

  select count(*) into v_count
  from _items i join public.products p on p.id = i.product_id and p.availability = true;
  if v_count <> (select count(*) from _items) then
    raise exception 'Beberapa produk tidak tersedia';
  end if;

  insert into public.customers (name, phone, address)
  values (trim(p_name), p_phone, nullif(trim(coalesce(p_address,'')), ''))
  returning id into v_customer_id;

  select coalesce(sum(p.price * i.quantity),0) into v_total
  from _items i join public.products p on p.id = i.product_id;

  insert into public.orders (customer_id, order_type, total_price, notes)
  values (v_customer_id, p_order_type, v_total, nullif(trim(coalesce(p_notes,'')), ''))
  returning id into v_order_id;

  insert into public.order_items (order_id, product_id, product_name, quantity, price, subtotal)
  select v_order_id, p.id, p.name, i.quantity, p.price, p.price * i.quantity
  from _items i join public.products p on p.id = i.product_id;

  return v_order_id;
end;
$$;

revoke all on function public.place_order(text,text,text,text,text,jsonb) from public;
grant execute on function public.place_order(text,text,text,text,text,jsonb) to anon, authenticated;

-- Storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy product_images_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
