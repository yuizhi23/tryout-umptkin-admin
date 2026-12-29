// Data Awal Terpadu Platform INFO UMPTKIN 2027 (Skala Nilai 0 - 1.000)
import { AVATAR_HIJAB_EMERALD } from './islamicAvatars';

export const INITIAL_SITE_SETTINGS = {
  brandName: 'INFO UMPTKIN 2027',
  brandSubtitle: 'Belajar, Berlatih, dan Raih Masa Depan',
  heroGreeting: 'Selamat Datang di INFO UMPTKIN 2027',
  heroSubtitle: 'Persiapkan dirimu dengan latihan terbaik untuk meraih kampus PTN & PTKIN impian!',
  adminWhatsApp: '6288247854631',
  adminWhatsAppDisplay: '0882-4785-4631',
  founderName: 'Lenny Agustin, S. Pd.',
  founderRole: 'Founder INFO UMPTKIN',
  signatureDataUri: '', // Admin bisa upload atau gambar tanda tangan digital sendiri!
  instagram: '@info.umptkin',
  instagramSecondary: '@lennyagustin10',
  youtube: 'Lenny Agustin',
  enableMajorsMenu: true,
  freePageLimit: 5, // Halaman 1-5 Gratis di Rangkuman Materi, halaman 6+ muncul notif berbayar ke WA!
  ebookPrice: 45000,
  ebookWaMessage:
    'Assalamu’alaikum Kak Lenny, saya ingin membuka akses *Full PDF Rangkuman Materi Lengkap (Halaman 6 s.d. Selesai)*. Mohon info pembayarannya Kak.',
  defaultFreeRequirements:
    '1. Follow Instagram @info.umptkin & @lennyagustin10\n2. Bagikan poster resmi ke minimal 3 grup belajar WhatsApp\n3. Kirim bukti screenshot ke WhatsApp Admin untuk menerima Kode Akses',
  defaultPosterUrl: '' // Kosong = gunakan Poster Syarat visual bawaan yang rapi (atau Admin bisa upload poster JPG/PNG sendiri)
};

