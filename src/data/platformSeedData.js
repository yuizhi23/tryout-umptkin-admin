// Data Awal Terpadu Platform INFO UMPTKIN 2027 (Skala Nilai 0 - 1.000, Umum PTN & PTKIN)
import { AVATAR_HIJAB_EMERALD } from './islamicAvatars';

export const DEFAULT_CERTIFICATE_CONFIG = {
  // Warna Sertifikat (Admin bisa ubah bebas)
  primaryColor: '#065F46', // Warna bingkai utama & aksen header
  accentColor: '#D97706', // Warna ornamen emas & medali
  paperColor: '#FAFDF9', // Warna kertas dasar sertifikat
  nameColor: '#064E3B', // Warna nama peserta
  // Tulisan Sertifikat (Admin bisa edit seluruh teks)
  topHeader1: 'LEMBAGA SIMULASI & BIMBINGAN SELEKSI PTN / PTKIN',
  topHeader2: 'COMPUTER-BASED TEST • EVALUASI AKADEMIK NASIONAL',
  mainTitle: 'SERTIFIKAT PENCAPAIAN',
  recipientIntro: 'Diberikan secara resmi sebagai bukti capaian evaluasi akademik kepada:',
  campusLabel: 'TARGET KAMPUS PILIHAN',
  majorLabel: 'TARGET PROGRAM STUDI / JURUSAN',
  completionPrefix: 'Telah menuntaskan ujian',
  sealTopText: '★ OFFICIAL ★',
  sealMainText: 'VERIFIED',
  sealBottomText: 'CBT 2027',
  signIntro: 'Disahkan secara resmi oleh,',
  verificationTitle: 'VERIFIKASI KEASLIAN DIGITAL',
  verificationLine1: 'Nama, skor, & peringkat dikunci otomatis',
  verificationLine2: 'oleh sistem CBT untuk mencegah pemalsuan.',
  // Gambar Sertifikat (Admin bisa upload sendiri)
  customBackgroundUrl: '',
  customLogoUrl: '',
  customStampUrl: '',
  showStamp: true,
  showWatermark: true
};

export const INITIAL_SITE_SETTINGS = {
  brandName: 'INFO UMPTKIN 2027',
  brandSubtitle: 'Belajar, Berlatih, dan Raih Kampus Impian',
  heroGreeting: 'Selamat Datang di INFO UMPTKIN 2027',
  heroSubtitle: 'Persiapkan dirimu dengan latihan terbaik untuk meraih kampus PTN & PTKIN impian!',
  // Revisi #7: Ilustrasi Masjid diganti Kampus Nasional Umum + Admin bisa ganti/upload gambar sendiri
  bannerTheme: 'campus', // 'campus' | 'graduation' | 'custom' | 'none'
  bannerImageUrl: '',
  adminWhatsApp: '6288247854631',
  adminWhatsAppDisplay: '0882-4785-4631',
  founderName: 'Lenny Agustin, S. Pd.',
  founderRole: 'Founder INFO UMPTKIN',
  signatureDataUri: '',
  certificateConfig: DEFAULT_CERTIFICATE_CONFIG,
  instagram: '@info.umptkin',
  instagramSecondary: '@lennyagustin10',
  youtube: 'Lenny Agustin',
  enableMajorsMenu: true,
  freePageLimit: 5,
  ebookFullPrice: 'Rp15.000',
  ebookPrice: 15000,
  ebookWaMessage:
    'Halo Kak Lenny, saya ingin membuka akses *Full PDF Rangkuman Materi Lengkap (Halaman 6 s.d. Selesai)*. Mohon info pembayarannya Kak.',
  defaultFreeRequirements:
    '1. Follow Instagram @info.umptkin & @lennyagustin10\n2. Bagikan poster resmi ke minimal 3 grup belajar WhatsApp\n3. Kirim bukti screenshot ke WhatsApp Admin untuk menerima Kode Akses',
  defaultPosterUrl: ''
};

