// File: data/services.js
// Bidang usaha PT Myst Tech Core — section "Bidang Usaha" di hub (#layanan).
// Setiap layanan merujuk ke kode KBLI di src/data/company.js (`kbli`), jadi
// yang tampil di website selalu sesuai NIB. Jangan tambah layanan yang tidak
// punya KBLI-nya di NIB.
//
// Urutan = "benang merah": dari perangkat di meja → server → aplikasi →
// pendampingan → kebutuhan kegiatan.
//
// Field:
//   id      slug unik
//   kbli    kode KBLI dari company.js
//   title   nama layanan                       { en, id }
//   desc    1 kalimat                          { en, id }
//   items   contoh yang bisa diadakan/dikerjakan [{ en, id }, ...]
//   href    opsional — tautan ke section lain (mis. '#produk'); tanpa href
//           tombolnya jadi "Minta penawaran" (email berisi subjek layanan)
//   image   ilustrasi = potongan frame dari video perusahaan
//           (public/images/services/<id>.jpg, 800×500, ~30 KB)
//   videoAt detik di video saat layanan ini dibahas — klik ilustrasi = putar dari situ

export const services = [
  {
    id: 'pengadaan-ti',
    image: '/images/services/pengadaan-ti.jpg',
    videoAt: 40,
    kbli: ['46511', '46512', '46523'],
    title: { en: 'IT & telecom procurement', id: 'Pengadaan TI & telekomunikasi' },
    desc: {
      en: 'Computers, peripherals, software licences and network gear for schools, campuses, offices and companies.',
      id: 'Komputer, perlengkapan, lisensi perangkat lunak, dan perangkat jaringan untuk sekolah, kampus, instansi, dan perusahaan.',
    },
    items: [
      { en: 'PCs, laptops & printers', id: 'PC, laptop & printer' },
      { en: 'Computer accessories & parts', id: 'Aksesori & suku cadang komputer' },
      { en: 'Software licences', id: 'Lisensi perangkat lunak' },
      { en: 'Routers, switches & access points', id: 'Router, switch & access point' },
    ],
  },
  {
    id: 'infrastruktur',
    image: '/images/services/infrastruktur.jpg',
    videoAt: 32,
    kbli: ['63102'],
    title: { en: 'Hosting & infrastructure', id: 'Hosting & infrastruktur' },
    desc: {
      en: 'Servers that keep systems online — the same infrastructure our own apps and Myst-Core run on.',
      id: 'Server yang menjaga sistem tetap online — infrastruktur yang sama tempat aplikasi kami dan Myst-Core berjalan.',
    },
    items: [
      { en: 'Web hosting & domains', id: 'Hosting web & domain' },
      { en: 'VPS & cloud servers', id: 'VPS & server cloud' },
      { en: 'Business email', id: 'Email instansi/perusahaan' },
      { en: 'AI gateway (Myst-Core)', id: 'Gateway AI (Myst-Core)' },
    ],
  },
  {
    id: 'aplikasi',
    image: '/images/services/aplikasi.jpg',
    videoAt: 4.7,
    kbli: ['58290', '62199'],
    title: { en: 'Apps & AI', id: 'Aplikasi & AI' },
    desc: {
      en: 'Our own published apps, plus custom information systems built around how your organisation works.',
      id: 'Aplikasi terbitan kami sendiri, plus sistem informasi khusus yang dibangun mengikuti cara kerja organisasi Anda.',
    },
    items: [
      { en: 'GuruPintar, SkripsiPintar, AsdosPintar…', id: 'GuruPintar, SkripsiPintar, AsdosPintar…' },
      { en: 'Custom information systems', id: 'Sistem informasi custom' },
      { en: 'AI features in existing systems', id: 'Integrasi AI ke sistem yang sudah ada' },
    ],
    href: '#produk',
  },
  {
    id: 'konsultansi',
    image: '/images/services/konsultansi.jpg',
    videoAt: 56,
    kbli: ['62209'],
    title: { en: 'IT consulting & facilities', id: 'Konsultansi & fasilitas TI' },
    desc: {
      en: 'Planning what to buy and build, then looking after the computer facilities once they are running.',
      id: 'Merencanakan apa yang perlu dibeli dan dibangun, lalu merawat fasilitas komputernya setelah berjalan.',
    },
    items: [
      { en: 'IT needs & budget planning', id: 'Perencanaan kebutuhan & anggaran TI' },
      { en: 'Digital & AI adoption', id: 'Transformasi digital & adopsi AI' },
      { en: 'Computer lab management', id: 'Pengelolaan lab & fasilitas komputer' },
    ],
  },
  {
    id: 'kegiatan',
    image: '/images/services/kegiatan.jpg',
    videoAt: 49.3,
    kbli: ['46902'],
    title: { en: 'Event & publication supplies', id: 'Perlengkapan kegiatan & publikasi' },
    desc: {
      en: 'Everything a seminar, workshop or launch needs on the table — sourced together with the rest of the order.',
      id: 'Kebutuhan seminar, workshop, atau peluncuran — diadakan sekaligus bersama pesanan lainnya.',
    },
    items: [
      { en: 'Seminar kits', id: 'Seminar kit' },
      { en: 'Institutional merchandise', id: 'Merchandise instansi' },
      { en: 'Office supplies', id: 'Alat tulis kantor' },
      { en: 'Banners & printed materials', id: 'Banner & materi publikasi cetak' },
    ],
  },
];

// Contoh benang merah — satu proyek yang menyentuh semua layanan di atas.
// `service` = id layanan; urutannya jadi langkah-langkah di strip contoh.
export const serviceStory = {
  title: { en: 'Example: a school goes digital', id: 'Contoh: sekolah yang go digital' },
  steps: [
    { service: 'pengadaan-ti', text: { en: 'Lab PCs, printers & Wi-Fi', id: 'PC lab, printer & Wi-Fi' } },
    { service: 'infrastruktur', text: { en: 'School website & email', id: 'Website & email sekolah' } },
    { service: 'aplikasi', text: { en: 'GuruPintar for the teachers', id: 'GuruPintar untuk para guru' } },
    { service: 'konsultansi', text: { en: 'Lab upkeep & support', id: 'Perawatan lab & pendampingan' } },
    { service: 'kegiatan', text: { en: 'Seminar kits for the launch', id: 'Seminar kit untuk sosialisasi' } },
  ],
};
