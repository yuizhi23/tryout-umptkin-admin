// Tes Bakat dan Minat PTKIN 2027
// Cara kerja: Siswa menjawab pertanyaan skala minat/gaya kerja -> sistem menghitung skor dimensi
// dan mengeluarkan Top 5 Rekomendasi Jurusan PTKIN sesuai jawaban peserta!
// Seluruh pertanyaan & profil jurusan dapat diatur/diedit oleh Admin.

export const INITIAL_APTITUDE_QUESTIONS = [
  {
    id: 'APT-01',
    question: 'Saya senang menjelaskan materi pelajaran atau membimbing teman/adik hingga mereka paham.',
    dimension: 'Pendidikan',
    weight: 10
  },
  {
    id: 'APT-02',
    question: 'Saya tertarik mempelajari aturan hukum, keadilan sosial, serta penyelesaian sengketa sesuai syariat dan undang-undang.',
    dimension: 'Syariah & Hukum',
    weight: 10
  },
  {
    id: 'APT-03',
    question: 'Saya menyukai topik pengelolaan keuangan, bisnis, investasi halal, akuntansi, dan perbankan syariah.',
    dimension: 'Ekonomi & Bisnis',
    weight: 10
  },
  {
    id: 'APT-04',
    question: 'Saya gemar mendalami tafsir Al-Qur’an, hadis, sejarah peradaban Islam, dan bahasa Arab secara mendalam.',
    dimension: 'Keislaman & Humaniora',
    weight: 10
  },
  {
    id: 'APT-05',
    question: 'Saya senang berbicara di depan umum, membuat konten kreatif, menulis berita, atau mendengarkan curhat & konseling.',
    dimension: 'Komunikasi & Sosial',
    weight: 10
  },
  {
    id: 'APT-06',
    question: 'Saya menyukai logika pemrograman komputer, analisis data, matematika, atau eksperimen teknologi.',
    dimension: 'Sains & Teknologi',
    weight: 10
  },
  {
    id: 'APT-07',
    question: 'Saya peduli pada kesehatan fisik/mental masyarakat, biologi manusia, farmasi, dan pelayanan medis.',
    dimension: 'Kesehatan',
    weight: 10
  },
  {
    id: 'APT-08',
    question: 'Saya bercita-cita menjadi guru profesional, dosen, atau pengelola lembaga pendidikan Islam modern.',
    dimension: 'Pendidikan',
    weight: 10
  },
  {
    id: 'APT-09',
    question: 'Saya teliti membaca pasal kontrak, akad transaksi muamalah, dan tata kelola pemerintahan.',
    dimension: 'Syariah & Hukum',
    weight: 10
  },
  {
    id: 'APT-10',
    question: 'Saya tertarik membangun usaha/UMKM, menganalisis pasar, atau mengelola dana zakat & wakaf produktif.',
    dimension: 'Ekonomi & Bisnis',
    weight: 10
  },
  {
    id: 'APT-11',
    question: 'Saya tertarik memahami perilaku psikologis manusia dan dinamika sosial masyarakat.',
    dimension: 'Komunikasi & Sosial',
    weight: 10
  },
  {
    id: 'APT-12',
    question: 'Saya senang memecahkan teka-teki numerik, membangun aplikasi digital, atau riset laboratorium.',
    dimension: 'Sains & Teknologi',
    weight: 10
  }
];