export const INITIAL_EXAM_PACKAGES = [
  // === 2. PAKET TRYOUT (Skala Skor 0 - 1.000) ===
  // Revisi #4: allowDirectDemo: false agar Tryout 1 TIDAK langsung bisa dikerjakan sebelum peserta kirim bukti syarat di WA atau bayar!
  {
    id: 'TO-1',
    code: 'A',
    category: 'tryout',
    name: 'TRYOUT 1 UMPTKIN 2027',
    description:
      'Simulasi CBT Standar Nasional Paket Perdana meliputi Penalaran Akademik, Penalaran Matematika, Literasi Membaca, dan Literasi Keislaman/Umum. Wajib konfirmasi syarat Gratis atau Berbayar 10K ke WA Admin untuk membuka akses ujian.',
    questionCount: 50,
    durationMinutes: 100,
    passingScore: 700,
    isLocked: false,
    badge: 'Tersedia Sekarang',
    hasFreeOption: true,
    freeLabel: 'Daftar Gratis (Bersyarat via WA)',
    freeRequirements:
      '1. Follow Instagram @info.umptkin & @lennyagustin10\n2. Share poster TRYOUT 1 UMPTKIN 2027 ke minimal 3 grup WA pelajar\n3. Kirim bukti screenshot ke WhatsApp Admin untuk mendapatkan Kode Akses atau pembukaan akses akun.',
    requirementPosterUrl: '',
    freeWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*. Saya siap mengirimkan bukti syaratnya untuk mendapatkan Kode Akses ujian Kak.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*. Mohon info pembayaran & Kode Aksesnya Kak.',
    accessCode: 'TO1-2027',
    allowDirectDemo: false, // WAJIB verifikasi WA / Kode Akses / Dibukakan Admin dulu!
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
      'Paket latihan tahap ke-2 pendalaman soal HOTS dengan penilaian skala 0–1.000.',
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
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 3 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 3 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
      'Paket latihan tahap ke-4 pemantapan kisi-kisi terbaru menjelang pendaftaran resmi seleksi kampus 2027.',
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
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 4 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 4 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
      'Paket Tryout Akbar ke-5 evaluasi menyeluruh kesiapan akhir sebelum menghadapi ujian sesungguhnya.',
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
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 5 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Jalur Cepat Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *TRYOUT 5 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
      'Simulasi Nasional Real-Time Tahap 1 dengan sistem skor standar 0–1.000 (opsi Gratis bersyarat & Berbayar).',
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
      'Halo Kak Lenny, saya ingin mendaftar *SIMULASI 1 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *SIMULASI 1 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
      'Simulasi Nasional Real-Time Tahap 2 (Gladi bersih ujian akhir menuju kampus impian).',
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
      'Halo Kak Lenny, saya ingin mendaftar *SIMULASI 2 UMPTKIN 2027 jalur GRATIS (Bersyarat)*.',
    hasPaidOption: true,
    paidPrice: 10000,
    paidLabel: 'Daftar Berbayar Rp10.000 (Tanpa Syarat)',
    paidWaMessage:
      'Halo Kak Lenny, saya ingin mendaftar *SIMULASI 2 UMPTKIN 2027 jalur BERBAYAR Rp10.000 (Tanpa Syarat)*.',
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
    title: 'Bimbel Gratis — 4 Januari',
    dateLabel: '4 Januari 2027',
    timeLabel: '19.30 WIB – Selesai (Live Zoom)',
    type: 'gratis',
    price: 0,
    badge: 'Bimbel Gratis (Bersyarat)',
    status: 'Aktif',
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor Nasional',
    topic: 'Bedah Strategi Lulus Seleksi Kampus 2027 & Latihan Penalaran Akademik',
    hasRequirement: true,
    requirements:
      '1. Follow IG @info.umptkin & @lennyagustin10\n2. Share poster Bimbel Gratis 4 Januari ke 3 grup WA sekolah/belajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Halo Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 4 Januari 2027 (Bersyarat)*. Saya siap kirim bukti syaratnya Kak.'
  },
  {
    id: 'BMB-02',
    code: 'B',
    title: 'Bimbel Gratis — 18 Januari',
    dateLabel: '18 Januari 2027',
    timeLabel: '19.30 WIB – Selesai (Live Zoom)',
    type: 'gratis',
    price: 0,
    badge: 'Bimbel Gratis (Bersyarat)',
    status: 'Aktif',
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor Nasional',
    topic: 'Kupas Tuntas Literasi Membaca & Penalaran Kuantitatif',
    hasRequirement: true,
    requirements:
      '1. Follow IG @info.umptkin & @lennyagustin10\n2. Share poster Bimbel Gratis 18 Januari ke 3 grup WA sekolah/belajar\n3. Kirim bukti screenshot ke WA Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Halo Kak Lenny, saya ingin daftar *Bimbel Gratis tgl 18 Januari 2027 (Bersyarat)*. Saya siap kirim bukti syaratnya Kak.'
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
    mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor Nasional',
    topic: 'Pendampingan Intensif Semua Subtes 2027 + Pembahasan Soal HOTS',
    hasRequirement: false,
    requirements: 'Tanpa syarat share poster — langsung daftar cepat Rp10.000 melalui WhatsApp Admin.',
    requirementPosterUrl: '',
    waMessage:
      'Halo Kak Lenny, saya ingin daftar *Bimbel Berbayar Rp10.000 (Tanpa Syarat)*. Mohon info pembayaran & jadwal terdekatnya Kak.'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Pembukaan TRYOUT 1 2027 (Gratis Bersyarat & Berbayar 10K)',
    date: '01 Jan 2027',
    category: 'Tryout',
    content:
      'TRYOUT 1 resmi dibuka dengan sistem penilaian skala 0–1.000! Silakan pilih jalur Gratis (kirim bukti syarat ke WA Admin) atau Berbayar Rp10.000 tanpa syarat untuk menerima Kode Akses pembuka ujian.'
  },
  {
    id: 'ANN-02',
    title: 'Jadwal Bimbel Gratis 4 Januari & 18 Januari 2027',
    date: '30 Des 2026',
    category: 'Bimbel',
    content:
      'Segera amankan kuota kelas Live Zoom Bimbel Gratis tanggal 4 Januari dan 18 Januari melalui menu Paket Bimbel.'
  },
  {
    id: 'ANN-03',
    title: 'Direktori Lengkap 125 PTN (8.307 Jurusan) & 59 PTKIN (1.392 Jurusan)',
    date: '29 Des 2026',
    category: 'Fitur Baru',
    content:
      'Kini kamu bisa mengikuti Tes Bakat & Minat komprehensif seluruh rumpun jurusan PTN & PTKIN, serta membaca Rangkuman Materi PDF (Halaman 1–5 Gratis).'
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'TST-01',
    authorId: 'SEED-1',
    name: 'Siti Nurhaliza Azzahra',
    school: 'MAN Insan Cendekia',
    acceptedAt: 'UIN Syarif Hidayatullah Jakarta — Pendidikan Agama Islam',
    year: 'Alumni Lolos',
    rating: 5,
    quote:
      'Alhamdulillah terbantu banget ikut bimbel dan tryout bareng Kak Lenny! Pola soalnya mirip banget sama ujian aslinya, pembahasannya mudah dipahami.',
    approved: true
  },
  {
    id: 'TST-02',
    authorId: 'SEED-2',
    name: 'Muhammad Rizky Pratama',
    school: 'SMA Negeri 2 Malang',
    acceptedAt: 'Universitas Brawijaya — Teknik Informatika',
    year: 'Alumni Lolos',
    rating: 5,
    quote:
      'Setelah rutin latihan tryout dan ikut kelas intensif 10K jadi jauh lebih pede menghadapi penalaran matematika dan lolos pilihan pertama!',
    approved: true
  },
  {
    id: 'TST-03',
    authorId: 'SEED-3',
    name: 'Fatimah Az-Zahra',
    school: 'MA Al-Azhar',
    acceptedAt: 'UIN Sunan Kalijaga Yogyakarta — Ilmu Komunikasi',
    year: 'Alumni Lolos',
    rating: 5,
    quote:
      'Grup belajar WA-nya aktif banget berbagi info resmi PTN & PTKIN serta latihan soal harian. Mentornya ramah dan sabar banget membimbing.',
    approved: true
  },
  {
    id: 'TST-04',
    authorId: 'SEED-4',
    name: 'Zaidan Al-Farisi',
    school: 'SMA Negeri 1 Bandung',
    acceptedAt: 'Universitas Padjadjaran — Ilmu Hukum',
    year: 'Alumni Lolos',
    rating: 5,
    quote:
      'Harga tryout dan bimbelnya super terjangkau buat pelajar, bahkan ada jalur gratisnya juga. Rekomendasi nomor satu buat pejuang kampus impian!',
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
      'Halo Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Pejuang UMPTKIN 2027*. Mohon izin minta link grupnya Kak.',
    posterKey: 'span-umptkin',
    posterUrl: '', // Revisi #9: Admin bisa upload/ganti gambar poster grup sendiri!
    isActive: true
  },
  {
    id: 'WAG-02',
    name: 'Grup Diskusi SNBP & SNBT - UTBK 2027',
    badge: 'Komunitas Belajar PTN',
    membersLabel: '1.420+ Anggota Aktif',
    description:
      'Wadah berbagi rangkuman materi 7 subtes UTBK-SNBT, strategi memilih prodi PTN, dan info seleksi nasional.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Halo Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Diskusi SNBP & SNBT 2027*.',
    posterKey: 'snbp-snbt',
    posterUrl: '',
    isActive: true
  },
  {
    id: 'WAG-03',
    name: 'Grup Info Beasiswa & KIP Kuliah 2027',
    badge: 'Info Beasiswa',
    membersLabel: '1.200+ Anggota Aktif',
    description:
      'Panduan lengkap pemberkasan KIP Kuliah PTN & PTKIN agar kuliah gratis sampai lulus.',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage:
      'Halo Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Info KIP Kuliah 2027*.',
    posterKey: 'kip-kuliah',
    posterUrl: '',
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
      'Halo Kak Lenny, saya ingin bergabung ke *Grup WhatsApp Pejuang Kampus Impian 2027*.',
    posterKey: 'pejuang-ptn',
    posterUrl: '',
    isActive: true
  }
];

