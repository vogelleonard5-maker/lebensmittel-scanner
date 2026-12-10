-- Tabelle für das Ernährungsprofil (im Supabase SQL Editor ausführen)
create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  product_id text not null,
  name text not null,
  brand text,
  cat text,
  image text,
  nutr jsonb not null,          -- [kcal, Fett, ges. Fett, Kohlenhydrate, Zucker, Ballaststoffe, Eiweiß, Salz] pro 100 g/ml
  liquid boolean not null default false,
  grams numeric not null check (grams > 0 and grams <= 5000),
  score int check (score between 0 and 100),
  gmo text,                     -- gmo | free | none | feed | nodata
  eaten_at timestamptz not null default now()
);
create index if not exists entries_user_time on public.entries (user_id, eaten_at desc);

-- Jede Person sieht und ändert nur ihre eigenen Einträge
alter table public.entries enable row level security;
create policy "Eigene Einträge lesen"    on public.entries for select using (auth.uid() = user_id);
create policy "Eigene Einträge anlegen"  on public.entries for insert with check (auth.uid() = user_id);
create policy "Eigene Einträge löschen"  on public.entries for delete using (auth.uid() = user_id);
