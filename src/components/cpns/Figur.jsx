import React, { useId } from "react";

/**
 * Gambar figural sederhana untuk materi dan latihan TIU.
 * Satu gambar = daftar bentuk { k, x, y, s, r, f, n } di kanvas 100 × 100.
 *   k: kotak | lingkaran | segitiga | poligon | panah | titik | garis | bintang
 *   f: 0 kosong, 1 penuh, 2 arsir
 */
const titikPoligon = (n, cx, cy, rad, sudutAwal = -90) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((sudutAwal + (360 / n) * i) * Math.PI) / 180;
    return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

function Bentuk({ b, arsir }) {
  const { k, x = 50, y = 50, s = 40, r = 0, f = 0, n = 5 } = b;
  const isi = f === 1 ? "currentColor" : f === 2 ? `url(#${arsir})` : "none";
  const umum = { fill: isi, stroke: "currentColor", strokeWidth: 3, strokeLinejoin: "round" };
  const putar = r ? `rotate(${r} ${x} ${y})` : undefined;
  switch (k) {
    case "kotak":
      return <rect x={x - s / 2} y={y - s / 2} width={s} height={s} transform={putar} {...umum} />;
    case "lingkaran":
      return <circle cx={x} cy={y} r={s / 2} {...umum} />;
    case "segitiga":
      return <polygon points={titikPoligon(3, x, y + s * 0.08, s * 0.58)} transform={putar} {...umum} />;
    case "poligon":
      return <polygon points={titikPoligon(n, x, y, s / 2)} transform={putar} {...umum} />;
    case "bintang": {
      const luar = s / 2;
      const dalam = luar * 0.42;
      const pts = Array.from({ length: 10 }, (_, i) => {
        const rad = i % 2 ? dalam : luar;
        const a = ((-90 + 36 * i) * Math.PI) / 180;
        return `${(x + rad * Math.cos(a)).toFixed(2)},${(y + rad * Math.sin(a)).toFixed(2)}`;
      }).join(" ");
      return <polygon points={pts} transform={putar} {...umum} />;
    }
    case "titik":
      return <circle cx={x} cy={y} r={s / 2} fill="currentColor" />;
    case "garis":
      return <line x1={x} y1={y - s / 2} x2={x} y2={y + s / 2} transform={putar} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />;
    case "panah": {
      const atas = y - s / 2;
      const bawah = y + s / 2;
      const kepala = s * 0.3;
      return (
        <g transform={putar} stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <line x1={x} y1={bawah} x2={x} y2={atas + 2} />
          <polyline points={`${x - kepala * 0.75},${atas + kepala} ${x},${atas} ${x + kepala * 0.75},${atas + kepala}`} />
        </g>
      );
    }
    default:
      return null;
  }
}

/** Satu gambar dalam kotak. `kosong` menampilkan tanda tanya. */
export function Figur({ bentuk, kosong = false, ukuran = 76, label }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className={`cp-fig ${kosong ? "kosong" : ""}`} style={{ width: ukuran, height: ukuran }}>
      <svg viewBox="0 0 100 100" role="img" aria-label={label || (kosong ? "Kotak yang ditanyakan" : "Gambar figural")}>
        <defs>
          <pattern id={`ar${id}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="2.4" />
          </pattern>
        </defs>
        {kosong ? (
          <text x="50" y="64" textAnchor="middle" fontSize="44" fontWeight="700" fill="currentColor">?</text>
        ) : (
          (bentuk || []).map((b, i) => <Bentuk key={i} b={b} arsir={`ar${id}`} />)
        )}
      </svg>
    </span>
  );
}

/** Kumpulan gambar soal: { grid: [9 gambar] } | { baris: [gambar], nomor } | { tabel: { kolom, baris } } */
export function GambarSoal({ gambar }) {
  if (!gambar) return null;
  if (gambar.tabel) {
    return (
      <div className="cp-tabel-wrap">
        <table className="cp-tabel">
          <thead>
            <tr>{gambar.tabel.kolom.map((k) => <th key={k}>{k}</th>)}</tr>
          </thead>
          <tbody>
            {gambar.tabel.baris.map((b, i) => (
              <tr key={i}>{b.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (gambar.grid) {
    return (
      <div className="cp-fig-grid" role="group" aria-label="Matriks gambar 3 × 3">
        {gambar.grid.map((g, i) => <Figur key={i} bentuk={g} kosong={!g} ukuran={70} />)}
      </div>
    );
  }
  if (gambar.baris) {
    return (
      <div className="cp-fig-baris" role="group" aria-label="Rangkaian gambar">
        {gambar.baris.map((g, i) => (
          <span key={i} className="cp-fig-sel">
            <Figur bentuk={g} kosong={!g} ukuran={64} />
            {gambar.nomor && <small>{i + 1}</small>}
          </span>
        ))}
      </div>
    );
  }
  return null;
}
