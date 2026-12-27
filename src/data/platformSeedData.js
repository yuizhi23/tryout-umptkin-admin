// Data Awal Terpadu Platform INFO UMPTKIN 2027
// Seluruh item ini tersimpan di state/localStorage dan DAPAT DIATUR SENDIRI OLEH ADMIN.

export const INITIAL_SITE_SETTINGS = {
  brandName: 'INFO UMPTKIN 2027',
  brandSubtitle: 'Belajar, Berlatih, dan Raih Masa Depan',
  heroGreeting: 'Selamat Datang di INFO UMPTKIN 2027',
  heroSubtitle: 'Persiapkan dirimu dengan latihan terbaik untuk meraih kampus PTKIN impian!',
  adminWhatsApp: '6288247854631',
  adminWhatsAppDisplay: '0882-4785-4631',
  founderName: 'Lenny Agustin, S. Pd.',
  founderRole: 'Founder INFO UMPTKIN',
  instagram: '@info.umptkin',
  instagramSecondary: '@lennyagustin10',
  youtube: 'Lenny Agustin',
  enableMajorsMenu: true,
  defaultFreeRequirements:
    '1. Follow Instagram @info.umptkin & @lennyagustin10\n2. Bagikan info/poster ke minimal 3 grup belajar WhatsApp\n3. Kirim bukti screenshot ke WhatsApp Admin untuk menerima Kode Akses'
};