export const INITIAL_EXAM_PACKAGES = [
  // === 2. PAKET TRYOUT (Skala Skor 0 - 1.000) ===
  {
    id: 'TO-1',
    code: 'A',
    category: 'tryout',
    name: 'TRYOUT 1 UMPTKIN 2027',
    description:
      'Simulasi CBT Standar SSE UMPTKIN 2027 Paket Perdana meliputi Penalaran Akademik, Penalaran Matematika, Literasi Membaca (Indonesia, Inggris, Arab), dan Literasi Ajaran Islam.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700, // Skala 0 - 1.000
    isLocked: false,
    badge: 'Tersedia Sekarang',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow Instagram @info.umptkin & @lennyagustin10\n2. Share poster TRYOUT 1 UMPTKIN 2027 ke minimal 3 grup WA pelajar\n3. Kirim bukti screenshot ke WhatsApp Admin untuk mendapatkan Kode Akses ujian.',
    requirementPosterUrl: '', // Admin bisa upload gambar poster syarat khusus per paket!
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*. Saya siap mengirimkan bukti syaratnya Kak.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*. Mohon info pembayarannya Kak.',
    accessCode: 'TO1-2027',
    allowDirectDemo: true,
    discussionPublished: true,
    rankingPublished: true,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Januari – Juni 2027'
  },
  {
    id: 'TO-2',
    code: 'B',
    category: 'tryout',
    name: 'TRYOUT 2 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-2 pendalaman soal HOTS SSE UMPTKIN 2027 dengan penilaian skala 0–1.000.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster TRYOUT 2 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'TO2-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Segera Hadir (Coming Soon)'
  },
  {
    id: 'TO-3',
    code: 'C',
    category: 'tryout',
    name: 'TRYOUT 3 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-3 penguatan strategi manajemen waktu dan ketepatan analisis soal literasi.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster TRYOUT 3 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 3 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 3 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'TO3-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Segera Hadir (Coming Soon)'
  },
  {
    id: 'TO-4',
    code: 'D',
    category: 'tryout',
    name: 'TRYOUT 4 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-4 pemantapan kisi-kisi terbaru menjelang pendaftaran resmi PMB PTKIN 2027.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster TRYOUT 4 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 4 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 4 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'TO4-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Segera Hadir (Coming Soon)'
  },
  {
    id: 'TO-5',
    code: 'E',
    category: 'tryout',
    name: 'TRYOUT 5 UMPTKIN 2027',
    description:
      'Paket Tryout Akbar ke-5 evaluasi menyeluruh kesiapan akhir sebelum menghadapi ujian SSE UMPTKIN sesungguhnya.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster TRYOUT 5 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 5 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *TRYOUT 5 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'TO5-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Segera Hadir (Coming Soon)'
  },

  // === 4. PAKET SIMULASI (Skala Skor 0 - 1.000) ===
  {
    id: 'SIM-1',
    code: 'A',
    category: 'simulasi',
    name: 'SIMULASI 1 UMPTKIN 2027',
    description:
      'Simulasi Nasional Real-Time SSE UMPTKIN 2027 Tahap 1 dengan sistem skor standar 0–1.000 (opsi Gratis bersyarat & Berbayar).',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster SIMULASI 1 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *SIMULASI 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *SIMULASI 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'SIM1-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Coming Soon (Dikunci Admin)'
  },
  {
    id: 'SIM-2',
    code: 'B',
    category: 'simulasi',
    name: 'SIMULASI 2 UMPTKIN 2027',
    description:
      'Simulasi Nasional Real-Time SSE UMPTKIN 2027 Tahap 2 (Gladi bersih ujian akhir menuju kampus PTKIN impian).',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow IG @info.umptkin\n2. Share poster SIMULASI 2 UMPTKIN 2027 ke 3 grup WA pelajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *SIMULASI 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *SIMULASI 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
    accessCode: 'SIM2-2027',
    allowDirectDemo: false,
    discussionPublished: false,
    rankingPublished: false,
    certificateEnabled: true,
    subtests: [
      { name: 'Penalaran Akademik', count: 10 },
      { name: 'Penalaran Matematika', count: 10 },
      { name: 'Literasi Membaca', count: 15 },
      { name: 'Literasi Ajaran Islam', count: 15 }
    ],
    scheduleText: 'Coming Soon (Dikunci Admin)'
  }
];

