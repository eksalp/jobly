-- 24_loker_harian.sql
-- Jalankan di SQL Editor project DB1 SAJA.
--
-- Kiriman otomatis bot Workly ke grup Telegram setiap hari pukul 08.00 WIB:
-- 5 loker + 5 loker freelance (lihat supabase/functions/telegram-bot/harian.ts).
--
-- SEBELUM menjalankan file ini, simpan kunci jadwal di Vault (sekali saja),
-- dengan teks acak yang SAMA dengan secret KUNCI_JADWAL di Edge Functions:
--
--   select vault.create_secret('ISI_KUNCI_JADWAL', 'kunci_jadwal');
--
-- Aman dijalankan ulang.

-- Catatan loker yang sudah dikirim ke grup, supaya tidak dikirim dua kali
create table if not exists public.kiriman_grup (
  kunci      text primary key,          -- job_url
  jenis      text not null,             -- loker | freelance
  judul      text,
  dikirim_at timestamptz not null default now()
);
create index if not exists kiriman_grup_dikirim_at on public.kiriman_grup (dikirim_at);
alter table public.kiriman_grup enable row level security;
revoke all on public.kiriman_grup from anon, authenticated;

-- Penjadwal
create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.unschedule(jobid) from cron.job where jobname in ('workly-loker-harian', 'workly-bersihkan-kiriman');

-- 01.00 UTC = 08.00 WIB, setiap hari
select cron.schedule(
  'workly-loker-harian',
  '0 1 * * *',
  $$
  select net.http_post(
    url := 'https://mniljvdrigtdqszskylk.supabase.co/functions/v1/telegram-bot',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-workly-jadwal', (select decrypted_secret from vault.decrypted_secrets where name = 'kunci_jadwal' limit 1)
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
  $$
);

-- Catatan lebih dari 90 hari dihapus setiap Minggu, jadi loker lama
-- (terutama freelance yang tidak bertanggal) boleh tampil lagi kemudian.
select cron.schedule(
  'workly-bersihkan-kiriman',
  '30 1 * * 0',
  $$ delete from public.kiriman_grup where dikirim_at < now() - interval '90 days' $$
);

-- Cek jadwal:        select jobname, schedule, active from cron.job;
-- Cek hasil terakhir: select status, return_message, start_time from cron.job_run_details order by start_time desc limit 5;
-- Ubah jam (mis. 07.00 WIB = '0 0 * * *'): jalankan ulang cron.schedule dengan nama yang sama.