export const INITIAL_GALLERY_ITEMS = [
  {
    id: 'GAL-01',
    type: 'photo',
    title: 'Suasana Kelas Interaktif Live Zoom Bimbel',
    caption: 'Sesi pembahasan soal interaktif malam hari bersama Kak Lenny Agustin, S. Pd. dan ratusan peserta aktif.',
    assetKey: 'bimbel-zoom',
    mediaUrl: '',
    date: 'Dokumentasi Kelas'
  },
  {
    id: 'GAL-02',
    type: 'photo',
    title: 'Lebih dari 1.000+ Murid Telah Bergabung',
    caption: 'Antusiasme peserta bimbingan intensif dari berbagai SMA, SMK, dan MA se-Indonesia.',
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
    title: 'Rincian Cakupan Materi Kelas Intensif',
    caption: 'Kupas tuntas Penalaran Akademik, Matematika, Literasi Bahasa Indonesia, Inggris, & Subtes Seleksi.',
    assetKey: 'bimbel-materi',
    mediaUrl: '',
    date: 'Kurikulum Bimbel'
  },
  {
    id: 'GAL-05',
    type: 'photo',
    title: 'Alumni Bimbel Lolos di Berbagai Kampus PTN & PTKIN Impian',
    caption: 'Jejak kelulusan alumni bimbingan di berbagai perguruan tinggi negeri unggulan se-Indonesia.',
    assetKey: 'bimbel-hero-alumni',
    mediaUrl: '',
    date: 'Galeri Alumni'
  }
];