export const INITIAL_BIMBEL_PACKAGES = [
  {
    id: 'BMB-01',
    code: 'A',
    title: 'Bimbel Gratis UMPTKIN — 4 Januari',
    dateLabel: '4 Januari 2027',
    timeLabel: '19.30 WIB – Selesai (Live Zoom)',
    type: 'gratis',
    price: 0,
    badge: 'Bimbel Gratis (Bersyarat)',
    status: 'Aktif',
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor PTKIN',
    topic: 'Bedah Strategi Lulus UMPTKIN 2027 & Latihan Penalaran Akademik',
    hasRequirement: true,
    requirements:
      '1. Follow IG @info.umptkin & @lennyagustin10\n2. Share poster Bimbel Gratis 4 Januari ke 3 grup WA sekolah/belajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 4 Januari 2027 (Bersyarat)*. Saya siap kirim bukti syaratnya Kak.'
  },
  {
    id: 'BMB-02',
    code: 'B',
    title: 'Bimbel Gratis UMPTKIN — 18 Januari',
    dateLabel: '18 Januari 2027',
    timeLabel: '19.30 WIB – Selesai (Live Zoom)',
    type: 'gratis',
    price: 0,
    badge: 'Bimbel Gratis (Bersyarat)',
    status: 'Aktif',
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor PTKIN',
    topic: 'Kupas Tuntas Literasi Membaca (Bahasa Arab & Inggris) & Ajaran Islam',
    hasRequirement: true,
    requirements:
      '1. Follow IG @info.umptkin & @lennyagustin10\n2. Share poster Bimbel Gratis 18 Januari ke 3 grup WA sekolah/belajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 18 Januari 2027 (Bersyarat)*. Saya siap kirim bukti syaratnya Kak.'
  },
  {
    id: 'BMB-03',
    code: 'C',
    title: 'Bimbel Intensif Berbayar 10K',
    dateLabel: 'Jadwal Rutin Bertahap (Januari – Juni 2027)',
    timeLabel: '19.30 WIB (Live Zoom + Rekaman + Modul PDF)',
    type: 'berbayar',
    price: 10000,
    badge: 'Cuma Rp10.000 Tanpa Syarat',
    status: 'Aktif',
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor PTKIN',
    topic: 'Pendampingan Intensif Semua Subtes SSE UMPTKIN 2027 + Pembahasan Soal HOTS',
    hasRequirement: false,
    requirements: 'Tanpa syarat share poster — langsung daftar cepat Rp10.000 melalui WhatsApp Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Berbayar Rp10.000 (Tanpa Syarat)*. Mohon info pembayaran & jadwal terdekatnya Kak.'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Pembukaan TRYOUT 1 UMPTKIN 2027 (Gratis & Berbayar 10K)',
    date: '29 Des 2026',
    category: 'Tryout',
    content:
      'TRYOUT 1 UMPTKIN 2027 resmi dibuka dengan sistem penilaian standar skala 0–1.000! Tersedia jalur Gratis (bersyarat via WA) dan jalur Berbayar Rp10.000 tanpa syarat. Klik menu Paket Tryout untuk mulai mendaftar dan mengerjakan.'
  },
  {
    id: 'ANN-02',
    title: 'Jadwal Bimbel Gratis 4 Januari & 18 Januari 2027',
    date: '28 Des 2026',
    category: 'Bimbel',
    content:
      'Segera amankan kuota kelas Live Zoom Bimbel Gratis tanggal 4 Januari dan 18 Januari melalui menu Paket Bimbel. Jangan lupa cek poster syarat pendaftaran pada masing-masing sesi.'
  },
  {
    id: 'ANN-03',
    title: 'Direktori Lengkap 125 PTN (8.307 Jurusan) & 59 PTKIN (1.392 Jurusan)',
    date: '27 Des 2026',
    category: 'Fitur Baru',
    content:
      'Kini kamu bisa mencari dan memilih target kampus impian dari seluruh 125 PTN dan 59 PTKIN se-Indonesia, serta membaca Rangkuman Materi E-Book (Halaman 1–5 Gratis).'
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'TST-01',
    authorId: 'SEED-1',
    name: 'Siti Nurhaliza Azzahra',
    school: 'MAN Insan Cendekia',
    acceptedAt: 'UIN Syarif Hidayatullah Jakarta — Pendidikan Agama Islam',
    year: 'Alumni Lolos PTKIN',
    rating: 5,
    quote:
      'Alhamdulillah terbantu banget ikut bimbel dan tryout bareng Kak Lenny di @info.umptkin! Pola soalnya mirip banget sama ujian SSE aslinya, pembahasannya mudah dipahami.',
    approved: true
  },
  {
    id: 'TST-02',
    authorId: 'SEED-2',
    name: 'Muhammad Rizky Pratama',
    school: 'MAN 2 Kota Malang',
    acceptedAt: 'UIN Maulana Malik Ibrahim Malang — Teknik Informatika',
    year: 'Alumni Lolos PTKIN',
    rating: 5,
    quote:
      'Dari awalnya bingung soal Bahasa Arab dan Penalaran Matematika, setelah rutin latihan tryout dan ikut kelas 10K jadi jauh lebih pede dan lolos pilihan pertama!',
    approved: true
  },
  {
    id: 'TST-03',
    authorId: 'SEED-3',
    name: 'Fatimah Az-Zahra',
    school: 'MA Al-Azhar',
    acceptedAt: 'UIN Sunan Kalijaga Yogyakarta — Komunikasi & Penyiaran Islam',
    year: 'Alumni Lolos PTKIN',
    rating: 5,
    quote:
      'Grup belajar WA-nya aktif banget berbagi info resmi dan latihan soal harian. Mentornya ramah dan sabar banget membimbing sampai hari H ujian.',
    approved: true
  },
  {
    id: 'TST-04',
    authorId: 'SEED-4',
    name: 'Zaidan Al-Farisi',
    school: 'SMA IT Nurul Fikri',
    acceptedAt: 'UIN Sunan Gunung Djati Bandung — Hukum Ekonomi Syariah',
    year: 'Alumni Lolos PTKIN',
    rating: 5,
    quote:
      'Harga tryout dan bimbelnya super terjangkau buat pelajar, bahkan ada jalur gratisnya juga. Rekomendasi nomor satu buat pejuang PTKIN!',
    approved: true
  }
];