export const APTITUDE_MAJOR_CATALOG = [
  {
    id: 'REC-01',
    major: 'Pendidikan Agama Islam (PAI)',
    dimension: 'Pendidikan',
    campuses: 'UIN Jakarta, UIN Sunan Kalijaga, UIN Malang, UIN Bandung, & seluruh PTKIN',
    reason: 'Sangat cocok bagi Anda yang memiliki jiwa pendidik kuat, komunikatif, dan ingin mencetak generasi berakhlak mulia.',
    careers: 'Guru PAI ASN/PPPK, Dosen, Konsultan Kurikulum, Pengelola Pesantren/Sekolah Islam'
  },
  {
    id: 'REC-02',
    major: 'Manajemen Pendidikan Islam (MPI)',
    dimension: 'Pendidikan',
    campuses: 'UIN Sunan Ampel, UIN Walisongo, UIN Raden Intan, IAIN Kudus',
    reason: 'Menggabungkan minat kependidikan dengan kepemimpinan dan tata kelola institusi pendidikan modern.',
    careers: 'Kepala Sekolah/Madrasah, Manajer Mutu Pendidikan, Analis Kebijakan Kemenag/Kemendikbud'
  },
  {
    id: 'REC-03',
    major: 'Pendidikan Bahasa Arab (PBA) / Tadris Bahasa Inggris',
    dimension: 'Pendidikan',
    campuses: 'UIN Maulana Malik Ibrahim Malang, UIN Jakarta, UIN Sumatera Utara',
    reason: 'Ideal bagi Anda yang menyukai pengajaran bahasa internasional sekaligus studi literatur global.',
    careers: 'Pengajar Bahasa, Penerjemah Resmi, Diplomat Budaya, Penulis Buku Ajar'
  },
  {
    id: 'REC-04',
    major: 'Hukum Ekonomi Syariah (Muamalah)',
    dimension: 'Syariah & Hukum',
    campuses: 'UIN Syarif Hidayatullah Jakarta, UIN Sunan Gunung Djati, UIN Ar-Raniry',
    reason: 'Tepat bagi Anda yang kritis dalam analisis hukum bisnis, akad keuangan syariah, dan regulasi ekonomi.',
    careers: 'Hakim Pengadilan Agama, Legal Officer Bank Syariah, Konsultan Hukum Bisnis, Dewan Pengawas Syariah'
  },
  {
    id: 'REC-05',
    major: 'Hukum Keluarga Islam (Ahwal Syakhshiyyah) & Hukum Tata Negara',
    dimension: 'Syariah & Hukum',
    campuses: 'UIN Sunan Kalijaga, UIN Antasari Banjarmasin, UIN Imam Bonjol Padang',
    reason: 'Sesuai dengan ketertarikan Anda pada keadilan hukum, advokasi masyarakat, dan ketatanegaraan.',
    careers: 'Hakim, Penghulu/Kepala KUA, Advokat/Pengacara, Analis Regulasi Pemerintahan'
  },
  {
    id: 'REC-06',
    major: 'Ekonomi Syariah & Perbankan Syariah',
    dimension: 'Ekonomi & Bisnis',
    campuses: 'UIN Jakarta, UIN Sunan Ampel Surabaya, UIN Raden Fatah Palembang',
    reason: 'Cocok untuk minat tinggi pada finansial, pasar modal syariah, dan pertumbuhan industri halal nasional.',
    careers: 'Analis Keuangan Bank Syariah (BSI/BI/OJK), Manajer Investasi Syariah, Entrepreneur'
  },
  {
    id: 'REC-07',
    major: 'Akuntansi Syariah & Manajemen Bisnis Syariah',
    dimension: 'Ekonomi & Bisnis',
    campuses: 'UIN Raden Mas Said Surakarta, UIN Walisongo, UIN Alauddin Makassar',
    reason: 'Selaras dengan ketelitian angka, strategi manajemen bisnis, dan audit keuangan modern.',
    careers: 'Auditor Keuangan, Akuntan Publik, Business Development Manager, Konsultan Pajak & Zakat'
  },
  {
    id: 'REC-08',
    major: 'Ilmu Al-Qur’an dan Tafsir (IAT) & Ilmu Hadis',
    dimension: 'Keislaman & Humaniora',
    campuses: 'UIN Sunan Kalijaga, UIN Syarif Hidayatullah Jakarta, UIN Suska Riau',
    reason: 'Sangat sesuai dengan kecintaan mendalam pada kajian teks suci, filologi Islam, dan keilmuan ulama.',
    careers: 'Peneliti Tafsir/Lajnah Pentashihan Mushaf, Dosen, Dai Akademisi, Penulis Kajian Islam'
  },
  {
    id: 'REC-09',
    major: 'Bahasa dan Sastra Arab (BSA) & Sejarah Peradaban Islam',
    dimension: 'Keislaman & Humaniora',
    campuses: 'UIN Malang, UIN Bandung, UIN Mataram',
    reason: 'Cocok untuk pecinta literasi bahasa Arab, kebudayaan Timur Tengah, dan riset sejarah Islam.',
    careers: 'Penerjemah/Interpreter Kedutaan, Kurator Sejarah, Editor Penerbitan, Akademisi'
  },
  {
    id: 'REC-10',
    major: 'Komunikasi dan Penyiaran Islam (KPI) & Jurnalistik',
    dimension: 'Komunikasi & Sosial',
    campuses: 'UIN Sunan Gunung Djati Bandung, UIN Jakarta, UIN Sunan Kalijaga',
    reason: 'Pas untuk Anda yang ekspresif, kreatif di media digital, public speaking, dan penyiaran publik.',
    careers: 'Public Relations, Jurnalis/Produser Media, Content Strategist, Spesialis Komunikasi Korporat'
  },
  {
    id: 'REC-11',
    major: 'Psikologi Islam & Bimbingan Konseling Islam (BKI)',
    dimension: 'Komunikasi & Sosial',
    campuses: 'UIN Malang, UIN Jakarta, UIN Sunan Ampel, UIN Raden Fatah',
    reason: 'Tepat bagi Anda yang empatik, senang memahami kepribadian manusia, dan membantu kesehatan mental.',
    careers: 'HRD / People Development, Konselor Pendidikan & Keluarga, Asisten Psikolog, Terapis Sosial'
  },
  {
    id: 'REC-12',
    major: 'Teknik Informatika / Sistem Informasi',
    dimension: 'Sains & Teknologi',
    campuses: 'UIN Jakarta, UIN Malang, UIN Bandung, UIN Suska Riau, UIN Alauddin',
    reason: 'Sangat cocok dengan daya logika komputasi, pemecahan masalah teknologi, dan rekayasa perangkat lunak.',
    careers: 'Software Engineer, Data Analyst, UI/UX Product Builder, System Architect, Cyber Security'
  },
  {
    id: 'REC-13',
    major: 'Tadris Matematika / Sains Terapan',
    dimension: 'Sains & Teknologi',
    campuses: 'UIN Walisongo Semarang, UIN Tulungagung, UIN Sunan Kalijaga',
    reason: 'Ideal bagi Anda yang menyukai analisis kuantitatif, pemodelan matematika, dan edukasi STEM.',
    careers: 'Data Scientist, Pengajar Matematika/Sains, Analis Statistik'
  },
  {
    id: 'REC-14',
    major: 'Kesehatan Masyarakat / Farmasi / Pendidikan Dokter',
    dimension: 'Kesehatan',
    campuses: 'UIN Syarif Hidayatullah Jakarta, UIN Malang, UIN Alauddin Makassar, UIN Walisongo',
    reason: 'Sesuai dengan kepedulian tinggi Anda pada ilmu kesehatan, riset biomedis, dan pengabdian medis.',
    careers: 'Tenaga Kesehatan Profesional, Apoteker/Farmasis, Penyuluh Kesehatan Masyarakat, Peneliti Medis'
  }
];

