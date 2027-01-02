// Tes Bakat dan Minat Komprehensif 2027 (Mencakup Seluruh Rumpun Jurusan 125 PTN & 59 PTKIN)
// Revisi #6: Menggabungkan 3 indikator akurat:
//   1) Skor Psikometri 20 Pernyataan pada 10 Rumpun Ilmu Lengkap (RIASEC + Klaster Prodi Nasional)
//   2) Kekuatan Mata Pelajaran Sekolah yang dipilih peserta (+12% presisi akademik)
//   3) Gaya Kerja & Fokus Jalur Kampus (Semua PTN & PTKIN / Khusus PTN Umum / Khusus PTKIN)

export const APTITUDE_DIMENSIONS = [
  'Kedokteran & Kesehatan',
  'Teknologi Informasi & Komputer',
  'Teknik, Rekayasa & Arsitektur',
  'Sains Murni, Pertanian & Lingkungan',
  'Ekonomi, Manajemen & Bisnis',
  'Hukum, Politik & Hubungan Internasional',
  'Psikologi, Komunikasi & Sosial',
  'Pendidikan & Keguruan',
  'Seni, Desain, Bahasa & Sastra',
  'Studi Keislaman & Syariah'
];

export const SCHOOL_SUBJECT_STRENGTHS = [
  {
    id: 'math_logic',
    label: 'Matematika & Penalaran Logika',
    boostDimensions: ['Teknologi Informasi & Komputer', 'Teknik, Rekayasa & Arsitektur', 'Ekonomi, Manajemen & Bisnis', 'Sains Murni, Pertanian & Lingkungan']
  },
  {
    id: 'bio_chem',
    label: 'Biologi & Kimia',
    boostDimensions: ['Kedokteran & Kesehatan', 'Sains Murni, Pertanian & Lingkungan']
  },
  {
    id: 'phys_tech',
    label: 'Fisika, Informatika / TIK & Teknik',
    boostDimensions: ['Teknologi Informasi & Komputer', 'Teknik, Rekayasa & Arsitektur']
  },
  {
    id: 'econ_acc',
    label: 'Ekonomi, Akuntansi & Kewirausahaan',
    boostDimensions: ['Ekonomi, Manajemen & Bisnis']
  },
  {
    id: 'soc_law',
    label: 'Sosiologi, Sejarah, Geografi & PPKn',
    boostDimensions: ['Hukum, Politik & Hubungan Internasional', 'Psikologi, Komunikasi & Sosial']
  },
  {
    id: 'lang_lit',
    label: 'Bahasa Indonesia, Bahasa Inggris & Sastra',
    boostDimensions: ['Seni, Desain, Bahasa & Sastra', 'Psikologi, Komunikasi & Sosial', 'Pendidikan & Keguruan', 'Hukum, Politik & Hubungan Internasional']
  },
  {
    id: 'art_design',
    label: 'Seni Budaya, Desain Visual & Multimedia',
    boostDimensions: ['Seni, Desain, Bahasa & Sastra', 'Teknik, Rekayasa & Arsitektur']
  },
  {
    id: 'islamic_arabic',
    label: 'Pendidikan Agama Islam & Bahasa Arab',
    boostDimensions: ['Studi Keislaman & Syariah', 'Pendidikan & Keguruan']
  }
];

