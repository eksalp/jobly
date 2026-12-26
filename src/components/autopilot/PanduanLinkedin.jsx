import React from "react";
import { ExternalLink, FileText, MousePointer2, Upload } from "lucide-react";
import { t } from "../../i18n.js";

/**
 * Panduan bergambar mengunduh profil LinkedIn sebagai PDF.
 * Gambar berupa tiruan sederhana tampilan (bukan tangkapan layar asli dan
 * tanpa logo), cukup untuk menunjukkan letak tombolnya.
 *
 * props:
 *  profil  link profil pengguna (opsional); tanpa ini tombol membuka /in/me
 *  ringkas tampilan lebih rapat untuk kartu hero beranda
 */
export function PanduanLinkedin({ profil, ringkas = false }) {
  const link = profil || "https://www.linkedin.com/in/me/";
  return (
    <ol className={`ap-li-langkah ${ringkas ? "ringkas" : ""}`} aria-label={t("Cara mengunduh PDF profil LinkedIn", "How to download your LinkedIn profile PDF")}>
      <li>
        <div className="ap-li-gambar" aria-hidden="true">
          <div className="ap-li-browser">
            <i />
            <i />
            <i />
            <span>linkedin.com/in/namamu</span>
          </div>
          <div className="ap-li-profil">
            <div className="sampul" />
            <div className="foto" />
            <div className="garis g1" />
            <div className="garis g2" />
          </div>
        </div>
        <div className="ap-li-teks">
          <b>
            <em>1</em> {t("Buka profil LinkedIn-mu", "Open your LinkedIn profile")}
          </b>
          <span>{t("Pakai laptop atau browser HP. Fitur ini tidak ada di aplikasi LinkedIn.", "Use a laptop or a phone browser. This isn't available in the LinkedIn app.")}</span>
          <a href={link} target="_blank" rel="noreferrer" className="ap-li-buka">
            {t("Buka LinkedIn", "Open LinkedIn")} <ExternalLink size={12} />
          </a>
        </div>
      </li>

      <li>
        <div className="ap-li-gambar" aria-hidden="true">
          <div className="ap-li-tombol">
            <span>{t("Tambah bagian", "Add section")}</span>
            <span className="sorot">{t("Lainnya", "More")}</span>
          </div>
          <div className="ap-li-menu">
            <span>{t("Kirim profil via pesan", "Send profile in a message")}</span>
            <span className="sorot">
              <FileText size={11} /> {t("Simpan ke PDF", "Save to PDF")}
              <MousePointer2 size={14} className="kursor" />
            </span>
            <span>{t("Buat resume", "Build a resume")}</span>
          </div>
        </div>
        <div className="ap-li-teks">
          <b>
            <em>2</em> {t("Klik “Lainnya”, lalu “Simpan ke PDF”", "Click “More”, then “Save to PDF”")}
          </b>
          <span>{t("Tombolnya ada di bawah nama dan foto profil. Di versi bahasa Inggris namanya “Resources” atau “More”.", "The button sits under your name and photo. It may read “Resources” or “More”.")}</span>
        </div>
      </li>

      <li>
        <div className="ap-li-gambar" aria-hidden="true">
          <div className="ap-li-file">
            <span className="pdf">PDF</span>
            <span>
              <b>Profile.pdf</b>
              <small>{t("tersimpan di Unduhan", "saved to Downloads")}</small>
            </span>
          </div>
          <div className="ap-li-panah">
            <Upload size={16} />
          </div>
        </div>
        <div className="ap-li-teks">
          <b>
            <em>3</em> {t("Unggah file Profile.pdf di sini", "Upload Profile.pdf here")}
          </b>
          <span>{t("File biasanya tersimpan di folder Unduhan dengan nama Profile.pdf.", "The file is usually saved to Downloads as Profile.pdf.")}</span>
        </div>
      </li>
    </ol>
  );
}
