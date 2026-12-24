// @ts-nocheck
// Edge Function: tulis-email-lamaran (Autopilot Lamar)
//
// Menulis email singkat untuk perekrut, satu per loker, berdasarkan CV
// pelamar dan teks lowongan. Dipanggil halaman /mulai setelah analisis.
//
// Masukan: { cv, nama, loker: [{ id, posisi, perusahaan, lokasi, deskripsi }] }
// Keluaran: { email: [{ id, subjek, isi }], terpakai, batas }
//
// Akses: hanya pembeli paket, selama AKSES_HARI sejak masa paket dimulai
// (Starter 2 minggu, Pro 1 bulan, Max 3 bulan). Jatah harian (WIB) per
// paket dihitung dari tabel email_lamaran_ai (supabase/sql/26_autopilot_email.sql).
// Angka sama dengan src/data/autopilot.js.

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { MODEL_TERJEMAH as DAFTAR_MODEL } from "../_shared/modelGemini.ts";

const AKSES_HARI = { coba: 14, aktif: 30, serius: 90 };
const BATAS = { coba: 6, aktif: 12, serius: 30 };
const MAKS_PER_PANGGILAN = 3;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const GEMINI_URL = (m) => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`;
const str = (v) => (typeof v === "string" ? v.trim() : "");
const tanpaPisah = (s) => str(s).replace(/\s*[—–]\s*/g, ", ");

const SKEMA = {
  type: "OBJECT",
  properties: {
    email: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: { id: { type: "STRING" }, subjek: { type: "STRING" }, isi: { type: "STRING" } },
        required: ["id", "subjek", "isi"],
      },
    },
  },
  required: ["email"],
};

/** Awal hari ini dalam WIB, sebagai ISO UTC. */
function awalHariWib() {
  const kini = new Date(Date.now() + 7 * 3600 * 1000);
  kini.setUTCHours(0, 0, 0, 0);
  return new Date(kini.getTime() - 7 * 3600 * 1000).toISOString();
}

function buatPrompt({ cv, nama, loker }) {
  const daftar = loker
    .map(
      (l, i) => `LOKER ${i + 1}
id: ${l.id}
posisi: ${l.posisi}
perusahaan: ${l.perusahaan}
lokasi: ${l.lokasi || "-"}
teks lowongan: """${l.deskripsi || "(tidak ada deskripsi, pakai posisi dan perusahaan saja)"}"""`,
    )
    .join("\n\n");
  return `Kamu membantu pencari kerja di Indonesia menulis email singkat langsung kepada orang yang merekrut
(HR, recruiter, atau calon atasan). Tulis SATU email untuk setiap loker di bawah.

CV PELAMAR (satu-satunya sumber fakta tentang pelamar):
"""${cv}"""
${nama ? `Nama pelamar: ${nama}\n` : ""}
${daftar}

ATURAN:
- Bahasa mengikuti teks lowongan: lowongan berbahasa Inggris dijawab dalam bahasa Inggris, selain itu
  Bahasa Indonesia yang baku tetapi natural (pakai "saya"). Sapaan "Halo Tim Rekrutmen [Perusahaan],"
  atau "Hi [Company] Hiring Team,".
- Panjang isi 70 sampai 120 kata, 2 sampai 3 paragraf pendek. Ini email perkenalan, bukan surat lamaran.
- Paragraf 1: posisi yang dilamar dan satu kalimat kenapa pelamar relevan.
- Paragraf 2: 1-2 bukti paling relevan dari CV yang menjawab kebutuhan lowongan (keahlian, pengalaman,
  hasil kerja). Angka HANYA kalau ada di CV. Jangan mengarang pengalaman, sertifikat, atau angka.
- Penutup: tawarkan obrolan singkat 15 menit atau wawancara, sebut CV terlampir, lalu nama pelamar
  (kalau tidak diketahui, tulis "[Nama Anda]").
- Hindari klise: "pekerja keras", "dinamis", "passionate", "saya yakin saya kandidat terbaik".
  Jangan memakai tanda pisah panjang.
- subjek: singkat dan spesifik, misalnya "Lamaran Staff Accounting - Rina Putri" atau
  "Application: Data Analyst - Budi Santoso".
