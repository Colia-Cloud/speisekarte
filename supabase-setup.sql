-- Speisekarte: Datenbank-Setup
-- Dieses Script einmal im Supabase SQL Editor ausführen

create table if not exists orders (
  id          uuid        default gen_random_uuid() primary key,
  dish_id     integer     not null,
  dish_name   text        not null,
  dish_emoji  text        not null,
  dish_color  text        not null,
  ordered_by  text        not null,
  desired_time text,
  message     text,
  status      text        not null default 'ordered',
  created_at  timestamptz not null default now(),
  constraint status_check check (status in ('ordered', 'cooking', 'ready', 'cancelled'))
);

-- Row Level Security aktivieren (alle dürfen lesen/schreiben, kein Login nötig)
alter table orders enable row level security;

create policy "allow_all_anon" on orders
  for all
  to anon
  using (true)
  with check (true);

-- Echtzeit aktivieren
alter publication supabase_realtime add table orders;