export const INITIAL_WA_GROUPS = [
  {
    id: 'WAG-01',
    name: 'Grup Pejuang SPAN-PTKIN & UMPTKIN 2027',
    badge: 'Grup Utama Gratis',
    membersLabel: '1.850+ Anggota Aktif',
    description:
      'Update jadwal resmi PMB PTKIN 2027, diskusi soal harian, info tryout gratis, dan tanya jawab langsung bersama Kak Lenny.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Pejuang UMPTKIN 2027*. Mohon izin minta link grupnya Kak.',
    posterKey: 'span-umptkin',
    isActive: true
  },
  {
    id: 'WAG-02',
    name: 'Grup Diskusi SNBP & SNBT - UTBK 2027',
    badge: 'Komunitas Belajar',
    membersLabel: '1.420+ Anggota Aktif',
    description:
      'Wadah berbagi rangkuman materi 7 subtes UTBK-SNBT, strategi memilih prodi PTN, dan info seleksi nasional.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Diskusi SNBP & SNBT 2027*.',
    posterKey: 'snbp-snbt',
    isActive: true
  },
  {
    id: 'WAG-03',
    name: 'Grup Info Beasiswa & KIP Kuliah 2027',
    badge: 'Info Beasiswa',
    membersLabel: '1.200+ Anggota Aktif',
    description:
      'Panduan lengkap pemberkasan KIP Kuliah Kemenag & Kemendiktisaintek agar kuliah gratis sampai lulus.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Info KIP Kuliah 2027*.',
    posterKey: 'kip-kuliah',
    isActive: true
  },
  {
    id: 'WAG-04',
    name: 'Grup Pejuang Kampus Impian Nasional 2027',
    badge: 'Terbuka Se-Indonesia',
    membersLabel: '1.600+ Anggota Aktif',
    description:
      'Komunitas motivasi belajar harian, teman seperjuangan lintas provinsi, dan info webinar persiapan kuliah.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Pejuang Kampus Impian 2027*.',
    posterKey: 'pejuang-ptn',
    isActive: true
  }
];