- id di jawaban harus sama persis dengan id loker.`;
}

async function panggilGemini(prompt, model) {
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) throw new Error("GEMINI_API_KEY belum di-set.");
  const pembatal = new AbortController();
  const pewaktu = setTimeout(() => pembatal.abort(), 40000);
  try {
    const res = await fetch(GEMINI_URL(model), {
      signal: pembatal.signal,
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", responseSchema: SKEMA, maxOutputTokens: 4000, temperature: 0.5 },
      }),
    });
    if (!res.ok) {
      const e = new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 160)}`);
      e.status = res.status;
      throw e;
    }
    const data = await res.json();
    const teks = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
    if (!teks.trim()) throw new Error("Output Gemini kosong.");
    return { hasil: JSON.parse(teks), pakai: data?.usageMetadata || {} };
  } finally {
    clearTimeout(pewaktu);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const supa = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const {
      data: { user },
    } = await supa.auth.getUser();
    if (!user) return json({ error: "Masuk dulu untuk membuat email." }, 401);

    const b = await req.json();
    const cv = str(b.cv).slice(0, 6000);
    const nama = str(b.nama).slice(0, 80);
    const loker = (Array.isArray(b.loker) ? b.loker : [])
      .map((l) => ({
        id: str(l?.id).slice(0, 40),
        posisi: str(l?.posisi).slice(0, 150),
        perusahaan: str(l?.perusahaan).slice(0, 150),
        lokasi: str(l?.lokasi).slice(0, 100),
        deskripsi: str(l?.deskripsi).slice(0, 1800),
      }))
      .filter((l) => l.id && l.posisi)
      .slice(0, MAKS_PER_PANGGILAN);
    if (cv.split(/\s+/).length < 30) return json({ error: "Isi CV terlalu sedikit untuk menulis email." }, 400);
    if (!loker.length) return json({ error: "Tidak ada loker yang dipilih." }, 400);

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Paket dengan masa Autopilot yang masih berjalan menentukan jatah harian
    const { data: subs } = await admin
      .from("subscriptions")
      .select("paket, mulai_at")
      .eq("user_id", user.id)
      .eq("status", "aktif");
    const kini = Date.now();
    const berlaku = (subs || []).filter((s) => {
      const hari = AKSES_HARI[s.paket];
      const mulai = s.mulai_at ? new Date(s.mulai_at).getTime() : NaN;
      return hari && mulai <= kini && kini < mulai + hari * 86400000;
    });
    if (!berlaku.length) {
      return json({ error: "Email lamaran tersedia di paket Starter, Pro, atau Max.", terkunci: true }, 402);
    }
    const batas = Math.max(...berlaku.map((s) => BATAS[s.paket] || 0));
    const { count } = await admin
      .from("email_lamaran_ai")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("dibuat_at", awalHariWib());
    const terpakai = count || 0;
    const sisa = Math.max(0, batas - terpakai);
    if (!sisa) {
      return json({ error: "Jatah email hari ini sudah habis. Besok terisi lagi.", habis: true, terpakai, batas, berbayar: true }, 429);
    }
    const dipakai = loker.slice(0, sisa);

    const mulai = Date.now();
    let hasil;
    let pakai = {};
    let model = "";
    let galat;
    for (const m of DAFTAR_MODEL) {
      try {
        ({ hasil, pakai } = await panggilGemini(buatPrompt({ cv, nama, loker: dipakai }), m));
        model = m;
        break;
      } catch (e) {
        galat = e;
        if (e?.status === 401 || e?.status === 403) break;
        console.warn(`tulis-email-lamaran: ${m} gagal: ${e.message}`);
      }
    }
    if (!hasil) throw galat || new Error("Model tidak tersedia.");

    const peta = new Map(dipakai.map((l) => [l.id, l]));
    const email = (hasil.email || [])
      .filter((e) => peta.has(str(e.id)))
      .map((e) => ({ id: str(e.id), subjek: tanpaPisah(e.subjek).slice(0, 160), isi: tanpaPisah(e.isi).replace(/\n{3,}/g, "\n\n").slice(0, 2500) }))
      .filter((e) => e.subjek && e.isi);
    if (!email.length) throw new Error("Email tidak berhasil dibuat.");

    await admin.from("email_lamaran_ai").insert(
      email.map((e) => ({ user_id: user.id, loker_id: e.id, posisi: peta.get(e.id).posisi, perusahaan: peta.get(e.id).perusahaan, subjek: e.subjek, isi: e.isi })),
    );
    await admin
      .from("pemakaian_ai")
      .insert({
        user_id: user.id,
        fitur: "autopilot-email",
        model,
        token_masuk: pakai.promptTokenCount || 0,
        token_keluar: pakai.candidatesTokenCount || 0,
        token_total: pakai.totalTokenCount || 0,
        detik: Math.round((Date.now() - mulai) / 1000),
      })
      .then(() => {}, () => {});

    return json({ email, terpakai: terpakai + email.length, batas });
  } catch (e) {
    console.error("tulis-email-lamaran:", e?.message);
    return json({ error: "Email belum berhasil dibuat. Coba lagi sebentar." }, 500);
  }
});