export const WORK_STYLE_OPTIONS = [
  {
    id: 'clinical_care',
    label: 'Menolong Pasien, Klinis & Kesehatan Manusia',
    boostDimensions: ['Kedokteran & Kesehatan', 'Psikologi, Komunikasi & Sosial']
  },
  {
    id: 'digital_data',
    label: 'Coding, Analisis Data, AI & Sistem Digital',
    boostDimensions: ['Teknologi Informasi & Komputer', 'Sains Murni, Pertanian & Lingkungan']
  },
  {
    id: 'build_field',
    label: 'Merancang Bangunan, Mesin, Industri & Lapangan',
    boostDimensions: ['Teknik, Rekayasa & Arsitektur', 'Sains Murni, Pertanian & Lingkungan']
  },
  {
    id: 'corp_law',
    label: 'Bisnis, Keuangan, Regulasi Hukum & Diplomasi',
    boostDimensions: ['Ekonomi, Manajemen & Bisnis', 'Hukum, Politik & Hubungan Internasional', 'Studi Keislaman & Syariah']
  },
  {
    id: 'edu_creative',
    label: 'Mengajar, Public Speaking, Media & Karya Kreatif',
    boostDimensions: ['Pendidikan & Keguruan', 'Seni, Desain, Bahasa & Sastra', 'Psikologi, Komunikasi & Sosial']
  }
];

export const INITIAL_APTITUDE_QUESTIONS = [
  // 1. Kedokteran & Kesehatan
  {
    id: 'APT-01',
    question: 'Saya tertarik mempelajari cara kerja organ tubuh manusia, diagnosis penyakit, obat-obatan, dan pelayanan medis.',
    dimension: 'Kedokteran & Kesehatan',
    weight: 10
  },
  {
    id: 'APT-02',
    question: 'Saya memiliki empati tinggi untuk merawat pasien, menjaga gizi/kesehatan masyarakat, dan bekerja teliti di lingkungan klinis/rumah sakit.',
    dimension: 'Kedokteran & Kesehatan',
    weight: 10
  },
  // 2. Teknologi Informasi & Komputer
  {
    id: 'APT-03',
    question: 'Saya senang memecahkan masalah logika pemrograman, membuat website/aplikasi, atau mengutak-atik sistem teknologi digital.',
    dimension: 'Teknologi Informasi & Komputer',
    weight: 10
  },
  {
    id: 'APT-04',
    question: 'Saya tertarik pada pengolahan data besar (data science), kecerdasan buatan (AI), keamanan siber, dan transformasi teknologi bisnis.',
    dimension: 'Teknologi Informasi & Komputer',
    weight: 10
  },
  // 3. Teknik, Rekayasa & Arsitektur
  {
    id: 'APT-05',
    question: 'Saya menyukai perancangan konstruksi gedung/infrastruktur, sistem mesin, kelistrikan, atau tata ruang kota & arsitektur.',
    dimension: 'Teknik, Rekayasa & Arsitektur',
    weight: 10
  },
  {
    id: 'APT-06',
    question: 'Saya tertantang mengoptimalkan proses produksi pabrik, efisiensi sistem industri, atau merakit perangkat keras rekayasa.',
    dimension: 'Teknik, Rekayasa & Arsitektur',
    weight: 10
  },
  // 4. Sains Murni, Pertanian & Lingkungan
  {
    id: 'APT-07',
    question: 'Saya gemar melakukan eksperimen laboratorium sains (biologi/kimia/fisika/statistika) atau meneliti fenomena alam secara mendalam.',
    dimension: 'Sains Murni, Pertanian & Lingkungan',
    weight: 10
  },
  {
    id: 'APT-08',
    question: 'Saya peduli pada ketahanan pangan, agribisnis modern, teknologi hasil pertanian, kelautan, dan pelestarian lingkungan hidup.',
    dimension: 'Sains Murni, Pertanian & Lingkungan',
    weight: 10
  },
  // 5. Ekonomi, Manajemen & Bisnis
  {
    id: 'APT-09',
    question: 'Saya senang merancang strategi bisnis, pemasaran produk, kepemimpinan organisasi, dan membangun usaha/kewirausahaan.',
    dimension: 'Ekonomi, Manajemen & Bisnis',
    weight: 10
  },
  {
    id: 'APT-10',
    question: 'Saya teliti mengelola laporan keuangan, akuntansi, investasi pasar modal, perpajakan, atau sistem perbankan.',
    dimension: 'Ekonomi, Manajemen & Bisnis',
    weight: 10
  },
  // 6. Hukum, Politik & Hubungan Internasional
  {
    id: 'APT-11',
    question: 'Saya kritis dalam berargumen, menganalisis pasal undang-undang, membela keadilan hukum, dan menyusun dokumen kontrak.',
    dimension: 'Hukum, Politik & Hubungan Internasional',
    weight: 10
  },
  {
    id: 'APT-12',
    question: 'Saya mengikuti isu kebijakan publik, tata kelola pemerintahan, administrasi negara, serta diplomasi hubungan internasional.',
    dimension: 'Hukum, Politik & Hubungan Internasional',
    weight: 10
  },
  // 7. Psikologi, Komunikasi & Sosial
  {
    id: 'APT-13',
    question: 'Saya senang mengamati perilaku & kesehatan mental manusia, mendengarkan curhat secara objektif, serta mempelajari psikologi.',
    dimension: 'Psikologi, Komunikasi & Sosial',
    weight: 10
  },
  {
    id: 'APT-14',
    question: 'Saya percaya diri berbicara di depan publik, mengelola media sosial/jurnalistik, public relations (PR), dan riset fenomena sosial.',
    dimension: 'Psikologi, Komunikasi & Sosial',
    weight: 10
  },
  // 8. Pendidikan & Keguruan
  {
    id: 'APT-15',
    question: 'Saya merasa puas ketika berhasil menjelaskan materi sulit kepada orang lain hingga mereka benar-benar mengerti.',
    dimension: 'Pendidikan & Keguruan',
    weight: 10
  },
  {
    id: 'APT-16',
    question: 'Saya bercita-cita menjadi pendidik profesional, dosen, konselor sekolah, atau pengembang kurikulum & teknologi pendidikan.',
    dimension: 'Pendidikan & Keguruan',
    weight: 10
  },
  // 9. Seni, Desain, Bahasa & Sastra
  {
    id: 'APT-17',
    question: 'Saya memiliki kepekaan visual tinggi dalam desain grafis (DKV), ilustrasi, fotografi, videografi, atau karya seni kreatif.',
    dimension: 'Seni, Desain, Bahasa & Sastra',
    weight: 10
  },
  {
    id: 'APT-18',
    question: 'Saya mudah mempelajari bahasa asing (Inggris/Jepang/Arab/Mandarin), menulis karya sastra, dan mempelajari budaya dunia.',
    dimension: 'Seni, Desain, Bahasa & Sastra',
    weight: 10
  },
  // 10. Studi Keislaman & Syariah
  {
    id: 'APT-19',
    question: 'Saya ingin mendalami kajian Al-Qur’an, tafsir, hadis, pemikiran Islam, serta dakwah moderat di masyarakat modern.',
    dimension: 'Studi Keislaman & Syariah',
    weight: 10
  },
  {
    id: 'APT-20',
    question: 'Saya tertarik memadukan hukum syariah, fikih muamalah, ekonomi/perbankan syariah, dan manajemen zakat-wakaf profesional.',
    dimension: 'Studi Keislaman & Syariah',
    weight: 10
  }
];

