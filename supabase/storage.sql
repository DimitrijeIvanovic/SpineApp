-- SpineApp – Storage voor eigen covers
-- Eenmalig uitvoeren in Supabase: SQL Editor → New query → plakken → Run.
-- (schema.sql heb je al uitgevoerd; dit komt erbovenop.)

-- ============================================================
-- Bucket: covers
-- Publiek leesbaar, zodat <Image> de URL rechtstreeks kan laden.
-- ============================================================
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do nothing;

-- ============================================================
-- Policies: elke gebruiker beheert alleen bestanden in zijn eigen map.
-- Pad van een bestand: <user-id>/<bookId>-<tijdstip>.jpg
-- storage.foldername(name)[1] is de eerste map in dat pad.
-- ============================================================
create policy "Eigen covers bekijken" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'covers'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Eigen covers uploaden" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'covers'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Eigen covers wijzigen" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'covers'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Eigen covers verwijderen" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'covers'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
