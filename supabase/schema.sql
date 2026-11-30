-- SpineApp – databankschema
-- Uitvoeren in Supabase: SQL Editor → New query → plakken → Run.
-- Elke gebruiker (Supabase Auth) ziet en wijzigt alleen zijn eigen boeken en reviews.

-- ============================================================
-- Tabel: books
-- ============================================================
create table public.books (
  id           bigint generated always as identity primary key,
  -- Wordt automatisch ingevuld met de ingelogde gebruiker.
  -- De app hoeft dit veld nooit mee te sturen.
  user_id      uuid not null default auth.uid()
               references auth.users (id) on delete cascade,
  isbn         text,
  title        text not null,
  author       text not null,
  cover_url    text,
  total_pages  integer check (total_pages > 0),
  current_page integer not null default 0 check (current_page >= 0),
  status       text not null default 'to_read'
               check (status in ('to_read', 'reading', 'read')),
  added_at     timestamptz not null default now(),
  finished_at  timestamptz
);

create index books_user_id_idx on public.books (user_id);

-- ============================================================
-- Tabel: reviews (maximaal één review per boek)
-- ============================================================
create table public.reviews (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid()
             references auth.users (id) on delete cascade,
  book_id    bigint not null unique
             references public.books (id) on delete cascade,
  rating     smallint not null check (rating between 1 and 5),
  text       text not null,
  created_at timestamptz not null default now()
);

create index reviews_user_id_idx on public.reviews (user_id);

-- ============================================================
-- Row Level Security: zonder policy kan niemand iets lezen of schrijven.
-- ============================================================
alter table public.books enable row level security;
alter table public.reviews enable row level security;

-- books: alleen je eigen rijen
create policy "Eigen boeken lezen" on public.books
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Eigen boeken toevoegen" on public.books
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Eigen boeken wijzigen" on public.books
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Eigen boeken verwijderen" on public.books
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- reviews: alleen je eigen rijen, en alleen bij je eigen boeken
create policy "Eigen reviews lezen" on public.reviews
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Eigen reviews toevoegen" on public.reviews
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.books b
      where b.id = book_id and b.user_id = (select auth.uid())
    )
  );

create policy "Eigen reviews wijzigen" on public.reviews
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Eigen reviews verwijderen" on public.reviews
  for delete to authenticated
  using ((select auth.uid()) = user_id);