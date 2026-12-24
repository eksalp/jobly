-- ============================================================
--  26 · Autopilot Lamar: draf email singkat untuk perekrut
--  Jalankan di project DB1 SAJA. Aman dijalankan berulang kali.
--
--  Diisi edge function tulis-email-lamaran (service role). Pemiliknya
--  bisa membaca drafnya sendiri. Jumlah baris per hari dipakai sebagai
--  jatah harian (lihat BATAS di edge function).
-- ============================================================

create table if not exists public.email_lamaran_ai (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  loker_id    text not null,           -- id gabungan, mis. db1:12345
  posisi      text,
  perusahaan  text,
  subjek      text not null,
  isi         text not null,
  dibuat_at   timestamptz not null default now()
);
create index if not exists email_lamaran_ai_user_tgl on public.email_lamaran_ai (user_id, dibuat_at desc);

alter table public.email_lamaran_ai enable row level security;
revoke all on public.email_lamaran_ai from anon;
grant select on public.email_lamaran_ai to authenticated;

drop policy if exists "email_lamaran_ai milik sendiri" on public.email_lamaran_ai;
create policy "email_lamaran_ai milik sendiri" on public.email_lamaran_ai
  for select to authenticated using (user_id = auth.uid());

notify pgrst, 'reload schema';
