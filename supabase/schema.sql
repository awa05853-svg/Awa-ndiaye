-- ============================================================================
-- SCHÉMA SUPABASE — PORTFOLIO AWA NDIAYE (ADMIN CLOUD)
-- Copiez et exécutez ce script dans : Supabase Dashboard > SQL Editor > New Query
-- ============================================================================

-- 1. Table principale stockant le contenu éditable du portfolio
create table if not exists public.portfolio_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Activer la sécurité Row Level Security (RLS)
alter table public.portfolio_content enable row level security;

-- Lecture publique : tous les visiteurs peuvent voir le portfolio
drop policy if exists "Lecture publique du portfolio" on public.portfolio_content;
create policy "Lecture publique du portfolio"
  on public.portfolio_content
  for select
  using (true);

-- Écriture réservée uniquement à l'administrateur authentifié
-- Conseil sécurité : pour restreindre à votre seul email, remplacez `true` par :
-- (auth.jwt() ->> 'email') = 'awa05853@gmail.com'
drop policy if exists "Modification réservée à l'admin connecté" on public.portfolio_content;
create policy "Modification réservée à l'admin connecté"
  on public.portfolio_content
  for all
  to authenticated
  using (true)
  with check (true);

-- 3. Bucket Storage public pour vos photos, visuels de projets et CV PDF
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

-- Lecture publique des médias
drop policy if exists "Lecture publique des médias portfolio" on storage.objects;
create policy "Lecture publique des médias portfolio"
  on storage.objects
  for select
  using (bucket_id = 'portfolio-media');

-- Upload / mise à jour / suppression réservés à l'admin authentifié
drop policy if exists "Gestion des médias par l'admin" on storage.objects;
create policy "Gestion des médias par l'admin"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'portfolio-media')
  with check (bucket_id = 'portfolio-media');
