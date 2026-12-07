-- ============================================================
--  25 · Tryout SKD CPNS
--  Menambahkan Tryout SKD CPNS 1–3 serta latihan TWK, TIU, dan TKP
--  CPNS ke daftar jenis tes. Jalankan di project DB1 SAJA.
--  Aman dijalankan berulang kali.
-- ============================================================

alter table public.tes_sesi drop constraint if exists tes_jenis_sah;
alter table public.tes_sesi
  add constraint tes_jenis_sah check (
    jenis in (
      'tpa', 'kraepelin', 'verbal', 'numerik', 'logika', 'inggris', 'figural', 'kecermatan', 'ketelitian', 'kepribadian',
      'spasial', 'cfit', 'armyalpha', 'akhlak', 'disc', 'epps', 'tipe16',
      'rbb', 'tkd', 'twk', 'learning', 'bi',
      'skd1', 'skd2', 'skd3', 'twkcpns', 'tiucpns', 'tkpcpns'
    )
  );

notify pgrst, 'reload schema';
