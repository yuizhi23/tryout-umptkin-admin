// Rangkuman Materi Belajar:
// A. UMPTKIN (4 Menu Subtes Resmi)
// B. SNBT - UTBK (7 Menu Subtes Resmi)
// Seluruh isi dapat ditambah, diedit, atau dihapus oleh Admin melalui Panel Admin.

export const INITIAL_STUDY_MATERIALS = [
  // ================= A. UMPTKIN (4 MENU SUBTES) =================
  {
    id: 'MAT-UMP-1',
    track: 'UMPTKIN',
    subtestCode: 'UMP-PA',
    subtestName: 'Penalaran Akademik',
    order: 1,
    summary:
      'Mengukur kemampuan berpikir logis, analitis, silogisme deduktif, analogi verbal, serta pola deret bilangan/huruf.',
    keyPoints: [
      'Modus Ponens: Jika P → Q dan P benar, maka Q pasti benar.',
      'Modus Tollens: Jika P → Q dan ~Q benar, maka ~P pasti benar.',
      'Kuantor Sebagian: Jika "Semua A adalah B" dan "Sebagian C adalah A", kesimpulannya "Sebagian C adalah B".',
      'Pola Deret: Cek selisih tingkat 1, selisih tingkat 2, rasio perkalian, atau kombinasi (×2 + 1).',
      'Inklusi-Eksklusi 2 Himpunan: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).'
    ],
    exampleQuestion:
      'Semua penerima beasiswa memiliki IPK ≥ 3,50. Sebagian pengurus organisasi menerima beasiswa. Simpulan: Sebagian pengurus organisasi memiliki IPK ≥ 3,50.',
    pdfUrl: ''
  },
  {
    id: 'MAT-UMP-2',
    track: 'UMPTKIN',
    subtestCode: 'UMP-PM',
    subtestName: 'Penalaran Matematika',
    order: 2,
    summary:
      'Mengukur kemampuan pemecahan masalah kuantitatif kontekstual: aritmatika sosial, rasio, aljabar, geometri, statistika, dan peluang.',
    keyPoints: [
      'Diskon & Kenaikan Bertingkat: Harga akhir = Harga awal × (1 + p%) × (1 − d%).',
      'Rata-rata Gabungan: Total Nilai = Rata-rata × Banyak Data.',
      'Barisan Aritmetika: Un = a + (n − 1)b; Jumlah Sn = n/2 × (2a + (n − 1)b).',
      'Kecepatan Rata-rata: Jarak (s) = Kecepatan (v) × Waktu (t).',
      'Peluang Kejadian A: P(A) = n(A) / n(S), dengan 0 ≤ P(A) ≤ 1.'
    ],
    exampleQuestion:
      'Harga buku Rp80.000 diskon 15% → potongan Rp12.000 → harga bayar Rp68.000.',
    pdfUrl: ''
  },
  {
    id: 'MAT-UMP-3',
    track: 'UMPTKIN',
    subtestCode: 'UMP-LM',
    subtestName: 'Literasi Membaca (Indonesia, Inggris, Arab)',
    order: 3,
    summary:
      'Mengukur pemahaman gagasan utama, simpulan kritis, kalimat efektif Bahasa Indonesia, reading comprehension Bahasa Inggris, dan wacana dasar Bahasa Arab.',
    keyPoints: [
      'Bahasa Indonesia: Gagasan utama berada pada kalimat utama (awal/akhir paragraf); hindari pemborosan kata pada kalimat efektif.',
      'Bahasa Inggris: Main idea merangkum keseluruhan isi teks; perhatikan subject-verb agreement & conditional sentences.',
      'Bahasa Arab: Kuasai kata tanya dasar — أَيْنَ (di mana), مَا/مَاذَا (apa), مَنْ (siapa), مَتَى (kapan), كَيْفَ (bagaimana).',
      'Kesesuaian Na’at-Man’ut & Mubtada-Khabar: Misal اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ (muannats dengan ta’ marbuthah).',
      'Mufradat Kampus & Ibadah: مَكْتَبَةٌ (perpustakaan), يَقْرَأُ (membaca), يَكْتُبُ (menulis), كَبِيرٌ >< صَغِيرٌ.'
    ],
    exampleQuestion:
      '«يَذْهَبُ أَحْمَدُ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ» artinya: Ahmad pergi ke perpustakaan setiap hari.',
    pdfUrl: ''
  },
  {
    id: 'MAT-UMP-4',
    track: 'UMPTKIN',
    subtestCode: 'UMP-LAI',
    subtestName: 'Literasi Ajaran Islam',
    order: 4,
    summary:
      'Mengukur penguasaan dasar Al-Qur’an & Tajwid, Ulumul Hadis, Akidah Akhlak, Fikih Ibadah & Muamalah, Moderasi Beragama, serta Sejarah Kebudayaan Islam.',
    keyPoints: [
      'Sumber Hukum Islam: Al-Qur’an (utama), Hadis (penjelas/bayan), Ijma’, dan Qiyas.',
      'Hukum Nun Sukun/Tanwin: Izhar (ح خ ع غ ه ء), Idgham, Iqlab (bertemu ب menjadi mim berdengung), Ikhfa.',
      'Sifat Wajib Rasul: Shiddiq (jujur), Amanah (terpercaya), Tabligh (menyampaikan), Fathanah (cerdas).',
      'Moderasi Beragama (Wasathiyah): Toleransi (tasamuh) menghormati sesama dalam urusan sosial tanpa mencampuradukkan akidah.',
      'Ayat-ayat Kunci: QS Al-‘Alaq 1–5 (wahyu pertama), QS Al-Baqarah 183 (tujuan puasa: takwa), QS Al-Hujurat 13 (lita’arafu / saling mengenal).'
    ],
    exampleQuestion:
      'Nun sukun/tanwin bertemu huruf ب seperti pada مِنْ بَعْدِ dibaca dengan hukum Iqlab.',
    pdfUrl: ''
  },

  // ================= B. SNBT - UTBK (7 MENU SUBTES) =================
  {
    id: 'MAT-SNBT-1',
    track: 'SNBT',
    subtestCode: 'SNBT-PU',
    subtestName: '1. Penalaran Umum (PU)',
    order: 1,
    summary:
      'Meliputi Penalaran Induktif, Penalaran Deduktif, dan Penalaran Kuantitatif untuk mengevaluasi argumen serta pola data.',
    keyPoints: [
      'Penalaran Deduktif: Gunakan ekuivalensi implikasi P → Q ≡ ~Q → ~P ≡ ~P ∨ Q.',
      'Memperkuat & Memperlemah Argumen: Cari fakta yang mendukung/mematahkan asumsi penghubung sebab-akibat.',
      'Penalaran Induktif: Generalisasi berdasarkan kecenderungan data tabel atau grafik tanpa melompat melampaui bukti.',
      'Penalaran Kuantitatif: Operasi cepat pecahan, rasio, dan pola barisan dua larik.'
    ],
    exampleQuestion:
      'Jika ekspor naik maka cadangan devisa meningkat. Cadangan devisa tidak meningkat → Ekspor tidak naik.',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-2',
    track: 'SNBT',
    subtestCode: 'SNBT-PPU',
    subtestName: '2. Pengetahuan & Pemahaman Umum (PPU)',
    order: 2,
    summary:
      'Mengukur keluasan kosakata, makna kontekstual, sinonim-antonim, hubungan antarkalimat, dan makna imbuhan/frasa.',
    keyPoints: [
      'Makna Leksikal vs Kontekstual: Makna kata sangat bergantung pada kalimat tempat kata tersebut digunakan.',
      'Perubahan Makna: Meluas, menyempit, ameliorasi, peyorasi, sinestesia, dan asosiasi.',
      'Hubungan Antarkalimat: Penegasan (bahkan), pertentangan (namun, akan tetapi), konsekuensi (oleh sebab itu).',
      'Pola Frasa Setara: Pastikan struktur frase berpasangan memiliki kelas kata yang sejajar.'
    ],
    exampleQuestion:
      'Kata "mereduksi" dalam konteks kebijakan emisi bermakna "mengurangi/menekan".',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-3',
    track: 'SNBT',
    subtestCode: 'SNBT-PBM',
    subtestName: '3. Pemahaman Bacaan & Menulis (PBM)',
    order: 3,
    summary:
      'Mengukur kaidah EYD Edisi V, tanda baca, huruf kapital/miring, kata baku, kepaduan paragraf, dan kalimat efektif.',
    keyPoints: [
      'Kata Baku Penting: "praktik", "risiko", "sistem", "analisis", "kualitas", "aktivitas", "objektif", "hierarki".',
      'Penulisan "di": Dipisah jika menunjukkan tempat (di kampus, di rumah); digabung jika awalan pasif (ditulis, dibaca).',
      'Kalimat Efektif: Wajib memiliki minimal Subjek + Predikat jelas, hemat kata, dan paralel.',
      'Tanda Koma: Dipakai sebelum konjungsi intrakalimat pertentangan (..., tetapi / ..., sedangkan) dan setelah konjungsi antarkalimat (Oleh karena itu, ...).'
    ],
    exampleQuestion:
      'Penulisan yang baku menurut EYD V: "Para peneliti menganalisis risiko sistemik di laboratorium."',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-4',
    track: 'SNBT',
    subtestCode: 'SNBT-PK',
    subtestName: '4. Pengetahuan Kuantitatif (PK)',
    order: 4,
    summary:
      'Mengukur konsep matematika murni & kecukupan data: aljabar, fungsi, matriks, geometri koordinat, himpunan, dan peluang.',
    keyPoints: [
      'Kecukupan Data (Pernyataan 1 & 2): Uji pernyataan (1) saja dulu, lalu pernyataan (2) saja secara terpisah sebelum menggabungkannya.',
      'Fungsi Komposisi & Invers: (f ∘ g)(x) = f(g(x)); jika f(x) = (ax+b)/(cx+d) maka f⁻¹(x) = (−dx+b)/(cx−a).',
      'Persamaan Kuadrat ax² + bx + c = 0: x₁ + x₂ = −b/a dan x₁ · x₂ = c/a.',
      'Sudut & Segitiga: Jumlah sudut segitiga 180°, teorema Pythagoras a² + b² = c².'
    ],
    exampleQuestion:
      'Jika f(x) = 2x + 3 dan g(x) = x − 1, maka (f ∘ g)(4) = f(3) = 9.',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-5',
    track: 'SNBT',
    subtestCode: 'SNBT-LBI',
    subtestName: '5. Literasi dalam Bahasa Indonesia (LBI)',
    order: 5,
    summary:
      'Mengukur kemampuan memahami, mengevaluasi, dan merefleksikan teks panjang (sains populer, sosial humaniora, sastra, dan infografik).',
    keyPoints: [
      'Baca pertanyaan lebih dulu sebelum memindai (scanning) kata kunci pada bacaan panjang.',
      'Pernyataan Benar/Salah Berdasarkan Teks: Jangan gunakan asumsi luar yang tidak tertulis atau tersirat di bacaan.',
      'Sikap & Nada Penulis: Optimistis, kritis, netral/informatif, prihatin, atau persuasif.',
      'Sintesis Dua Teks: Temukan persamaan topik dan perbedaan sudut pandang antara Teks 1 dan Teks 2.'
    ],
    exampleQuestion:
      'Menentukan akurasi lima pernyataan tabel Benar/Salah berdasarkan wacana kebijakan energi terbarukan.',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-6',
    track: 'SNBT',
    subtestCode: 'SNBT-LBE',
    subtestName: '6. Literasi dalam Bahasa Inggris (LBE)',
    order: 6,
    summary:
      'Mengukur kemampuan membaca kritis teks akademik & thread diskusi berbahasa Inggris: author’s purpose, tone, inference, restatement.',
    keyPoints: [
      'Author’s Purpose: To inform/explain, to argue/persuade, to compare, to criticize, or to highlight.',
      'Inference Question: Pilih kesimpulan logis terdekat dari fakta teks; hindari kata ekstrem seperti "always", "never", "completely".',
      'Thread / Opinion Forum: Pahami siapa yang setuju (agree), menambahkan contoh, atau membantah topik pembuka.',
      'Paraphrase / Restatement: Pertahankan inti sebab-akibat kalimat asli dengan sinonim yang setara.'
    ],
    exampleQuestion:
      'Identifying which commenter in an academic forum provides empirical evidence supporting the original post.',
    pdfUrl: ''
  },
  {
    id: 'MAT-SNBT-7',
    track: 'SNBT',
    subtestCode: 'SNBT-PM',
    subtestName: '7. Penalaran Matematika (PM)',
    order: 7,
    summary:
      'Mengukur kemampuan memodelkan situasi dunia nyata ke dalam matematika (literasi numerasi ala PISA/AKM).',
    keyPoints: [
      'Terjemahkan cerita/tabel tarif/denah menjadi model persamaan atau pertidaksamaan matematika.',
      'Perhatikan satuan ukuran (jam vs menit, meter vs cm, ribuan vs jutaan pada grafik).',
      'Optimasi Biaya & Kapasitas: Gunakan pembulatan ke atas (ceiling) untuk jumlah kendaraan/kemasan, dan pembulatan ke bawah (floor) untuk daya beli.',
      'Geometri Ruang Kontekstual: Volume tabung πr²t, balok p×l×t, dan perbandingan skala peta.'
    ],
    exampleQuestion:
      'Menghitung kombinasi paket tiket rombongan paling hemat untuk 46 siswa berdasarkan tabel harga grup.',
    pdfUrl: ''
  }
];