// === 19. MENU GALERI BIMBEL (Mendukung Foto & Video, dikelola Admin) ===
export const INITIAL_GALLERY_ITEMS = [
  {
    id: 'GAL-01',
    type: 'photo', // 'photo' | 'video'
    title: 'Suasana Kelas Interaktif Live Zoom Bimbel UMPTKIN',
    caption: 'Sesi pembahasan soal interaktif malam hari bersama Kak Lenny Agustin, S. Pd. dan ratusan peserta aktif.',
    assetKey: 'bimbel-zoom',
    mediaUrl: '',
    date: 'Dokumentasi Kelas'
  },
  {
    id: 'GAL-02',
    type: 'photo',
    title: 'Lebih dari 1.000+ Murid Telah Bergabung Bersama INFO UMPTKIN',
    caption: 'Antusiasme peserta bimbingan intensif dari berbagai SMA, MA, dan Pondok Pesantren se-Indonesia.',
    assetKey: 'bimbel-1000-murid',
    mediaUrl: '',
    date: 'Dokumentasi Bimbel'
  },
  {
    id: 'GAL-03',
    type: 'photo',
    title: 'Fasilitas Lengkap & Modul Belajar Eksklusif Peserta Bimbel',
    caption: 'Peserta mendapatkan akses Live Zoom, rekaman ulang kelas, bank soal prediktif, dan pendampingan memilih jurusan.',
    assetKey: 'bimbel-dapat-apa',
    mediaUrl: '',
    date: 'Fasilitas Bimbel'
  },
  {
    id: 'GAL-04',
    type: 'photo',
    title: 'Rincian Cakupan Materi Kelas Intensif PTKIN',
    caption: 'Kupas tuntas Penalaran Akademik, Matematika, Literasi Bahasa Indonesia, Inggris, Bahasa Arab, & Ajaran Islam.',
    assetKey: 'bimbel-materi',
    mediaUrl: '',
    date: 'Kurikulum Bimbel'
  },
  {
    id: 'GAL-05',
    type: 'photo',
    title: 'Alumni Bimbel Lolos di Berbagai Kampus PTKIN Impian',
    caption: 'Jejak kelulusan alumni bimbingan di UIN Jakarta, UIN Sunan Kalijaga, UIN Malang, UIN Bandung, dan PTKIN lainnya.',
    assetKey: 'bimbel-hero-alumni',
    mediaUrl: '',
    date: 'Galeri Alumni'
  }
];

export const INITIAL_USER_2027 = {
  id: 'USR-2027-001',
  name: 'Siti Aisyah Putri',
  email: 'aisyah.putri@siswa.id',
  password: 'aisyah123',
  phone: '0812-3456-7890',
  targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
  targetMajor: 'Pendidikan Agama Islam (PAI)',
  originSchool: 'MAN 1 Jakarta',
  studyDays: 12,
  avatar: AVATAR_HIJAB_EMERALD,
  joinedDate: '2026-12-20'
};

// Skala Nilai 0 - 1.000 (Tanpa hardcoded isCurrentUser agar akun baru seperti Zahra TIDAK tertukar dengan Siti Aisyah!)
export const INITIAL_RANKINGS_2027 = [
  { rank: 1, studentId: 'USR-2027-002', name: 'Ahmad Fauzan Al-Farisi', school: 'MAN Insan Cendekia Serpong', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 960, date: '2026-12-25' },
  { rank: 2, studentId: 'USR-2027-003', name: 'Nur Aini Azzahra', school: 'MAN 2 Kota Bandung', ptkin: 'UIN Sunan Gunung Djati Bandung', major: 'Hukum Ekonomi Syariah (Muamalah)', packageId: 'TO-1', score: 940, date: '2026-12-25' },
  { rank: 3, studentId: 'USR-2027-004', name: 'Rizky Pratama Hidayat', school: 'MAN 2 Kota Malang', ptkin: 'UIN Maulana Malik Ibrahim Malang', major: 'Teknik Informatika / Sistem Informasi', packageId: 'TO-1', score: 920, date: '2026-12-26' },
  { rank: 4, studentId: 'USR-2027-001', name: 'Siti Aisyah Putri', school: 'MAN 1 Jakarta', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 880, date: '2026-12-26' },
  { rank: 5, studentId: 'USR-2027-005', name: 'Muhammad Hadi Robbani', school: 'MAN 1 Medan', ptkin: 'UIN Sumatera Utara Medan', major: 'Ekonomi Syariah', packageId: 'TO-1', score: 860, date: '2026-12-26' },
  { rank: 6, studentId: 'USR-2027-006', name: 'Nabila Syakira', school: 'SMA Negeri 1 Yogyakarta', ptkin: 'UIN Sunan Kalijaga Yogyakarta', major: 'Psikologi Islam', packageId: 'TO-1', score: 840, date: '2026-12-26' },
  { rank: 7, studentId: 'USR-2027-007', name: 'Bilal Habibi', school: 'MA Negeri 1 Semarang', ptkin: 'UIN Walisongo Semarang', major: 'Ilmu Al-Qur’an dan Tafsir (IAT)', packageId: 'TO-1', score: 820, date: '2026-12-26' },
  { rank: 8, studentId: 'USR-2027-008', name: 'Hilya Nafisah', school: 'MAN 1 Palembang', ptkin: 'UIN Raden Fatah Palembang', major: 'Perbankan Syariah', packageId: 'TO-1', score: 800, date: '2026-12-27' },
  { rank: 9, studentId: 'USR-2027-009', name: 'Rafi Al-Ghifari', school: 'MAN 2 Padang', ptkin: 'UIN Imam Bonjol Padang', major: 'Komunikasi dan Penyiaran Islam (KPI)', packageId: 'TO-1', score: 780, date: '2026-12-27' },
  { rank: 10, studentId: 'USR-2027-010', name: 'Khansa Naura Zahira', school: 'MAN Kota Surabaya', ptkin: 'UIN Sunan Ampel Surabaya', major: 'Manajemen Pendidikan Islam (MPI)', packageId: 'TO-1', score: 760, date: '2026-12-27' }
];

