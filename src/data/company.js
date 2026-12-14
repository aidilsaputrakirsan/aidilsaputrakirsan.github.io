// File: data/company.js
// Identitas legal perusahaan yang menaungi merek "Myst Tech".
// Merek tetap "Myst Tech"; nama PT dipakai di konteks legal (footer, kontak,
// data terstruktur SEO di index.html, CV).
// Isi `nib`, `ahu`, `address` bila sudah siap — field kosong tidak ditampilkan.
// Data legal yang ikut di index.html (JSON-LD) perlu disamakan manual.

export const company = {
  brand: 'Myst Tech',
  legalName: 'PT Myst Tech Core',
  nib: '3010260058882', // Nomor Induk Berusaha (OSS)
  ahu: '', // Nomor SK pengesahan Kemenkumham, mis. 'AHU-0012345.AH.01.01.Tahun 2026'
  address: '', // alamat kantor / domisili usaha
  city: 'Balikpapan, Kalimantan Timur, Indonesia',
  email: 'admin@myst-tech.com', // email resmi perusahaan (kontak hub, footer, JSON-LD)
};

// Bidang usaha (KBLI) sesuai NIB di OSS. Dipakai section "Bidang Usaha"
// (src/data/services.js memetakan tiap layanan ke kode-kode ini) dan kotak legalitas.
// Ubah di sini kalau NIB diperbarui di OSS.
export const kbli = [
  { code: '46511', name: 'Perdagangan Besar Komputer dan Perlengkapan Komputer' },
  { code: '58290', name: 'Penerbitan Perangkat Lunak (Software) Lainnya' },
  { code: '62199', name: 'Aktivitas Pemrograman Komputer Lainnya YTDL' },
  { code: '62209', name: 'Aktivitas Konsultansi Komputer dan Manajemen Fasilitas Komputer Lainnya' },
  { code: '46512', name: 'Perdagangan Besar Perangkat Lunak' },
  { code: '46523', name: 'Perdagangan Besar Peralatan Telekomunikasi' },
  { code: '63102', name: 'Aktivitas Penyediaan Infrastruktur Komputasi, Hosting, dan Aktivitas Terkait' },
  { code: '46902', name: 'Perdagangan Besar Berbagai Macam Barang' },
];

// Email "minta penawaran" dengan subjek terisi, mis. mailtoQuote('Pengadaan komputer')
export const mailtoQuote = (topic) =>
  `mailto:${company.email}?subject=${encodeURIComponent(`Permintaan penawaran — ${topic}`)}`;

// Baris registrasi untuk footer/kontak, mis. "NIB 123… · AHU-…" (kosong bila belum diisi)
export const registrationLine = () =>
  [company.nib && `NIB ${company.nib}`, company.ahu && company.ahu].filter(Boolean).join(' · ');