export const INITIAL_RANKINGS_2027 = [
  { rank: 1, studentId: 'USR-2027-002', name: 'Ahmad Fauzan Al-Farisi', school: 'MAN Insan Cendekia Serpong', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 960, date: '2026-12-25' },
  { rank: 2, studentId: 'USR-2027-003', name: 'Nur Aini Azzahra', school: 'MAN 2 Kota Bandung', ptkin: 'Universitas Padjadjaran', major: 'Psikologi', packageId: 'TO-1', score: 940, date: '2026-12-25' },
  { rank: 3, studentId: 'USR-2027-004', name: 'Rizky Pratama Hidayat', school: 'SMA Negeri 3 Malang', ptkin: 'Universitas Brawijaya', major: 'Teknik Informatika', packageId: 'TO-1', score: 920, date: '2026-12-26' },
  { rank: 4, studentId: 'USR-2027-001', name: 'Siti Aisyah Putri', school: 'MAN 1 Jakarta', ptkin: 'UIN Syarif Hidayatullah Jakarta', major: 'Pendidikan Agama Islam (PAI)', packageId: 'TO-1', score: 880, date: '2026-12-26' },
  { rank: 5, studentId: 'USR-2027-005', name: 'Muhammad Hadi Robbani', school: 'MAN 1 Medan', ptkin: 'Universitas Sumatera Utara', major: 'Manajemen', packageId: 'TO-1', score: 860, date: '2026-12-26' },
  { rank: 6, studentId: 'USR-ZAHRA', name: 'Zahra', school: 'MAN 2', ptkin: 'UIN Sunan Kalijaga Yogyakarta', major: 'Psikologi', packageId: 'TO-1', score: 840, date: '2027-01-01' },
  { rank: 7, studentId: 'USR-2027-007', name: 'Bilal Habibi', school: 'SMA Negeri 1 Semarang', ptkin: 'Universitas Diponegoro', major: 'Ilmu Hukum', packageId: 'TO-1', score: 820, date: '2026-12-26' },
  { rank: 8, studentId: 'USR-2027-008', name: 'Hilya Nafisah', school: 'MAN 1 Palembang', ptkin: 'UIN Raden Fatah Palembang', major: 'Perbankan Syariah', packageId: 'TO-1', score: 800, date: '2026-12-27' }
];

export const INITIAL_STUDENTS_2027 = [];
export const INITIAL_EXAM_HISTORY_2027 = [];

export const INITIAL_TRANSACTIONS_2027 = [
  { id: 'TRX-27001', studentName: 'Ahmad Fauzan Al-Farisi', packageName: 'TRYOUT 1 UMPTKIN 2027 (Berbayar 10K)', amount: 10000, method: 'Konfirmasi WA / QRIS', date: '25/12/2026 14:15', status: 'Berhasil' },
  { id: 'TRX-27002', studentName: 'Nur Aini Azzahra', packageName: 'Bimbel Intensif Berbayar 10K', amount: 10000, method: 'Konfirmasi WA / Transfer', date: '25/12/2026 16:40', status: 'Berhasil' },
  { id: 'TRX-27003', studentName: 'Zahra', packageName: 'TRYOUT 1 UMPTKIN 2027 (Gratis Bersyarat)', amount: 0, method: 'Verifikasi Syarat WA', date: '01/01/2027 19:40', status: 'Berhasil' }
];