export const INITIAL_EXAM_PACKAGES = [
  // === 2. PAKET TRYOUT (A - E: Tryout 1 s.d. Tryout 5) ===
  {
    id: 'TO-1',
    code: 'A',
    category: 'tryout',
    name: 'Tryout 1 UMPTKIN 2027',
    description:
      'Simulasi CBT Standar SSE UMPTKIN 2027 Paket Perdana meliputi Penalaran Akademik, Penalaran Matematika, Literasi Membaca (Indonesia, Inggris, Arab), dan Literasi Ajaran Islam.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 70,
    isLocked: false, // Terbuka
    badge: 'Tersedia Sekarang',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Tryout 1 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin untuk mendapatkan Kode Akses.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*. Mohon info syarat & kode aksesnya Kak.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*. Mohon info pembayarannya Kak.',
    accessCode: 'TO1-2027',
    allowDirectDemo: true, // Memudahkan peserta/klien mencoba langsung atau pakai kode akses
    discussionPublished: true, // Admin yang atur sudah bisa dipublik atau belum
    rankingPublished: true, // Admin yang atur sudah bisa dilihat atau belum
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
    name: 'Tryout 2 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-2 pendalaman soal HOTS SSE UMPTKIN 2027 untuk mengukur peningkatan skor subtes.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 70,
    isLocked: true, // Coming Soon = Kunci
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Tryout 2 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
    name: 'Tryout 3 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-3 penguatan strategi manajemen waktu dan ketepatan analisis soal literasi.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 72,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Tryout 3 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 3 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 3 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
    name: 'Tryout 4 UMPTKIN 2027',
    description:
      'Paket latihan tahap ke-4 pemantapan kisi-kisi terbaru menjelang pendaftaran resmi PMB PTKIN 2027.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 72,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Tryout 4 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 4 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 4 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
    name: 'Tryout 5 UMPTKIN 2027',
    description:
      'Paket Tryout Akbar ke-5 evaluasi menyeluruh kesiapan akhir sebelum menghadapi ujian SSE UMPTKIN sesungguhnya.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 75,
    isLocked: true,
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Tryout 5 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 5 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Tryout 5 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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

  // === 4. PAKET SIMULASI (A - B: Simulasi 1 & Simulasi 2) ===
  {
    id: 'SIM-1',
    code: 'A',
    category: 'simulasi',
    name: 'Simulasi 1 UMPTKIN 2027',
    description:
      'Simulasi Nasional Real-Time SSE UMPTKIN 2027 Tahap 1 (Tersedia opsi Gratis bersyarat & Berbayar saat jadwal dibuka).',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 75,
    isLocked: true, // Coming Soon jadi kunci aja dulu
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Simulasi 1 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Simulasi 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Simulasi 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
    name: 'Simulasi 2 UMPTKIN 2027',
    description:
      'Simulasi Nasional Real-Time SSE UMPTKIN 2027 Tahap 2 (Gladi bersih ujian akhir menuju kampus PTKIN impian).',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 75,
    isLocked: true, // Coming Soon kunci
    badge: 'Coming Soon',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      'Follow IG @info.umptkin, share poster Simulasi 2 ke 3 grup WA pelajar, lalu kirim bukti ke WA Admin.',
    freeWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Simulasi 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin mendaftar *Simulasi 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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

// === 3. PAKET BIMBEL (Admin dapat menambahkan jadwal bertahap sendiri) ===
export const INITIAL_BIMBEL_PACKAGES = [
  {
    id: 'BMB-01',
    code: 'A',
    title: 'Bimbel Gratis UMPTKIN — 4 Januari',
    dateLabel: '4 Januari 2027',
    timeLabel: '19.30 WIB – Selesai (Live Zoom)',
    type: 'gratis', // 'gratis' | 'berbayar'
    price: 0,
    badge: 'Bimbel Gratis (Bersyarat)',
    status: 'Aktif', // 'Aktif' | 'Coming Soon' | 'Selesai'
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor PTKIN',
    topic: 'Bedah Strategi Lulus UMPTKIN 2027 & Latihan Penalaran Akademik',
    hasRequirement: true,
    requirements:
      'Follow IG @info.umptkin, share poster Bimbel Gratis 4 Januari ke 3 grup WA sekolah/belajar, lalu kirim bukti ke WA Admin.',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 4 Januari 2027 (Bersyarat)*. Mohon info syarat & link kelasnya Kak.'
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
      'Follow IG @info.umptkin, share poster Bimbel Gratis 18 Januari ke 3 grup WA sekolah/belajar, lalu kirim bukti ke WA Admin.',
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 18 Januari 2027 (Bersyarat)*. Mohon info syarat & link kelasnya Kak.'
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
    waMessage:
      'Assalamu’alaikum Kak Lenny, saya ingin daftar *Bimbel Berbayar Rp10.000 (Tanpa Syarat)*. Mohon info pembayaran & jadwal terdekatnya Kak.'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Pembukaan Tryout 1 UMPTKIN 2027 (Gratis & Berbayar 10K)',
    date: '27 Des 2026',
    category: 'Tryout',
    content:
      'Tryout 1 UMPTKIN 2027 resmi dibuka! Tersedia jalur Gratis (bersyarat via WA) dan jalur Berbayar Rp10.000 tanpa syarat.'
  },
  {
    id: 'ANN-02',
    title: 'Jadwal Bimbel Gratis 4 Januari & 18 Januari 2027',
    date: '27 Des 2026',
    category: 'Bimbel',
    content:
      'Segera amankan kuota kelas Live Zoom Bimbel Gratis tanggal 4 Januari dan 18 Januari melalui menu Paket Bimbel.'
  },
  {
    id: 'ANN-03',
    title: 'Tips Sukses Menghadapi 4 Subtes SSE UMPTKIN 2027',
    date: '25 Des 2026',
    category: 'Tips Belajar',
    content:
      'Pelajari ringkasan materi UMPTKIN (4 subtes) & SNBT-UTBK (7 subtes) serta ikuti Tes Bakat dan Minat untuk menentukan target prodi terbaikmu.'
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'TST-01',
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

// === 14. GRUP WHATSAPP (Admin bebas pilih: langsung link grup ATAU arahkan ke WA Admin) ===
export const INITIAL_WA_GROUPS = [
  {
    id: 'WAG-01',
    name: 'Grup Pejuang SPAN-PTKIN & UMPTKIN 2027',
    badge: 'Grup Utama Gratis',
    membersLabel: '1.850+ Anggota Aktif',
    description:
      'Update jadwal resmi PMB PTKIN 2027, diskusi soal harian, info tryout gratis, dan tanya jawab langsung bersama Kak Lenny.',
    joinMode: 'wa_admin', // 'wa_admin' (arahkan ke WA Admin) | 'direct_link' (langsung link grup)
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
      'Wadah berbagi rangkuman materi 7 subtes UTBK-SNBT, strategi memilih prodi, dan info seleksi nasional.',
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

export const INITIAL_USER_2027 = {
  id: 'USR-2027-001',
  name: 'Siti Aisyah Putri',
  email: 'aisyah.putri@siswa.id',
  phone: '0812-3456-7890',
  targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
  targetMajor: 'Pendidikan Agama Islam (PAI)',
  originSchool: 'MAN 1 Jakarta',
  studyDays: 12,
  avatar:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
  joinedDate: '2026-12-20'
};

export const INITIAL_RANKINGS_2027 = [
  { rank: 1, name: 'Ahmad Fauzan Al-Farisi', school: 'MAN Insan Cendekia Serpong', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 96.0, date: '2026-12-25' },
  { rank: 2, name: 'Nur Aini Azzahra', school: 'MAN 2 Kota Bandung', ptkin: 'UIN Sunan Gunung Djati Bandung', major: 'Hukum Ekonomi Syariah (Muamalah)', packageId: 'TO-1', score: 94.0, date: '2026-12-25' },
  { rank: 3, name: 'Rizky Pratama Hidayat', school: 'MAN 2 Kota Malang', ptkin: 'UIN Maulana Malik Ibrahim Malang', major: 'Teknik Informatika / Sistem Informasi', packageId: 'TO-1', score: 92.0, date: '2026-12-26' },
  { rank: 4, name: 'Siti Aisyah Putri', school: 'MAN 1 Jakarta', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 88.0, isCurrentUser: true, date: '2026-12-26' },
  { rank: 5, name: 'Muhammad Hadi Robbani', school: 'MAN 1 Medan', ptkin: 'UIN Sumatera Utara Medan', major: 'Ekonomi Syariah', packageId: 'TO-1', score: 86.0, date: '2026-12-26' },
  { rank: 6, name: 'Nabila Syakira', school: 'SMA Negeri 1 Yogyakarta', ptkin: 'UIN Sunan Kalijaga Yogyakarta', major: 'Psikologi Islam', packageId: 'TO-1', score: 84.0, date: '2026-12-26' },
  { rank: 7, name: 'Bilal Habibi', school: 'MA Negeri 1 Semarang', ptkin: 'UIN Walisongo Semarang', major: 'Ilmu Al-Qur’an dan Tafsir (IAT)', packageId: 'TO-1', score: 82.0, date: '2026-12-26' },
  { rank: 8, name: 'Hilya Nafisah', school: 'MAN 1 Palembang', ptkin: 'UIN Raden Fatah Palembang', major: 'Perbankan Syariah', packageId: 'TO-1', score: 80.0, date: '2026-12-27' },
  { rank: 9, name: 'Rafi Al-Ghifari', school: 'MAN 2 Padang', ptkin: 'UIN Imam Bonjol Padang', major: 'Komunikasi dan Penyiaran Islam (KPI)', packageId: 'TO-1', score: 78.0, date: '2026-12-27' },
  { rank: 10, name: 'Khansa Naura Zahira', school: 'MAN Kota Surabaya', ptkin: 'UIN Sunan Ampel Surabaya', major: 'Manajemen Pendidikan Islam (MPI)', packageId: 'TO-1', score: 76.0, date: '2026-12-27' }
];

export const INITIAL_STUDENTS_2027 = [
  {
    id: 'USR-2027-001',
    name: 'Siti Aisyah Putri',
    email: 'aisyah.putri@siswa.id',
    originSchool: 'MAN 1 Jakarta',
    targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
    targetMajor: 'Pendidikan Agama Islam (PAI)',
    phone: '0812-3456-7890',
    registeredDate: '2026-12-20',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 88.0
  },
  {
    id: 'USR-2027-002',
    name: 'Ahmad Fauzan Al-Farisi',
    email: 'ahmad.fauzan@siswa.id',
    originSchool: 'MAN Insan Cendekia Serpong',
    targetPTKIN: 'UIN Syarif Hidayatullah Jakarta',
    targetMajor: 'Pendidikan Agama Islam (PAI)',
    phone: '0813-9876-5432',
    registeredDate: '2026-12-21',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 96.0
  },
  {
    id: 'USR-2027-003',
    name: 'Nur Aini Azzahra',
    email: 'nur.aini@siswa.id',
    originSchool: 'MAN 2 Kota Bandung',
    targetPTKIN: 'UIN Sunan Gunung Djati Bandung',
    targetMajor: 'Hukum Ekonomi Syariah (Muamalah)',
    phone: '0857-1122-3344',
    registeredDate: '2026-12-22',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 94.0
  },
  {
    id: 'USR-2027-004',
    name: 'Rizky Pratama Hidayat',
    email: 'rizky.pratama@siswa.id',
    originSchool: 'MAN 2 Kota Malang',
    targetPTKIN: 'UIN Maulana Malik Ibrahim Malang',
    targetMajor: 'Teknik Informatika / Sistem Informasi',
    phone: '0821-4455-6677',
    registeredDate: '2026-12-23',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 92.0
  },
  {
    id: 'USR-2027-005',
    name: 'Muhammad Hadi Robbani',
    email: 'hadi.robbani@siswa.id',
    originSchool: 'MAN 1 Medan',
    targetPTKIN: 'UIN Sumatera Utara Medan',
    targetMajor: 'Ekonomi Syariah',
    phone: '0819-8877-6655',
    registeredDate: '2026-12-24',
    status: 'Aktif',
    unlockedPackages: ['TO-1'],
    totalTryout: 1,
    avgScore: 86.0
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
    packageName: 'Tryout 1 UMPTKIN 2027',
    completedAt: '26/12/2026, 14:20',
    totalQuestions: 50,
    correctCount: 44,
    incorrectCount: 6,
    emptyCount: 0,
    score: 88.0,
    passingScore: 70,
    isPassed: true,
    accuracy: 88,
    certificateSerial: 'CERT-UMPTKIN27-TO1-8804',
    subtestScores: {
      'Penalaran Akademik': { correct: 9, total: 10, score: 90 },
      'Penalaran Matematika': { correct: 8, total: 10, score: 80 },
      'Literasi Membaca': { correct: 13, total: 15, score: 87 },
      'Literasi Ajaran Islam': { correct: 14, total: 15, score: 93 }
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
  { id: 'TRX-27001', studentName: 'Ahmad Fauzan Al-Farisi', packageName: 'Tryout 1 UMPTKIN 2027 (Berbayar 10K)', amount: 10000, method: 'Konfirmasi WA / QRIS', date: '25/12/2026 14:15', status: 'Berhasil' },
  { id: 'TRX-27002', studentName: 'Nur Aini Azzahra', packageName: 'Bimbel Intensif Berbayar 10K', amount: 10000, method: 'Konfirmasi WA / Transfer', date: '25/12/2026 16:40', status: 'Berhasil' },
  { id: 'TRX-27003', studentName: 'Rizky Pratama Hidayat', packageName: 'Tryout 1 UMPTKIN 2027 (Gratis Bersyarat)', amount: 0, method: 'Verifikasi Syarat WA', date: '26/12/2026 09:20', status: 'Berhasil' },
  { id: 'TRX-27004', studentName: 'Siti Aisyah Putri', packageName: 'Tryout 1 UMPTKIN 2027 (Berbayar 10K)', amount: 10000, method: 'Konfirmasi WA / QRIS', date: '26/12/2026 13:10', status: 'Berhasil' },
  { id: 'TRX-27005', studentName: 'Muhammad Hadi Robbani', packageName: 'Bimbel Gratis UMPTKIN — 4 Januari', amount: 0, method: 'Verifikasi Syarat WA', date: '26/12/2026 19:05', status: 'Pending' }
];