export const INITIAL_STUDENTS_2027 = [
  {
    id: 'USR-2027-001',
    name: 'Siti Aisyah Putri',
    email: 'aisyah.putri@siswa.id',
    password: 'aisyah123',
    originSchool: 'MAN 1 Jakarta',
    targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
    targetMajor: 'Pendidikan Agama Islam (PAI)',
    phone: '0812-3456-7890',
    registeredDate: '2026-12-20',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 880
  },
  {
    id: 'USR-2027-002',
    name: 'Ahmad Fauzan Al-Farisi',
    email: 'ahmad.fauzan@siswa.id',
    password: 'siswa123',
    originSchool: 'MAN Insan Cendekia Serpong',
    targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
    targetMajor: 'Pendidikan Agama Islam (PAI)',
    phone: '0813-9876-5432',
    registeredDate: '2026-12-21',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 960
  },
  {
    id: 'USR-2027-003',
    name: 'Nur Aini Azzahra',
    email: 'nur.aini@siswa.id',
    password: 'siswa123',
    originSchool: 'MAN 2 Kota Bandung',
    targetPTKIN: 'UIN Sunan Gunung Djati Bandung',
    targetMajor: 'Hukum Ekonomi Syariah (Muamalah)',
    phone: '0857-1122-3344',
    registeredDate: '2026-12-22',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 940
  },
  {
    id: 'USR-2027-004',
    name: 'Rizky Pratama Hidayat',
    email: 'rizky.pratama@siswa.id',
    password: 'siswa123',
    originSchool: 'MAN 2 Kota Malang',
    targetPTKIN: 'UIN Maulana Malik Ibrahim Malang',
    targetMajor: 'Teknik Informatika / Sistem Informasi',
    phone: '0821-4455-6677',
    registeredDate: '2026-12-23',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 920
  },
  {
    id: 'USR-2027-005',
    name: 'Muhammad Hadi Robbani',
    email: 'hadi.robbani@siswa.id',
    password: 'siswa123',
    originSchool: 'MAN 1 Medan',
    targetPTKIN: 'UIN Sumatera Utara Medan',
    targetMajor: 'Ekonomi Syariah',
    phone: '0819-8877-6655',
    registeredDate: '2026-12-24',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 860
  }
];