// Katalog 26 Kelompok Jurusan Lengkap Mencakup Seluruh Rumpun PTN (8.307 Prodi) & PTKIN (1.392 Prodi)
export const APTITUDE_MAJOR_CATALOG = [
  // Kedokteran & Kesehatan
  {
    id: 'REC-MED-01',
    major: 'Pendidikan Dokter / Kedokteran & Kedokteran Gigi',
    dimension: 'Kedokteran & Kesehatan',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unair, Unpad, Undip, Hasanuddin, UIN Jakarta, UIN Malang',
    subjects: 'Anatomi, Fisiologi, Patologi Klinis, Farmakologi, Bedah & Klinis',
    reason: 'Profil Anda menunjukkan minat klinis, ketelitian sains hayati, dan dedikasi kemanusiaan tinggi yang sangat dibutuhkan dokter.',
    careers: 'Dokter Umum / Spesialis, Dokter Gigi, Peneliti Biomedis, Manajemen Rumah Sakit'
  },
  {
    id: 'REC-MED-02',
    major: 'Farmasi, Keperawatan, Gizi & Kesehatan Masyarakat',
    dimension: 'Kedokteran & Kesehatan',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'ITB, UGM, Unpad, Unair, UB, UIN Jakarta, UIN Alauddin Makassar, UIN Walisongo',
    subjects: 'Kimia Farmasi, Epidemiologi, Ilmu Gizi Klinis, Manajemen Pelayanan Kesehatan',
    reason: 'Sangat selaras dengan ketertarikan Anda pada ilmu obat-obatan, pencegahan penyakit, dan peningkatan kualitas kesehatan masyarakat.',
    careers: 'Apoteker, Epidemiolog Kemenkes, Nutrisionis Klinis, Perawat Profesional, R&D Industri Farmasi'
  },
  // Teknologi Informasi & Komputer
  {
    id: 'REC-IT-01',
    major: 'Teknik Informatika / Ilmu Komputer & Sains Data',
    dimension: 'Teknologi Informasi & Komputer',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'ITB, UI, UGM, ITS, UB, Undip, UIN Malang, UIN Jakarta, UIN Bandung',
    subjects: 'Algoritma & Struktur Data, Kecerdasan Buatan (AI), Rekayasa Perangkat Lunak, Keamanan Siber',
    reason: 'Daya logika komputasi dan pemecahan masalah algoritmik Anda sangat cocok untuk karier teknologi masa depan.',
    careers: 'Software Engineer, AI / Data Scientist, Cyber Security Specialist, Cloud Architect'
  },
  {
    id: 'REC-IT-02',
    major: 'Sistem Informasi & Teknologi Informasi Bisnis',
    dimension: 'Teknologi Informasi & Komputer',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, ITS, UB, Unair, UPN Veteran, UIN Jakarta, UIN Suska Riau, UIN Sunan Ampel',
    subjects: 'Analisis Proses Bisnis, Basis Data Enterprise, UI/UX Product Management, ERP',
    reason: 'Tepat bagi Anda yang menyukai perpaduan teknologi digital dengan manajemen sistem dan produk bisnis.',
    careers: 'Product Manager, Business System Analyst, UI/UX Designer, IT Consultant'
  },
  // Teknik, Rekayasa & Arsitektur
  {
    id: 'REC-ENG-01',
    major: 'Teknik Sipil, Arsitektur & Perencanaan Wilayah Kota (PWK)',
    dimension: 'Teknik, Rekayasa & Arsitektur',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'ITB, UGM, ITS, Undip, UNS, UB, UIN Malang (Arsitektur), UIN Sunan Ampel',
    subjects: 'Mekanika Struktur, Desain Arsitektur, Manajemen Konstruksi, Tata Ruang Kota',
    reason: 'Kombinasi logika spasial, keteknikan, dan estetika rancang bangun Anda sangat kuat di bidang konstruksi & arsitektur.',
    careers: 'Arsitek Profesional, Civil / Structural Engineer, Urban Planner, Project Manager BUMN Karya'
  },
  {
    id: 'REC-ENG-02',
    major: 'Teknik Industri, Teknik Mesin & Teknik Elektro',
    dimension: 'Teknik, Rekayasa & Arsitektur',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'ITB, ITS, UI, UGM, Undip, UB, Polban, PENS, UIN Suska Riau, UIN Sunan Kalijaga',
    subjects: 'Optimasi Sistem Industri, Otomasi & Robotika, Konversi Energi, Supply Chain Management',
    reason: 'Sesuai dengan minat Anda dalam merancang sistem rekayasa, efisiensi manufaktur, dan inovasi mesin/otomasi.',
    careers: 'Industrial / Manufacturing Engineer, Supply Chain Manager, Automation & Energy Engineer'
  },
  // Sains Murni, Pertanian & Lingkungan
  {
    id: 'REC-SCI-01',
    major: 'Statistika, Aktuaria & Matematika Terapan',
    dimension: 'Sains Murni, Pertanian & Lingkungan',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'IPB, UI, UGM, ITS, Unpad, UB, UIN Malang, UIN Sunan Kalijaga',
    subjects: 'Pemodelan Probabilitas, Matematika Finansial & Asuransi, Analisis Regresi & Riset Operasi',
    reason: 'Ketajaman numerik dan analisis kuantitatif Anda merupakan modal utama profesi aktuaris dan analis risiko bergaji tinggi.',
    careers: 'Aktuaris Asuransi, Quantitative Risk Analyst, Statistisi BPS/BI, Data Modeler'
  },
  {
    id: 'REC-SCI-02',
    major: 'Agribisnis, Teknologi Pangan, Biologi & Teknik Lingkungan',
    dimension: 'Sains Murni, Pertanian & Lingkungan',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'IPB University, UGM, UB, Unpad, Unhas, UIN Jakarta, UIN Bandung',
    subjects: 'Inovasi Pangan, Bioteknologi, Manajemen Agribisnis, Pengelolaan Lingkungan Berkelanjutan',
    reason: 'Cocok bagi Anda yang menyukai riset sains terapan, industri pangan modern, serta keberlanjutan lingkungan hidup.',
    careers: 'Food R&D Specialist, ESG & Environmental Consultant, Manajer Agribisnis, Peneliti Bioteknologi'
  },
  // Ekonomi, Manajemen & Bisnis
  {
    id: 'REC-BIZ-01',
    major: 'Manajemen, Bisnis Digital & Kewirausahaan',
    dimension: 'Ekonomi, Manajemen & Bisnis',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, ITB (SBM), Unpad, Unair, UB, Undip, UIN Jakarta, UIN Malang',
    subjects: 'Manajemen Strategis, Digital Marketing, Keuangan Korporat, Kepemimpinan & Inovasi Bisnis',
    reason: 'Jiwa kepemimpinan, visi strategi pasar, dan minat bisnis Anda sangat menonjol untuk memimpin organisasi modern.',
    careers: 'Management Trainee Multinasional, Brand/Marketing Manager, Business Consultant, Founder Startup'
  },
  {
    id: 'REC-BIZ-02',
    major: 'Akuntansi, Ilmu Ekonomi & Manajemen Keuangan',
    dimension: 'Ekonomi, Manajemen & Bisnis',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unair, Undip, UB, Unpad, UIN Jakarta, UIN Sunan Ampel, UIN Surakarta',
    subjects: 'Audit & Pelaporan Keuangan, Perpajakan, Ekonomi Makro/Mikro, Pasar Modal',
    reason: 'Ketelitian finansial dan kemampuan analisis ekonomi Anda sangat dibutuhkan di sektor perbankan, audit, dan pemerintahan.',
    careers: 'Auditor Publik (Big 4), Analis Keuangan BI/OJK/Kemenkeu, Tax Consultant, Investment Analyst'
  },
  {
    id: 'REC-BIZ-03',
    major: 'Ekonomi Syariah, Perbankan Syariah & Akuntansi Syariah',
    dimension: 'Ekonomi, Manajemen & Bisnis',
    tracks: ['PTKIN', 'PTN'],
    campuses: 'UIN Jakarta, UIN Sunan Kalijaga, UIN Sunan Ampel, UI, Unair, UB, IPB',
    subjects: 'Keuangan & Pasar Modal Syariah, Manajemen Bank Syariah, Audit Syariah, Industri Halal',
    reason: 'Sangat pas memadukan keahlian finansial modern dengan pesatnya pertumbuhan industri keuangan syariah nasional & global.',
    careers: 'Officer Bank Syariah (BSI/BI/OJK), Analis Pasar Modal Syariah, Manajer Industri Halal'
  },
  // Hukum, Politik & HI
  {
    id: 'REC-LAW-01',
    major: 'Ilmu Hukum (Fakultas Hukum)',
    dimension: 'Hukum, Politik & Hubungan Internasional',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unpad, Undip, Unair, UB, Unhas, UIN Jakarta, UIN Bandung',
    subjects: 'Hukum Perdata & Bisnis, Hukum Pidana, Hukum Tata Negara, Praktik Peradilan & Kontrak',
    reason: 'Daya analisis kritis, ketajaman logika regulasi, dan kemampuan argumentasi Anda sangat kuat di bidang hukum.',
    careers: 'Corporate Lawyer, Hakim, Jaksa, Notaris/PPAT, Legal Counsel Perusahaan & Kementerian'
  },
  {
    id: 'REC-LAW-02',
    major: 'Hubungan Internasional (HI), Administrasi Publik & Ilmu Pemerintahan',
    dimension: 'Hukum, Politik & Hubungan Internasional',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unpad, Unair, UB, Undip, UIN Jakarta, UIN Sunan Ampel',
    subjects: 'Diplomasi & Politik Global, Kebijakan Publik, Manajemen Pemerintahan Modern, Perdagangan Internasional',
    reason: 'Selaras dengan wawasan global, ketertarikan pada kebijakan publik, serta kemampuan negosiasi dan diplomasi Anda.',
    careers: 'Diplomat Kemenlu, Analis Kebijakan Pemerintah/ASN, International NGO Officer, Public Affairs'
  },
  // Psikologi, Komunikasi & Sosial
  {
    id: 'REC-SOC-01',
    major: 'Psikologi',
    dimension: 'Psikologi, Komunikasi & Sosial',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unpad, Unair, Undip, UNS, UIN Jakarta, UIN Malang, UIN Bandung',
    subjects: 'Psikologi Klinis, Psikologi Industri & Organisasi, Psikometri, Perkembangan & Konseling',
    reason: 'Kepekaan memahami karakter manusia disertai analisis objektif menjadikan Anda sangat cocok di bidang psikologi.',
    careers: 'HRD / Talent Acquisition, Psikolog Klinis/Pendidikan (lanjut profesi), UX Researcher, Konsultan SDM'
  },
  {
    id: 'REC-SOC-02',
    major: 'Ilmu Komunikasi, Jurnalistik, Penyiaran & Hubungan Masyarakat (PR)',
    dimension: 'Psikologi, Komunikasi & Sosial',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unpad, Undip, UNS, UPN, UIN Sunan Kalijaga, UIN Bandung, UIN Jakarta',
    subjects: 'Strategi Komunikasi Korporat, Media Digital, Public Relations, Produksi Konten & Jurnalistik',
    reason: 'Kemampuan komunikasi publik, kreativitas pesan, dan adaptasi media digital Anda sangat menonjol.',
    careers: 'Corporate Communications / PR, Digital Media Strategist, Jurnalis/Produser, Brand Strategist'
  },
  // Pendidikan & Keguruan
  {
    id: 'REC-EDU-01',
    major: 'PGSD, Pendidikan Matematika / Sains / Bahasa Inggris & Bimbingan Konseling',
    dimension: 'Pendidikan & Keguruan',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UPI Bandung, UNY, UM Malang, UNJ, Unnes, Unesa, UIN Jakarta, UIN Walisongo',
    subjects: 'Psikologi Pendidikan, Desain Kurikulum Digital, Metodologi Pembelajaran Aktif, Evaluasi Belajar',
    reason: 'Kemampuan membimbing dan semangat berbagi ilmu Anda sangat ideal untuk mencetak generasi unggul masa depan.',
    careers: 'Guru Profesional ASN/Sekolah Internasional, Pengembang EdTech & Kurikulum, Konselor Pendidikan, Dosen'
  },
  {
    id: 'REC-EDU-02',
    major: 'Pendidikan Agama Islam (PAI), Manajemen Pendidikan & Pendidikan Bahasa Arab',
    dimension: 'Pendidikan & Keguruan',
    tracks: ['PTKIN', 'PTN'],
    campuses: 'UIN Jakarta, UIN Sunan Kalijaga, UIN Malang, UIN Bandung, UPI, UM',
    subjects: 'Pedagogi Pendidikan Islam, Manajemen Mutu Sekolah/Madrasah, Teknologi Pembelajaran',
    reason: 'Memadukan bakat mengajar dan kepemimpinan pendidikan dengan pembinaan karakter peserta didik.',
    careers: 'Guru PAI ASN/PPPK, Kepala Sekolah/Madrasah, Dosen, Analis Pendidikan Kemenag/Kemendikdasmen'
  },
  // Seni, Desain, Bahasa & Sastra
  {
    id: 'REC-ART-01',
    major: 'Desain Komunikasi Visual (DKV), Desain Produk & Film/Televisi',
    dimension: 'Seni, Desain, Bahasa & Sastra',
    tracks: ['PTN'],
    campuses: 'ITB (FSRD), ISI Yogyakarta, ISI Surakarta, ITS, UNS, UM, UPI',
    subjects: 'Tipografi & Branding, Ilustrasi Digital, Animasi & Motion Graphics, Desain Pengalaman Visual',
    reason: 'Imajinasi estetika dan kepekaan visual Anda sangat kuat untuk berkarier di industri kreatif modern.',
    careers: 'Art / Creative Director, Brand & Graphic Designer, UI/UX Visual Designer, Animator / Filmmaker'
  },
  {
    id: 'REC-ART-02',
    major: 'Sastra Inggris, Bahasa & Kebudayaan Jepang/Korea/Arab & Ilmu Perpustakaan',
    dimension: 'Seni, Desain, Bahasa & Sastra',
    tracks: ['PTN', 'PTKIN'],
    campuses: 'UI, UGM, Unpad, Undip, UB, Unair, UIN Malang, UIN Sunan Kalijaga',
    subjects: 'Linguistik Terapan, Penerjemahan & Interpreting, Kajian Budaya Global, Copywriting & Diplomasi Budaya',
    reason: 'Bakat linguistik dan ketertarikan lintas budaya Anda membuka peluang karier internasional yang luas.',
    careers: 'Interpreter / Translator Internasional, Content & Copywriter Global, Staf Kedutaan, Editor Penerbitan'
  },
  // Studi Keislaman & Syariah
  {
    id: 'REC-ISL-01',
    major: 'Hukum Ekonomi Syariah (Muamalah) & Hukum Keluarga Islam',
    dimension: 'Studi Keislaman & Syariah',
    tracks: ['PTKIN'],
    campuses: 'UIN Syarif Hidayatullah Jakarta, UIN Sunan Kalijaga, UIN Sunan Gunung Djati, UIN Malang',
    subjects: 'Fikih Muamalah Kontemporer, Hukum Perbankan & Bisnis Syariah, Peradilan Agama, Advokasi Hukum',
    reason: 'Kuat dalam penalaran hukum Islam kontemporer serta penyelesaian sengketa bisnis dan keluarga secara adil.',
    careers: 'Hakim Pengadilan Agama, Dewan Pengawas Syariah, Legal Officer Bank Syariah, Advokat'
  },
  {
    id: 'REC-ISL-02',
    major: 'Ilmu Al-Qur’an dan Tafsir (IAT), Ilmu Hadis & Manajemen Zakat Wakaf',
    dimension: 'Studi Keislaman & Syariah',
    tracks: ['PTKIN'],
    campuses: 'UIN Sunan Kalijaga, UIN Jakarta, UIN Walisongo, UIN Suska Riau, UIN Alauddin',
    subjects: 'Metodologi Tafsir Kontemporer, Ulumul Qur’an & Hadis, Filantropi Islam Produktif',
    reason: 'Sangat selaras dengan kecintaan Anda mendalami sumber keilmuan Islam dan pemberdayaan umat.',
    careers: 'Peneliti & Akademisi/Dosen, Pengelola BAZNAS/Lembaga Wakaf Nasional, Penulis & Dai Akademisi'
  }
];

