// File: data/video.js
// Video profil perusahaan — section #video di hub (VideoHub.jsx). Tombol hero dan
// ilustrasi tiap layanan juga memutar video ini dari detik tertentu (lihat
// `playVideoAt` di bawah dan field `videoAt` di services.js).
//
// File asli (77 MB) dikompres dengan ffmpeg; jangan commit file sumber yang besar:
//   ffmpeg -i Myst-Tech-V4.webm -c:v libvpx-vp9 -b:v 0 -crf 43 -row-mt 1 -deadline good \
//     -cpu-used 2 -pix_fmt yuv420p -c:a libopus -b:a 96k public/video/myst-tech-1080.webm
//   ffmpeg -i Myst-Tech-V4.webm -vf scale=-2:720 -c:v libx264 -preset slow -crf 28 \
//     -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 112k public/video/myst-tech-720.mp4
// Poster = frame logo di detik 3.8 (public/video/poster.jpg).
// Video hanya diunduh setelah pengunjung menekan play (preload="none").

export const companyVideo = {
  duration: 75, // detik
  poster: '/video/poster.jpg',
  // Urutan = urutan dicoba browser. Desktop lebar → WebM 1080p (13 MB);
  // selain itu (ponsel, iPhone lama tanpa WebM) → MP4 720p (8 MB).
  sources: [
    { src: '/video/myst-tech-1080.webm', type: 'video/webm', media: '(min-width: 1024px)' },
    { src: '/video/myst-tech-720.mp4', type: 'video/mp4' },
  ],
  chapters: [
    { at: 0, label: { en: 'Intro', id: 'Pembuka' } },
    { at: 4.7, label: { en: 'Custom systems', id: 'Sistem custom' } },
    { at: 16, label: { en: 'AI integration', id: 'Integrasi AI' } },
    { at: 32, label: { en: 'Infrastructure', id: 'Infrastruktur' } },
    { at: 40, label: { en: 'IT procurement', id: 'Pengadaan TI' } },
    { at: 49.3, label: { en: 'Supplies', id: 'Perlengkapan' } },
    { at: 56, label: { en: 'Consulting', id: 'Konsultansi' } },
    { at: 61.7, label: { en: 'Our apps', id: 'Aplikasi kami' } },
  ],
};

// "1:02" dari 62 detik
export const formatTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// Dari mana saja: gulir ke #video lalu putar dari detik `at`.
export const playVideoAt = (at = 0) => window.dispatchEvent(new CustomEvent('play-company-video', { detail: { at } }));