export const INITIAL_EXAM_HISTORY_2027 = [
  {
    id: 'HIST-2027-01',
    studentId: 'USR-2027-001',
    studentName: 'Siti Aisyah Putri',
    studentSchool: 'MAN 1 Jakarta',
    targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
    targetMajor: 'Pendidikan Agama Islam (PAI)',
    packageId: 'TO-1',
    packageName: 'TRYOUT 1 UMPTKIN 2027',
    completedAt: '26/12/2026, 14:20',
    totalQuestions: 50,
    correctCount: 44,
    incorrectCount: 6,
    emptyCount: 0,
    score: 880, // Skala 0 - 1.000
    passingScore: 700,
    isPassed: true,
    accuracy: 88,
    certificateSerial: 'CERT-UMPTKIN27-TO1-8804',
    subtestScores: {
      'Penalaran Akademik': { correct: 9, total: 10, score: 900 },
      'Penalaran Matematika': { correct: 8, total: 10, score: 800 },
      'Literasi Membaca': { correct: 13, total: 15, score: 867 },
      'Literasi Ajaran Islam': { correct: 14, total: 15, score: 933 }
    },
    answers: {
      'TO1-01': 'B', 'TO1-02': 'D', 'TO1-03': 'B', 'TO1-04': 'A', 'TO1-05': 'C',
      'TO1-06': 'C', 'TO1-07': 'B', 'TO1-08': 'D', 'TO1-09': 'B', 'TO1-10': 'A',
      'TO1-11': 'C', 'TO1-12': 'D', 'TO1-13': 'C', 'TO1-14': 'C', 'TO1-15': 'C',
      'TO1-16': 'D', 'TO1-17': 'C', 'TO1-18': 'C', 'TO1-19': 'C', 'TO1-20': 'C',
      'TO1-21': 'B', 'TO1-22': 'B', 'TO1-23': 'C', 'TO1-24': 'C', 'TO1-25': 'B',
      'TO1-26': 'C', 'TO1-27': 'A', 'TO1-28': 'B', 'TO1-29': 'B', 'TO1-30': 'A',
      'TO1-31': 'C', 'TO1-32': 'B', 'TO1-33': 'A', 'TO1-34': 'C', 'TO1-35': 'A',
      'TO1-36': 'C', 'TO1-37': 'C', 'TO1-38': 'B', 'TO1-39': 'B', 'TO1-40': 'B',
      'TO1-41': 'C', 'TO1-42': 'B', 'TO1-43': 'C', 'TO1-44': 'C', 'TO1-45': 'B',
      'TO1-46': 'B', 'TO1-47': 'B', 'TO1-48': 'D', 'TO1-49': 'C', 'TO1-50': 'A'
    }
  }
];

export const INITIAL_TRANSACTIONS_2027 = [
  { id: 'TRX-27001', studentName: 'Ahmad Fauzan Al-Farisi', packageName: 'TRYOUT 1 UMPTKIN 2027 (Berbayar 10K)', amount: 10000, method: 'Konfirmasi WA / QRIS', date: '25/12/2026 14:15', status: 'Berhasil' },
  { id: 'TRX-27002', studentName: 'Nur Aini Azzahra', packageName: 'Bimbel Intensif Berbayar 10K', amount: 10000, method: 'Konfirmasi WA / Transfer', date: '25/12/2026 16:40', status: 'Berhasil' },
  { id: 'TRX-27003', studentName: 'Rizky Pratama Hidayat', packageName: 'TRYOUT 1 UMPTKIN 2027 (Gratis Bersyarat)', amount: 0, method: 'Verifikasi Syarat WA', date: '26/12/2026 09:20', status: 'Berhasil' },
  { id: 'TRX-27004', studentName: 'Siti Aisyah Putri', packageName: 'TRYOUT 1 UMPTKIN 2027 (Berbayar 10K)', amount: 10000, method: 'Konfirmasi WA / QRIS', date: '26/12/2026 13:10', status: 'Berhasil' },
  { id: 'TRX-27005', studentName: 'Muhammad Hadi Robbani', packageName: 'Bimbel Gratis UMPTKIN — 4 Januari', amount: 0, method: 'Verifikasi Syarat WA', date: '26/12/2026 19:05', status: 'Pending' }
];
