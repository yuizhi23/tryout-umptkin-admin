// Rangkuman Materi Belajar Format E-Book / PDF Bertingkat (Halaman 1–5 Gratis, Halaman 6+ Premium WA!)
// A. UMPTKIN (4 Menu Subtes Resmi)
// B. SNBT - UTBK (7 Menu Subtes Resmi)
// Admin dapat menambah/mengedit halaman materi atau melampirkan file PDF sendiri.

const build8Pages = (subtestTitle, trackLabel, topics) =>
  topics.map((t, idx) => ({
    pageNumber: idx + 1,
    title: `Halaman ${idx + 1} — ${t.heading}`,
    content: t.body,
    formulaOrTip: t.tip
  }));

export const INITIAL_STUDY_MATERIALS = [
  // ================= A. UMPTKIN (4 MENU SUBTES) =================
  {
    id: 'MAT-UMP-1',
    track: 'UMPTKIN',
    subtestCode: 'UMP-PA',
    subtestName: 'Penalaran Akademik',
    order: 1,
    summary:
      'Modul E-Book ringkasan berpikir logis, silogisme deduktif, analogi verbal, deret angka, dan penalaran analitis SSE UMPTKIN.',
    pdfUrl: '',
    pages: build8Pages('Penalaran Akademik', 'UMPTKIN', [
      {
        heading: 'Pengantar & Peta Materi Penalaran Akademik',
        body: 'Subtes Penalaran Akademik menguji ketajaman logika calon mahasiswa PTKIN tanpa menghafal rumus rumit. Fokus utamanya terbagi atas Penalaran Verbal (silogisme, ekuivalensi, analogi) dan Penalaran Numerik-Analitis (pola bilangan & urutan posisi).',
        tip: 'Tips Waktu: Selesaikan soal pola bilangan & analogi di bawah 45 detik agar punya cadangan waktu untuk soal urutan posisi.'
      },
      {
        heading: 'Logika Deduktif: Modus Ponens & Modus Tollens',
        body: '1. Modus Ponens: Premis 1 (Jika P maka Q), Premis 2 (P terjadi) → Kesimpulan sah: Q terjadi.\n2. Modus Tollens: Premis 1 (Jika P maka Q), Premis 2 (Tidak Q) → Kesimpulan sah: Tidak P.\n3. Silogisme Hipotetis: (Jika P maka Q) dan (Jika Q maka R) → Kesimpulan: Jika P maka R.',
        tip: 'Hati-hati Jebakan: Jika diketahui "Tidak P", kita TIDAK BOLEH menyimpulkan "Tidak Q".'
      },
      {
        heading: 'Penarikan Kesimpulan Kuantor (Semua & Sebagian)',
        body: 'Aturan Emas Kuantor:\n• Semua A adalah B + Sebagian C adalah A → Sebagian C adalah B.\n• Semua A adalah B + Semua B adalah C → Semua A adalah C.\n• Jika salah satu premis berkuantor "Sebagian/Beberapa", maka kesimpulan WAJIB memuat kata "Sebagian/Beberapa".',
        tip: 'Jangan pernah memilih opsi jawaban "Semua..." apabila salah satu kalimat soal menggunakan kata "Sebagian".'
      },
      {
        heading: 'Strategi Pola Deret Bilangan & Huruf',
        body: 'Langkah cepat membaca barisan bilangan:\n1. Cek selisih tetap (+4, +4, +4) atau selisih bertingkat (+2, +4, +6, +8).\n2. Cek rasio perkalian atau kombinasi seperti ×2 + 1 (contoh: 3, 7, 15, 31, 63 → 127).\n3. Jika barisan panjang (≥7 suku), cek pola lompat satu suku (larik ganjil & larik genap).',
        tip: 'Konversi huruf ke angka untuk deret abjad: A=1, E=5, J=10, O=15, T=20, Z=26.'
      },
      {
        heading: 'Analogi Verbal & Prinsip Himpunan Dua Kegiatan',
        body: 'Untuk soal analogi "Dokter : Pasien", buat kalimat penghubung spesifik: "Dokter menangani Pasien" → sepadan dengan "Hakim menangani Perkara".\nUntuk soal himpunan dua kegiatan: Total = n(A) + n(B) − n(Keduanya) + n(Tidak Keduanya).',
        tip: 'Contoh Tryout 1: 18 ikut debat, 15 karya tulis, 7 ikut keduanya → Total anggota = 18 + 15 − 7 = 26 orang.'
      },
      {
        heading: 'Penalaran Analitis: Duduk Berjajar & Meja Bundar (Premium)',
        body: 'Teknik matriks posisi untuk 5–8 objek duduk berjajar maupun melingkar, syarat bersebelahan vs tidak boleh bersebelahan, serta penjadwalan hari.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Evaluasi Argumen: Memperkuat, Memperlemah & Asumsi (Premium)',
        body: 'Cara membedakan fakta penguat sebab-akibat, variabel perancu (confounding factor), serta menemukan asumsi tersembunyi penulis.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Bank Latihan HOTS Penalaran Akademik + Pembahasan Kilat (Premium)',
        body: '30 paket latihan soal HOTS Penalaran Akademik terbaru beserta trik eliminasi opsi pengecoh dalam 20 detik.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      }
    ])
  },
  {
    id: 'MAT-UMP-2',
    track: 'UMPTKIN',
    subtestCode: 'UMP-PM',
    subtestName: 'Penalaran Matematika',
    order: 2,
    summary:
      'Modul E-Book aritmatika sosial, rasio perbandingan, persamaan linear, geometri, statistika rata-rata, dan peluang.',
    pdfUrl: '',
    pages: build8Pages('Penalaran Matematika', 'UMPTKIN', [
      {
        heading: 'Konsep Aritmatika Sosial & Diskon Bertingkat',
        body: 'Potongan harga (diskon) d% dari harga awal H menghasilkan Harga Bayar = H × (100% − d%).\nJika harga dinaikkan p% lalu didiskon d%, rumusnya: H_akhir = H × (1 + p/100) × (1 − d/100). Kenaikan 10% lalu diskon 10% TIDAK kembali ke harga semula melainkan menjadi 99% dari harga awal!',
        tip: 'Contoh: Rp200.000 naik 10% jadi Rp220.000 → diskon 10% menjadi Rp198.000.'
      },
      {
        heading: 'Rasio, Proporsi & Perbandingan Senilai / Berbalik Nilai',
        body: '• Perbandingan Senilai (jarak vs waktu, jumlah barang vs harga): a₁/a₂ = b₁/b₂.\n• Perbandingan Berbalik Nilai (jumlah pekerja vs hari selesai, kecepatan vs waktu): a₁ × b₁ = a₂ × b₂.\n• Pembagian Rasio A : B = m : n dari total T → Bagian B = [n / (m + n)] × T.',
        tip: 'Contoh: Rasio L : P = 3 : 5 dari 32 mahasiswa → Perempuan = (5/8) × 32 = 20 orang.'
      },
      {
        heading: 'Statistika Rata-rata & Nilai Susulan',
        body: 'Jumlah seluruh nilai = Rata-rata × Banyak data.\nUntuk mencari satu nilai yang belum diketahui dari rata-rata gabungan:\nNilai Baru = (Rata-rata Akhir × n_akhir) − (Rata-rata Awal × n_awal).',
        tip: 'Trik Selisih Cepat: Nilai Baru = Rata-rata Lama + n_akhir × (Rata-rata Baru − Rata-rata Lama).'
      },
      {
        heading: 'Persamaan Linear, Barisan Aritmetika & Geometri Dasar',
        body: '• Persamaan Linear: Pindahkan konstanta, cari nilai x, lalu substitusikan ke bentuk yang ditanyakan (misal 2x+5=17 → x=6 → 3x−4=14).\n• Barisan Aritmetika: Un = a + (n − 1)b.\n• Luas & Keliling Persegi Panjang: L = p × l dan K = 2(p + l).',
        tip: 'Barisan 5, 9, 13, 17 memiliki a = 5, b = 4 → Suku ke-10 = 5 + 9(4) = 41.'
      },
      {
        heading: 'Teori Peluang & Proporsi Persentase Bertahap',
        body: 'Peluang muncul kejadian A pada ruang sampel S adalah P(A) = n(A) / n(S).\nContoh pelemparan 1 dadu: angka genap {2, 4, 6} ada 3 dari 6 sisi → P = 3/6 = 1/2.\nPersentase bertahap: 25% dari 40 siswa = 10 siswa; 40% dari 10 siswa = 4 siswa.',
        tip: 'Pastikan hasil peluang selalu berada di rentang 0 sampai 1.'
      },
      {
        heading: 'Sistem Persamaan Linear Dua Variabel & Soal Cerita Zakat/Muamalah (Premium)',
        body: 'Metode eliminasi kilat tanpa mencari kedua variabel satu per satu serta perhitungan nisab zakat mal 2,5% dan bagi hasil mudharabah.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Kombinatorika, Permutasi & Pemilihan Delegasi Bersyarat (Premium)',
        body: 'Membedakan kapan memakai Permutasi (urutan diperhatikan) vs Kombinasi (tim/delegasi) beserta teknik komplemen "minimal 1 putri".',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Paket Drill 40 Soal Penalaran Matematika SSE UMPTKIN (Premium)',
        body: 'Kumpulan soal cerita numerasi konteks kampus PTKIN lengkap dengan pembahasan langkah demi langkah.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      }
    ])
  },
  {
    id: 'MAT-UMP-3',
    track: 'UMPTKIN',
    subtestCode: 'UMP-LM',
    subtestName: 'Literasi Membaca (Indonesia, Inggris, Arab)',
    order: 3,
    summary:
      'Modul E-Book terpadu Literasi Bahasa Indonesia, Reading Comprehension Bahasa Inggris, dan Wacana Dasar Bahasa Arab PTKIN.',
    pdfUrl: '',
    pages: build8Pages('Literasi Membaca', 'UMPTKIN', [
      {
        heading: 'Bahasa Indonesia: Gagasan Utama & Simpulan Kritis',
        body: 'Gagasan utama merangkum inti seluruh paragraf dan terletak pada kalimat utama (deduktif di awal, atau induktif ditandai kata "Oleh karena itu / Jadi" di akhir). Simpulan kritis harus mencakup seluruh poin penting bacaan tanpa menambah asumsi luar.',
        tip: 'Baca kalimat pertama dan kalimat terakhir paragraf lebih dulu sebelum melihat opsi A–E.'
      },
      {
        heading: 'Bahasa Indonesia: Kalimat Efektif & Paragraf Argumentasi',
        body: 'Ciri Kalimat Efektif:\n1. Memiliki Subjek & Predikat jelas.\n2. Hemat kata — hindari jamak ganda ("para mahasiswa-mahasiswa", "banyak buku-buku") dan sinonim beruntun ("adalah merupakan", "demi untuk").\n3. Dalam teks argumentasi, data dan fakta berfungsi memperkuat alasan & mendukung klaim penulis.',
        tip: 'Coret segera pilihan jawaban yang memakai kata "para" sekaligus kata ulang.'
      },
      {
        heading: 'Bahasa Inggris: Main Idea, Detail & Vocabulary in Context',
        body: '• Main Idea: Cari kalimat yang mencakup keseluruhan manfaat/topik teks, bukan sekadar satu contoh kecil.\n• Closest in Meaning: Uji substitusi kata ke dalam kalimat asli (misal "develop communication skills" → "improve").\n• Detail Question: Cocokkan kata kunci pertanyaan langsung ke kalimat spesifik di teks.',
        tip: 'Hindari opsi ekstrem berbahasa Inggris yang memuat kata "only", "never", atau "waste of time".'
      },
      {
        heading: 'Bahasa Inggris: Simple Present & Conditional Sentences',
        body: '• Simple Present: Subjek tunggal orang ketiga (He / She / It) menggunakan kata kerja berakhiran -s/-es (Contoh: "She goes to the library every day").\n• Conditional Tipe 0 / 1: "If + Simple Present, Subject + Simple Present / will + V1" (Contoh: "If students study consistently, they achieve better results").',
        tip: 'Perhatikan kata keterangan waktu seperti "every day", "consistently", atau "usually".'
      },
      {
        heading: 'Bahasa Arab Dasar: Kata Tanya & Mufradat Kampus',
        body: 'Kata Tanya Kunci Wacana Arab:\n• أَيْنَ (Ayna = Di mana) → Jawaban diawali إِلَى (ke) atau فِي (di).\n• مَا / مَاذَا (Apa), مَنْ (Siapa), مَتَى (Kapan), كَيْفَ (Bagaimana).\nKosakata Wajib: مَكْتَبَةٌ (Perpustakaan), مَدْرَسَةٌ (Sekolah), يَقْرَأُ (Membaca), يَكْتُبُ (Menulis), مُلَخَّصَاتٌ (Ringkasan), كَبِيرٌ (Besar) >< صَغِيرٌ (Kecil).',
        tip: 'Kalimat «اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ» bermakna "Bahasa Arab itu indah".'
      },
      {
        heading: 'Qawa’id Praktis: Mudzakkar-Muannats & Fi’il Mudhari’ (Premium)',
        body: 'Tabel cepat mencocokkan dhamir pelaku dengan awalan huruf mudhara’ah (أ - ن - ي - ت) serta kesesuaian sifat (na’at-man’ut) bertanda ta’ marbuthah.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: '100 Kosakata Bahasa Arab Paling Sering Keluar di UMPTKIN (Premium)',
        body: 'Daftar tematik kosakata pendidikan, ibadah, keluarga, profesi, dan antonim-sinonim populer soal SSE PTKIN.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Simulasi Teks Panjang 3 Bahasa + Pembahasan Terjemah Per Kata (Premium)',
        body: 'Latihan terpadu wacana Indonesia, Inggris, dan Arab berharakat maupun gundul tingkat dasar-menengah.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      }
    ])
  },
  {
    id: 'MAT-UMP-4',
    track: 'UMPTKIN',
    subtestCode: 'UMP-LAI',
    subtestName: 'Literasi Ajaran Islam',
    order: 4,
    summary:
      'Modul E-Book Al-Qur’an & Tajwid, Ulumul Hadis, Akidah Akhlak, Fikih Ibadah & Muamalah, Moderasi Beragama, dan SKI.',
    pdfUrl: '',
    pages: build8Pages('Literasi Ajaran Islam', 'UMPTKIN', [
      {
        heading: 'Sumber Hukum Islam: Al-Qur’an, Hadis, Ijma’ & Qiyas',
        body: '1. Al-Qur’an: Sumber hukum pertama dan utama umat Islam. Wahyu pertama adalah QS Al-‘Alaq ayat 1–5.\n2. Hadis / Sunnah: Sumber kedua yang berfungsi sebagai bayan (penjelas, perinci, dan penguat) ajaran Al-Qur’an.\n3. Ijma’ (kesepakatan ulama) & Qiyas (analogi hukum karena kesamaan ‘illat).',
        tip: 'Ingat urutan hierarki sumber hukum Islam: Al-Qur’an → Hadis → Ijma’ → Qiyas.'
      },
      {
        heading: 'Hukum Bacaan Tajwid: Nun Sukun/Tanwin & Mim Sukun',
        body: '• Izhar Halqi: Bertemu 6 huruf tenggorokan (ء هـ ع ح غ خ) dibaca jelas.\n• Idgham Bighunnah (ي ن م و) & Bilaghunnah (ل ر).\n• Iqlab: Bertemu huruf ب (ba’), bunyi berubah menjadi mim samar disertai dengung.\n• Ikhfa Haqiqi: Bertemu 15 huruf sisanya, dibaca samar berdengung.',
        tip: 'Hafalan cepat Iqlab: hanya memiliki 1 huruf saja, yaitu ب (ba’).'
      },
      {
        heading: 'Akidah & Akhlak: Rukun Iman, Malaikat & Sifat Rasul',
        body: '• Malaikat Penyampai Wahyu: Jibril (Mikail: rezeki, Israfil: sangkakala, Izrail: pencabut nyawa, Raqib-Atid: pencatat amal).\n• Sifat Wajib Rasul: Shiddiq (jujur/benar), Amanah (dapat dipercaya), Tabligh (menyampaikan), Fathanah (cerdas).\n• Contoh Amanah di kampus: mengelola dana kegiatan sesuai kesepakatan.',
        tip: 'Bedakan Shiddiq (jujur dalam perkataan/perbuatan) dengan Amanah (menjaga titipan/kepercayaan).'
      },
      {
        heading: 'Fikih Ibadah & Muamalah: Rukun Islam, Zakat, Puasa & Jual Beli',
        body: '• Urutan Rukun Islam: (1) Syahadat, (2) Salat, (3) Zakat, (4) Puasa Ramadan, (5) Haji bagi yang mampu.\n• Zakat Fitrah: Ditunaikan pada bulan Ramadan hingga sebelum salat Idulfitri.\n• Tujuan Puasa (QS Al-Baqarah: 183): Membentuk pribadi bertakwa (la’allakum tattaqun).\n• Prinsip Muamalah: Kejujuran, keadilan, transparan, dan saling ridha.',
        tip: 'Setiap transaksi yang mengandung gharar (ketidakjelasan/penipuan) dan riba dilarang dalam muamalah.'
      },
      {
        heading: 'Moderasi Beragama (Wasathiyah), Ukhuwah & Sejarah Hijriah',
        body: '• Toleransi (Tasamuh): Menghormati pemeluk agama lain dan bekerja sama dalam urusan sosial tanpa mengorbankan/mencampuradukkan akidah.\n• QS Al-Hujurat ayat 13: Manusia diciptakan berbangsa-bangsa dan bersuku-suku agar saling mengenal (lita’arafu).\n• Ukhuwah Islamiyah: Persaudaraan sesama umat Islam (Wathaniyah: sebangsa, Insaniyah/Basyariyah: sesama manusia).\n• Kalender Hijriah: Didasarkan pada peristiwa hijrah Nabi Muhammad saw. dari Makkah ke Madinah.',
        tip: 'Tema Moderasi Beragama selalu keluar setiap tahun pada seleksi resmi Kemenag RI!'
      },
      {
        heading: 'Fikih Mawaris (Waris), Munakahat & Ekonomi Syariah Kontemporer (Premium)',
        body: 'Ringkasan ahli waris dzawil furudh, rukun nikah, serta akad mudharabah, musyarakah, murabahah, dan wakaf uang.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Sejarah Peradaban Islam: Khulafaur Rasyidin hingga Islam Nusantara (Premium)',
        body: 'Peta capaian masa Abu Bakar, Umar, Utsman, Ali, Dinasti Umayyah-Abbasiyah, serta jalur masuknya Islam & peran Wali Songo di Indonesia.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      },
      {
        heading: 'Paket Prediksi 50 Soal Literasi Ajaran Islam & Ayat Tematik (Premium)',
        body: 'Kumpulan ayat-ayat Al-Qur’an bertema ilmu pengetahuan, keadilan, musyawarah, dan lingkungan hidup beserta tafsir ringkasnya.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN 2027.'
      }
    ])
  },

  // ================= B. SNBT - UTBK (7 MENU SUBTES) =================
  ...[
    ['MAT-SNBT-1', 'SNBT-PU', '1. Penalaran Umum (PU)', 'Penalaran Induktif, Deduktif, dan Kuantitatif untuk mengevaluasi argumen serta tren tabel/grafik.'],
    ['MAT-SNBT-2', 'SNBT-PPU', '2. Pengetahuan & Pemahaman Umum (PPU)', 'Keluasan kosakata, makna kontekstual, sinonim-antonim, frasa setara, dan hubungan antarkalimat.'],
    ['MAT-SNBT-3', 'SNBT-PBM', '3. Pemahaman Bacaan & Menulis (PBM)', 'Kaidah EYD Edisi V, kata baku, tanda baca koma/titik, huruf kapital, dan kepaduan kalimat efektif.'],
    ['MAT-SNBT-4', 'SNBT-PK', '4. Pengetahuan Kuantitatif (PK)', 'Konsep aljabar, fungsi komposisi-invers, geometri bidang, peluang, dan analisis kecukupan dua pernyataan data.'],
    ['MAT-SNBT-5', 'SNBT-LBI', '5. Literasi dalam Bahasa Indonesia (LBI)', 'Evaluasi bacaan panjang sains-humaniora, tabel pernyataan Benar/Salah sesuai wacana, serta sintesis dua teks.'],
    ['MAT-SNBT-6', 'SNBT-LBE', '6. Literasi dalam Bahasa Inggris (LBE)', 'Reading comprehension akademik & opinion thread: author’s purpose, tone, inference, dan restatement.'],
    ['MAT-SNBT-7', 'SNBT-PM', '7. Penalaran Matematika (PM)', 'Pemodelan matematika situasi dunia nyata (tarif, optimasi kapasitas, geometri ruang, dan perbandingan skala).']
  ].map(([id, code, name, summary], sIdx) => ({
    id,
    track: 'SNBT',
    subtestCode: code,
    subtestName: name,
    order: sIdx + 1,
    summary,
    pdfUrl: '',
    pages: build8Pages(name, 'SNBT - UTBK', [
      {
        heading: `Peta Kisi-Kisi & Karakter Soal ${name}`,
        body: `${summary} Pada UTBK-SNBT terbaru, subtes ini menekankan ketepatan penalaran konsep dibanding hafalan semata. Manajemen waktu rata-rata adalah 60–90 detik per butir soal.`,
        tip: 'Kerjakan soal bertipe teks pendek atau tabel ringkas lebih dulu untuk mengamankan skor IRT.'
      },
      {
        heading: 'Konsep Inti & Pola Pertanyaan Paling Sering Muncul (Bagian 1)',
        body: 'Identifikasi kata kunci pada kalimat pertanyaan sebelum membaca keseluruhan pengantar soal. Eliminasi dua pilihan jawaban yang jelas menyimpang dari ruang lingkup topik utama atau melanggar kaidah dasar.',
        tip: 'Gunakan teknik eliminasi silang agar akurasi tebakan terukur meningkat di atas 75%.'
      },
      {
        heading: 'Rumus Praktis & Kaidah Baku Wajib Hafal (Bagian 2)',
        body: 'Pahami hubungan ekuivalensi logika, struktur subjek-predikat kalimat baku EYD V, maupun sifat operasi aljabar dan proporsi. Pastikan satuan dan konteks kalimat tetap konsisten dari awal hingga simpulan akhir.',
        tip: 'Catat kesalahan berulang pada buku saku evaluasi setiap selesai mengerjakan satu paket tryout.'
      },
      {
        heading: 'Bedah Contoh Soal Standar UTBK-SNBT & Langkah Penyelesaian',
        body: 'Langkah 1: Petakan informasi yang diketahui dari soal.\nLangkah 2: Hubungkan dengan konsep inti subtes.\nLangkah 3: Uji kecocokan hasil terhadap ke-5 opsi A–E secara objektif tanpa asumsi tambahan di luar teks/data.',
        tip: 'Jawaban yang benar pada soal literasi selalu memiliki pijakan bukti eksplisit maupun implisit di dalam teks.'
      },
      {
        heading: 'Daftar Jebakan Pengecoh (Distractor) yang Wajib Dihindari',
        body: 'Pengecoh paling umum pada UTBK-SNBT adalah pernyataan yang terdengar benar di kehidupan sehari-hari tetapi tidak dibahas di dalam bacaan, atau hasil hitung antara yang belum disubstitusikan ke pertanyaan akhir.',
        tip: 'Selalu baca ulang 4 kata terakhir pada kalimat pertanyaan sebelum mengklik pilihan jawaban!'
      },
      {
        heading: `Strategi Skor Tinggi IRT 750+ pada ${name} (Premium)`,
        body: 'Pembahasan mendalam bobot soal HOTS, teknik pengerjaan dua putaran, dan latihan soal prediksi intensif.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN & SNBT 2027.'
      },
      {
        heading: 'Bank Rumus & Ringkasan Lengkap Satu Subtes Penuh (Premium)',
        body: 'Rangkuman komprehensif seluruh bab dari kelas X–XII yang diringkas padat siap cetak PDF.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN & SNBT 2027.'
      },
      {
        heading: 'Drill Latihan Mandiri + Kunci Pembahasan Per Opsi (Premium)',
        body: 'Paket latihan mandiri terstruktur lengkap dengan pembahasan mengapa opsi A–E benar atau salah.',
        tip: 'Modul Lengkap E-Book Premium INFO UMPTKIN & SNBT 2027.'
      }
    ])
  }))
];