// Menghitung Profil Dimensi & Top 5 Rekomendasi Jurusan secara Real (Metode Weighted Academic Interest Profile)
export const computeTop5Recommendations = (answers, questions = INITIAL_APTITUDE_QUESTIONS) => {
  const dimScores = {};
  const dimMax = {};

  questions.forEach((q) => {
    const val = Number(answers[q.id] || 3); // skala 1..5
    const w = Number(q.weight || 10);
    dimScores[q.dimension] = (dimScores[q.dimension] || 0) + val * w;
    dimMax[q.dimension] = (dimMax[q.dimension] || 0) + 5 * w;
  });

  // Hitung persentase objektif per dimensi (0 - 100%)
  const dimensionBreakdown = Object.keys(dimMax)
    .map((dim) => ({
      dimension: dim,
      score: dimScores[dim] || 0,
      maxScore: dimMax[dim] || 50,
      percent: Math.round(((dimScores[dim] || 0) / (dimMax[dim] || 50)) * 100)
    }))
    .sort((a, b) => b.percent - a.percent);

  const scoredMajors = APTITUDE_MAJOR_CATALOG.map((item, idx) => {
    const raw = dimScores[item.dimension] || 0;
    const max = dimMax[item.dimension] || 50;
    const basePct = Math.round((raw / max) * 100);
    const pct = Math.min(99, Math.max(25, basePct - (idx % 2) * 2));
    return {
      ...item,
      matchPercent: pct,
      rawScore: raw
    };
  });

  scoredMajors.sort((a, b) => b.matchPercent - a.matchPercent || b.rawScore - a.rawScore);
  return {
    top5: scoredMajors.slice(0, 5),
    dimensionBreakdown
  };
};