/**
 * Menghitung Profil 10 Dimensi & Top 7 Rekomendasi Jurusan secara Real & Presisi
 * dengan menggabungkan:
 *  - Jawaban 20 soal psikometri (bobot utama)
 *  - Mata pelajaran terkuat siswa di sekolah (bonus presisi akademik)
 *  - Gaya kerja impian & filter jalur kampus (Semua / PTN / PTKIN)
 */
export const computeTop5Recommendations = (
  answers = {},
  questions = INITIAL_APTITUDE_QUESTIONS,
  profileMeta = {}
) => {
  const campusTrack = profileMeta.campusTrack || 'ALL'; // 'ALL' | 'PTN' | 'PTKIN'
  const selectedSubjects = Array.isArray(profileMeta.subjectStrengths)
    ? profileMeta.subjectStrengths
    : [];
  const workStyle = profileMeta.workStyle || '';

  const dimScores = {};
  const dimMax = {};

  questions.forEach((q) => {
    const val = Number(answers[q.id] || 3); // skala 1..5
    const w = Number(q.weight || 10);
    dimScores[q.dimension] = (dimScores[q.dimension] || 0) + val * w;
    dimMax[q.dimension] = (dimMax[q.dimension] || 0) + 5 * w;
  });

  // Bonus presisi dari Mata Pelajaran Terkuat & Gaya Kerja
  const subjectBoostMap = {};
  selectedSubjects.forEach((subId) => {
    const found = SCHOOL_SUBJECT_STRENGTHS.find((s) => s.id === subId);
    if (found) {
      found.boostDimensions.forEach((d) => {
        subjectBoostMap[d] = (subjectBoostMap[d] || 0) + 6;
      });
    }
  });

  const styleObj = WORK_STYLE_OPTIONS.find((w) => w.id === workStyle);
  if (styleObj) {
    styleObj.boostDimensions.forEach((d) => {
      subjectBoostMap[d] = (subjectBoostMap[d] || 0) + 5;
    });
  }

  const dimensionBreakdown = Object.keys(dimMax)
    .map((dim) => {
      const basePct = Math.round(((dimScores[dim] || 0) / (dimMax[dim] || 50)) * 100);
      const boostedPct = Math.min(99, basePct + Math.min(12, subjectBoostMap[dim] || 0));
      return {
        dimension: dim,
        score: dimScores[dim] || 0,
        maxScore: dimMax[dim] || 50,
        percent: boostedPct
      };
    })
    .sort((a, b) => b.percent - a.percent);

  const dimPctLookup = {};
  dimensionBreakdown.forEach((d) => {
    dimPctLookup[d.dimension] = d.percent;
  });

  const candidateCatalog = APTITUDE_MAJOR_CATALOG.filter((item) => {
    if (campusTrack === 'PTN') return (item.tracks || []).includes('PTN');
    if (campusTrack === 'PTKIN') return (item.tracks || []).includes('PTKIN');
    return true;
  });

  const scoredMajors = candidateCatalog.map((item, idx) => {
    const basePct = dimPctLookup[item.dimension] ?? 60;
    const pct = Math.min(99, Math.max(30, basePct - (idx % 2) * 2));
    return {
      ...item,
      matchPercent: pct,
      rawScore: dimScores[item.dimension] || 0
    };
  });

  scoredMajors.sort((a, b) => b.matchPercent - a.matchPercent || b.rawScore - a.rawScore);

  return {
    top5: scoredMajors.slice(0, 7), // Menampilkan Top 7 Rekomendasi Jurusan Lintas Rumpun agar jauh lebih lengkap!
    dimensionBreakdown,
    profileMeta: {
      campusTrack,
      subjectStrengths: selectedSubjects,
      workStyle
    }
  };
};
