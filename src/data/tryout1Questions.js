// 50 Soal Resmi TRYOUT 1 UMPTKIN 2027 beserta Kunci & Pembahasan
// Subtes: Penalaran Akademik (1-10), Penalaran Matematika (11-20),
// Literasi Membaca (21-35: B. Indonesia, B. Inggris, B. Arab), Literasi Ajaran Islam (36-50)

export const TRYOUT_1_QUESTIONS = [
  // A. PENALARAN AKADEMIK (1 - 10)
  {
    id: 'TO1-01',
    packageId: 'TO-1',
    number: 1,
    subtest: 'Penalaran Akademik',
    category: 'Silogisme & Penarikan Kesimpulan',
    difficulty: 'Sedang',
    questionText:
      'Semua peserta yang lolos seleksi administrasi berhak mengikuti ujian. Sebagian pendaftar dari sekolah X lolos seleksi administrasi. Kesimpulan yang tepat adalah …',
    options: [
      { key: 'A', text: 'Semua pendaftar sekolah X mengikuti ujian' },
      { key: 'B', text: 'Sebagian pendaftar sekolah X berhak mengikuti ujian' },
      { key: 'C', text: 'Tidak ada pendaftar sekolah X yang mengikuti ujian' },
      { key: 'D', text: 'Semua peserta ujian berasal dari sekolah X' },
      { key: 'E', text: 'Pendaftar sekolah X pasti diterima' }
    ],
    correctKey: 'B',
    explanation:
      'Premis menyatakan sebagian pendaftar sekolah X lolos administrasi. Karena setiap yang lolos berhak mengikuti ujian, sebagian pendaftar sekolah X berhak mengikuti ujian. Tidak ada dasar untuk menyimpulkan semuanya.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-02',
    packageId: 'TO-1',
    number: 2,
    subtest: 'Penalaran Akademik',
    category: 'Pola Bilangan',
    difficulty: 'Mudah',
    questionText: 'Perhatikan pola bilangan: 3, 7, 15, 31, 63, … Bilangan berikutnya adalah …',
    options: [
      { key: 'A', text: '95' },
      { key: 'B', text: '111' },
      { key: 'C', text: '123' },
      { key: 'D', text: '127' },
      { key: 'E', text: '129' }
    ],
    correctKey: 'D',
    explanation:
      'Setiap suku diperoleh dengan mengalikan 2 lalu menambah 1: 3×2+1=7, 7×2+1=15, dan seterusnya. Jadi 63×2+1 = 127.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-03',
    packageId: 'TO-1',
    number: 3,
    subtest: 'Penalaran Akademik',
    category: 'Logika Deduktif (Modus Tollens)',
    difficulty: 'Mudah',
    questionText:
      'Jika hujan deras, jalan depan kampus tergenang. Jalan depan kampus tidak tergenang. Berdasarkan pernyataan tersebut, kesimpulan yang sah adalah …',
    options: [
      { key: 'A', text: 'Hujan deras terjadi' },
      { key: 'B', text: 'Tidak hujan deras' },
      { key: 'C', text: 'Kampus sedang libur' },
      { key: 'D', text: 'Jalan selalu kering' },
      { key: 'E', text: 'Hujan hanya turun sebentar' }
    ],
    correctKey: 'B',
    explanation:
      'Bentuk logikanya: jika P maka Q; ternyata bukan Q. Dengan modus tollens, dapat disimpulkan bukan P, yaitu tidak terjadi hujan deras.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-04',
    packageId: 'TO-1',
    number: 4,
    subtest: 'Penalaran Akademik',
    category: 'Penalaran Analitis',
    difficulty: 'Sedang',
    questionText:
      'Lima mahasiswa, K, L, M, N, dan O, duduk berjajar. K di sebelah kiri L. M di sebelah kanan L. N berada di paling kiri. O berada di antara K dan M. Urutan yang mungkin dari kiri ke kanan adalah …',
    options: [
      { key: 'A', text: 'N - K - O - L - M' },
      { key: 'B', text: 'N - L - K - O - M' },
      { key: 'C', text: 'K - N - O - L - M' },
      { key: 'D', text: 'N - K - L - M - O' },
      { key: 'E', text: 'N - O - K - L - M' }
    ],
    correctKey: 'A',
    explanation:
      'N harus paling kiri. K di kiri L, M di kanan L, dan O di antara K dan M. Urutan N-K-O-L-M memenuhi seluruh syarat.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-05',
    packageId: 'TO-1',
    number: 5,
    subtest: 'Penalaran Akademik',
    category: 'Evaluasi Sebab-Akibat',
    difficulty: 'Sedang',
    questionText:
      'Sebuah perpustakaan memperpanjang jam layanan. Setelah kebijakan itu diterapkan, jumlah kunjungan meningkat. Namun, pada waktu yang sama perpustakaan juga menambah koleksi buku baru. Pernyataan paling tepat adalah …',
    options: [
      { key: 'A', text: 'Perpanjangan jam layanan pasti satu-satunya penyebab kenaikan' },
      { key: 'B', text: 'Penambahan buku tidak berpengaruh' },
      { key: 'C', text: 'Kenaikan kunjungan mungkin dipengaruhi kedua kebijakan' },
      { key: 'D', text: 'Jumlah kunjungan sebenarnya menurun' },
      { key: 'E', text: 'Data tersebut membuktikan jam layanan tidak penting' }
    ],
    correctKey: 'C',
    explanation:
      'Dua perubahan terjadi bersamaan. Tanpa data pembanding, tidak dapat dipastikan faktor tunggal penyebab kenaikan. Kedua kebijakan mungkin berkontribusi.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-06',
    packageId: 'TO-1',
    number: 6,
    subtest: 'Penalaran Akademik',
    category: 'Analogi Verbal',
    difficulty: 'Mudah',
    questionText: 'Kata yang memiliki hubungan paling dekat dengan pasangan “dokter : pasien” adalah …',
    options: [
      { key: 'A', text: 'Guru : sekolah' },
      { key: 'B', text: 'Petani : sawah' },
      { key: 'C', text: 'Hakim : perkara' },
      { key: 'D', text: 'Penulis : kertas' },
      { key: 'E', text: 'Nelayan : perahu' }
    ],
    correctKey: 'C',
    explanation:
      'Dokter menangani pasien; hubungan peran dan objek yang ditangani paling sepadan dengan hakim yang menangani perkara.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-07',
    packageId: 'TO-1',
    number: 7,
    subtest: 'Penalaran Akademik',
    category: 'Perbandingan & Urutan',
    difficulty: 'Mudah',
    questionText:
      'Jika nilai A lebih tinggi daripada B, nilai C lebih rendah daripada B, dan nilai D lebih tinggi daripada A, urutan dari tertinggi ke terendah adalah …',
    options: [
      { key: 'A', text: 'A - D - B - C' },
      { key: 'B', text: 'D - A - B - C' },
      { key: 'C', text: 'D - B - A - C' },
      { key: 'D', text: 'B - D - A - C' },
      { key: 'E', text: 'C - B - A - D' }
    ],
    correctKey: 'B',
    explanation:
      'D > A > B > C. D lebih tinggi dari A, A lebih tinggi dari B, dan B lebih tinggi dari C.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-08',
    packageId: 'TO-1',
    number: 8,
    subtest: 'Penalaran Akademik',
    category: 'Interpretasi Data Persentase',
    difficulty: 'Mudah',
    questionText:
      'Sebuah laporan menyatakan bahwa 70% mahasiswa menggunakan transportasi umum. Dari 200 mahasiswa yang disurvei, jumlah pengguna transportasi umum adalah …',
    options: [
      { key: 'A', text: '70' },
      { key: 'B', text: '100' },
      { key: 'C', text: '120' },
      { key: 'D', text: '140' },
      { key: 'E', text: '170' }
    ],
    correctKey: 'D',
    explanation: '70% dari 200 = 0,70 × 200 = 140 mahasiswa.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-09',
    packageId: 'TO-1',
    number: 9,
    subtest: 'Penalaran Akademik',
    category: 'Analisis Argumen & Asumsi',
    difficulty: 'Sedang',
    questionText:
      'Pernyataan: “Mahasiswa yang rajin membaca cenderung memiliki kosakata lebih luas.” Asumsi yang paling mendasari pernyataan tersebut adalah …',
    options: [
      { key: 'A', text: 'Semua mahasiswa membaca buku yang sama' },
      { key: 'B', text: 'Membaca memberi paparan terhadap kata-kata baru' },
      { key: 'C', text: 'Kosakata tidak dapat dipelajari' },
      { key: 'D', text: 'Mahasiswa tidak menggunakan kamus' },
      { key: 'E', text: 'Semua bacaan memiliki tingkat kesulitan sama' }
    ],
    correctKey: 'B',
    explanation:
      'Hubungan yang diajukan masuk akal jika aktivitas membaca mempertemukan pembaca dengan kata-kata baru dan konteks penggunaannya.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-10',
    packageId: 'TO-1',
    number: 10,
    subtest: 'Penalaran Akademik',
    category: 'Himpunan (Inklusi-Eksklusi)',
    difficulty: 'Sedang',
    questionText:
      'Dalam sebuah kelompok, setiap anggota mengikuti minimal satu dari dua kegiatan: debat atau karya tulis. Sebanyak 18 orang mengikuti debat, 15 orang mengikuti karya tulis, dan 7 orang mengikuti keduanya. Jumlah anggota kelompok adalah …',
    options: [
      { key: 'A', text: '19' },
      { key: 'B', text: '23' },
      { key: 'C', text: '26' },
      { key: 'D', text: '33' },
      { key: 'E', text: '40' }
    ],
    correctKey: 'C',
    explanation:
      'Gunakan prinsip inklusi-eksklusi: 18 + 15 − 7 = 26 orang. Peserta yang mengikuti kedua kegiatan tidak boleh dihitung dua kali.',
    createdAt: '2026-12-27'
  },

  // B. PENALARAN MATEMATIKA (11 - 20)
  {
    id: 'TO1-11',
    packageId: 'TO-1',
    number: 11,
    subtest: 'Penalaran Matematika',
    category: 'Aritmatika Sosial',
    difficulty: 'Mudah',
    questionText: 'Harga sebuah buku Rp80.000 mendapat diskon 15%. Harga setelah diskon adalah …',
    options: [
      { key: 'A', text: 'Rp60.000' },
      { key: 'B', text: 'Rp64.000' },
      { key: 'C', text: 'Rp68.000' },
      { key: 'D', text: 'Rp70.000' },
      { key: 'E', text: 'Rp72.000' }
    ],
    correctKey: 'C',
    explanation: 'Diskon = 15% × 80.000 = 12.000. Harga akhir = 80.000 − 12.000 = Rp68.000.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-12',
    packageId: 'TO-1',
    number: 12,
    subtest: 'Penalaran Matematika',
    category: 'Rasio & Perbandingan',
    difficulty: 'Mudah',
    questionText:
      'Perbandingan jumlah mahasiswa laki-laki dan perempuan adalah 3:5. Jika jumlah seluruh mahasiswa 32 orang, jumlah mahasiswa perempuan adalah …',
    options: [
      { key: 'A', text: '12' },
      { key: 'B', text: '15' },
      { key: 'C', text: '18' },
      { key: 'D', text: '20' },
      { key: 'E', text: '24' }
    ],
    correctKey: 'D',
    explanation:
      'Jumlah bagian = 3 + 5 = 8. Satu bagian = 32 ÷ 8 = 4. Perempuan = 5 × 4 = 20 orang.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-13',
    packageId: 'TO-1',
    number: 13,
    subtest: 'Penalaran Matematika',
    category: 'Statistika Rata-rata',
    difficulty: 'Mudah',
    questionText:
      'Rata-rata nilai lima mahasiswa adalah 76. Empat nilai yang diketahui: 70, 75, 80, dan 85. Nilai mahasiswa kelima adalah …',
    options: [
      { key: 'A', text: '65' },
      { key: 'B', text: '68' },
      { key: 'C', text: '70' },
      { key: 'D', text: '72' },
      { key: 'E', text: '75' }
    ],
    correctKey: 'C',
    explanation:
      'Jumlah lima nilai = 5 × 76 = 380. Jumlah empat nilai = 310. Nilai kelima = 380 − 310 = 70.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-14',
    packageId: 'TO-1',
    number: 14,
    subtest: 'Penalaran Matematika',
    category: 'Kecepatan, Jarak, dan Waktu',
    difficulty: 'Mudah',
    questionText:
      'Sebuah kendaraan menempuh 150 km dalam 3 jam dengan kecepatan tetap. Dalam 5 jam, jarak yang ditempuh adalah …',
    options: [
      { key: 'A', text: '200 km' },
      { key: 'B', text: '225 km' },
      { key: 'C', text: '250 km' },
      { key: 'D', text: '275 km' },
      { key: 'E', text: '300 km' }
    ],
    correctKey: 'C',
    explanation: 'Kecepatan = 150 ÷ 3 = 50 km/jam. Dalam 5 jam jarak = 50 × 5 = 250 km.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-15',
    packageId: 'TO-1',
    number: 15,
    subtest: 'Penalaran Matematika',
    category: 'Persamaan Linear',
    difficulty: 'Mudah',
    questionText: 'Jika 2x + 5 = 17, nilai 3x − 4 adalah …',
    options: [
      { key: 'A', text: '10' },
      { key: 'B', text: '12' },
      { key: 'C', text: '14' },
      { key: 'D', text: '16' },
      { key: 'E', text: '18' }
    ],
    correctKey: 'C',
    explanation: '2x = 12 sehingga x = 6. Maka 3x − 4 = 18 − 4 = 14.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-16',
    packageId: 'TO-1',
    number: 16,
    subtest: 'Penalaran Matematika',
    category: 'Geometri Datar',
    difficulty: 'Mudah',
    questionText:
      'Sebuah taman berbentuk persegi panjang memiliki panjang 18 m dan lebar 12 m. Luas taman adalah …',
    options: [
      { key: 'A', text: '30 m²' },
      { key: 'B', text: '60 m²' },
      { key: 'C', text: '108 m²' },
      { key: 'D', text: '216 m²' },
      { key: 'E', text: '240 m²' }
    ],
    correctKey: 'D',
    explanation: 'Luas persegi panjang = panjang × lebar = 18 × 12 = 216 m².',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-17',
    packageId: 'TO-1',
    number: 17,
    subtest: 'Penalaran Matematika',
    category: 'Peluang',
    difficulty: 'Mudah',
    questionText:
      'Peluang muncul angka genap ketika sebuah dadu bersisi enam dilempar sekali adalah …',
    options: [
      { key: 'A', text: '1/6' },
      { key: 'B', text: '1/3' },
      { key: 'C', text: '1/2' },
      { key: 'D', text: '2/3' },
      { key: 'E', text: '5/6' }
    ],
    correctKey: 'C',
    explanation:
      'Angka genap adalah 2, 4, dan 6. Ada 3 hasil yang diinginkan dari 6 kemungkinan, jadi peluang = 3/6 = 1/2.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-18',
    packageId: 'TO-1',
    number: 18,
    subtest: 'Penalaran Matematika',
    category: 'Persentase Bertingkat',
    difficulty: 'Sedang',
    questionText:
      'Sebuah toko menaikkan harga barang Rp200.000 sebesar 10%, lalu memberi diskon 10% dari harga baru. Harga akhirnya adalah …',
    options: [
      { key: 'A', text: 'Rp180.000' },
      { key: 'B', text: 'Rp198.000' },
      { key: 'C', text: 'Rp200.000' },
      { key: 'D', text: 'Rp202.000' },
      { key: 'E', text: 'Rp220.000' }
    ],
    correctKey: 'B',
    explanation:
      'Setelah naik: 200.000 × 1,10 = 220.000. Setelah diskon: 220.000 × 0,90 = Rp198.000. Kenaikan dan penurunan persentase tidak saling meniadakan karena dasar hitungnya berbeda.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-19',
    packageId: 'TO-1',
    number: 19,
    subtest: 'Penalaran Matematika',
    category: 'Barisan Aritmetika',
    difficulty: 'Mudah',
    questionText: 'Diketahui barisan aritmetika 5, 9, 13, 17, … Suku ke-10 adalah …',
    options: [
      { key: 'A', text: '37' },
      { key: 'B', text: '39' },
      { key: 'C', text: '41' },
      { key: 'D', text: '43' },
      { key: 'E', text: '45' }
    ],
    correctKey: 'C',
    explanation: 'Suku pertama a = 5 dan beda b = 4. U10 = 5 + (10 − 1) × 4 = 5 + 36 = 41.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-20',
    packageId: 'TO-1',
    number: 20,
    subtest: 'Penalaran Matematika',
    category: 'Proporsi & Persentase',
    difficulty: 'Sedang',
    questionText:
      'Sebuah kelas memiliki 40 siswa. Sebanyak 25% mengikuti klub sains. Dari anggota klub sains, 40% adalah perempuan. Jumlah perempuan anggota klub sains adalah …',
    options: [
      { key: 'A', text: '2' },
      { key: 'B', text: '4' },
      { key: 'C', text: '6' },
      { key: 'D', text: '8' },
      { key: 'E', text: '10' }
    ],
    correctKey: 'B',
    explanation:
      'Anggota klub sains = 25% × 40 = 10 siswa. Perempuan = 40% × 10 = 4 siswa.',
    createdAt: '2026-12-27'
  },

  // C. LITERASI MEMBACA (21 - 35: Bahasa Indonesia, Bahasa Inggris, Bahasa Arab)
  {
    id: 'TO1-21',
    packageId: 'TO-1',
    number: 21,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Indonesia — Gagasan Utama',
    difficulty: 'Mudah',
    questionText:
      'Bacalah teks berikut:\n“Ruang terbuka hijau di perkotaan berperan menyerap polutan, menurunkan suhu, dan menyediakan ruang interaksi warga. Karena itu, keberadaannya perlu dipertahankan melalui perencanaan kota yang berkelanjutan.”\n\nGagasan utama teks tersebut adalah …',
    options: [
      { key: 'A', text: 'Kota membutuhkan gedung tinggi' },
      { key: 'B', text: 'Ruang terbuka hijau memiliki manfaat penting dan perlu dijaga' },
      { key: 'C', text: 'Polutan hanya berasal dari kendaraan' },
      { key: 'D', text: 'Warga kota tidak memiliki ruang interaksi' },
      { key: 'E', text: 'Perencanaan kota harus mengutamakan jalan raya' }
    ],
    correctKey: 'B',
    explanation:
      'Kalimat kedua menegaskan perlunya mempertahankan ruang terbuka hijau. Kalimat pertama menjelaskan manfaat yang menjadi alasan utama.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-22',
    packageId: 'TO-1',
    number: 22,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Indonesia — Makna Kata',
    difficulty: 'Mudah',
    questionText:
      'Bacalah teks berikut:\n“Ruang terbuka hijau di perkotaan berperan menyerap polutan, menurunkan suhu, dan menyediakan ruang interaksi warga. Karena itu, keberadaannya perlu dipertahankan melalui perencanaan kota yang berkelanjutan.”\n\nMakna kata “berkelanjutan” pada teks tersebut paling dekat dengan …',
    options: [
      { key: 'A', text: 'Sementara' },
      { key: 'B', text: 'Terencana untuk jangka panjang' },
      { key: 'C', text: 'Mahal' },
      { key: 'D', text: 'Tidak berubah sama sekali' },
      { key: 'E', text: 'Bersifat pribadi' }
    ],
    correctKey: 'B',
    explanation:
      'Berkelanjutan berarti dapat berlangsung terus dalam jangka panjang dengan mempertimbangkan dampaknya.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-23',
    packageId: 'TO-1',
    number: 23,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Indonesia — Simpulan Wacana',
    difficulty: 'Sedang',
    questionText:
      'Bacalah teks:\n“Membaca secara kritis tidak hanya menuntut pembaca memahami isi, tetapi juga menilai bukti, mengenali sudut pandang, dan memeriksa keandalan sumber.”\n\nSimpulan yang tepat adalah …',
    options: [
      { key: 'A', text: 'Membaca kritis hanya menghafal isi' },
      { key: 'B', text: 'Semua sumber harus ditolak' },
      { key: 'C', text: 'Membaca kritis melibatkan pemahaman dan evaluasi informasi' },
      { key: 'D', text: 'Bukti tidak diperlukan dalam bacaan' },
      { key: 'E', text: 'Sudut pandang penulis selalu salah' }
    ],
    correctKey: 'C',
    explanation:
      'Teks menyebutkan beberapa aktivitas membaca kritis: memahami, menilai bukti, mengenali sudut pandang, dan memeriksa sumber.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-24',
    packageId: 'TO-1',
    number: 24,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Indonesia — Kalimat Efektif',
    difficulty: 'Sedang',
    questionText: 'Kalimat efektif terdapat pada pilihan …',
    options: [
      { key: 'A', text: 'Para mahasiswa-mahasiswa sedang berdiskusi bersama-sama' },
      { key: 'B', text: 'Demi untuk kelulusan, ia belajar' },
      { key: 'C', text: 'Mahasiswa itu menyampaikan pendapat dengan jelas' },
      { key: 'D', text: 'Ia adalah merupakan ketua kelas' },
      { key: 'E', text: 'Banyak buku-buku tersimpan di rak' }
    ],
    correctKey: 'C',
    explanation:
      'Pilihan C tidak mengandung pemborosan kata. Pilihan lain menggunakan bentuk jamak ganda atau kata yang berlebihan.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-25',
    packageId: 'TO-1',
    number: 25,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Indonesia — Paragraf Argumentasi',
    difficulty: 'Mudah',
    questionText: 'Dalam paragraf argumentasi, fungsi data dan fakta adalah …',
    options: [
      { key: 'A', text: 'Menggantikan seluruh pendapat penulis' },
      { key: 'B', text: 'Memperkuat alasan dan mendukung klaim' },
      { key: 'C', text: 'Membuat tulisan lebih panjang' },
      { key: 'D', text: 'Mengaburkan topik' },
      { key: 'E', text: 'Menjadi hiasan paragraf' }
    ],
    correctKey: 'B',
    explanation:
      'Data dan fakta berfungsi sebagai bukti yang memperkuat alasan sehingga klaim penulis lebih dapat dipercaya.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-26',
    packageId: 'TO-1',
    number: 26,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Inggris — Main Idea',
    difficulty: 'Mudah',
    questionText:
      'Read the passage:\n“Many universities encourage students to join volunteer programs. Through volunteering, students can develop communication skills, learn teamwork, and understand social problems in their communities.”\n\nWhat is the main idea?',
    options: [
      { key: 'A', text: 'Volunteering is a waste of time' },
      { key: 'B', text: 'Universities should stop student activities' },
      { key: 'C', text: 'Volunteering provides educational and social benefits' },
      { key: 'D', text: 'Students only volunteer to get money' },
      { key: 'E', text: 'Social problems cannot be solved' }
    ],
    correctKey: 'C',
    explanation:
      'The passage lists communication, teamwork, and social awareness as benefits of volunteering. Therefore, the main idea is the benefits of volunteering.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-27',
    packageId: 'TO-1',
    number: 27,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Inggris — Vocabulary in Context',
    difficulty: 'Mudah',
    questionText:
      'Read the passage:\n“Many universities encourage students to join volunteer programs. Through volunteering, students can develop communication skills, learn teamwork, and understand social problems in their communities.”\n\nThe word “develop” in the passage is closest in meaning to …',
    options: [
      { key: 'A', text: 'Improve' },
      { key: 'B', text: 'Destroy' },
      { key: 'C', text: 'Avoid' },
      { key: 'D', text: 'Forget' },
      { key: 'E', text: 'Reduce' }
    ],
    correctKey: 'A',
    explanation:
      '“Develop skills” means to build or improve abilities. Thus, “improve” is the closest meaning.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-28',
    packageId: 'TO-1',
    number: 28,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Inggris — Reading Detail',
    difficulty: 'Mudah',
    questionText:
      'Read the passage:\n“Many universities encourage students to join volunteer programs. Through volunteering, students can develop communication skills, learn teamwork, and understand social problems in their communities.”\n\nAccording to the passage, volunteering helps students understand …',
    options: [
      { key: 'A', text: 'Only academic theories' },
      { key: 'B', text: 'Social problems in their communities' },
      { key: 'C', text: 'How to avoid teamwork' },
      { key: 'D', text: 'University finances' },
      { key: 'E', text: 'Foreign languages' }
    ],
    correctKey: 'B',
    explanation:
      'The final part explicitly says students learn to understand social problems in their communities.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-29',
    packageId: 'TO-1',
    number: 29,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Inggris — Grammar',
    difficulty: 'Mudah',
    questionText: 'Choose the grammatically correct sentence.',
    options: [
      { key: 'A', text: 'She go to the library every day.' },
      { key: 'B', text: 'She goes to the library every day.' },
      { key: 'C', text: 'She going to the library every day.' },
      { key: 'D', text: 'She gone to the library every day.' },
      { key: 'E', text: 'She to go the library every day.' }
    ],
    correctKey: 'B',
    explanation:
      'For a third-person singular subject in the simple present, the verb takes -s or -es: “She goes.”',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-30',
    packageId: 'TO-1',
    number: 30,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Inggris — Conditional Sentence',
    difficulty: 'Sedang',
    questionText:
      'Complete the sentence: “If students study consistently, they _____ better results.”',
    options: [
      { key: 'A', text: 'achieve' },
      { key: 'B', text: 'achieves' },
      { key: 'C', text: 'achieved yesterday' },
      { key: 'D', text: 'achieving' },
      { key: 'E', text: 'has achieve' }
    ],
    correctKey: 'A',
    explanation:
      'Zero/general conditional truth structure with plural subject “they” uses the simple present plural verb “achieve”.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-31',
    packageId: 'TO-1',
    number: 31,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Arab — Pemahaman Wacana',
    difficulty: 'Sedang',
    questionText:
      'اِقْرَأِ النَّصَّ: «يَذْهَبُ أَحْمَدُ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ. يَقْرَأُ الْكُتُبَ وَيَكْتُبُ الْمُلَخَّصَاتِ.»\nأَيْنَ يَذْهَبُ أَحْمَدُ كُلَّ يَوْمٍ؟',
    options: [
      { key: 'A', text: 'إِلَى الْمَدْرَسَةِ' },
      { key: 'B', text: 'إِلَى السُّوقِ' },
      { key: 'C', text: 'إِلَى الْمَكْتَبَةِ' },
      { key: 'D', text: 'إِلَى الْمَسْجِدِ' },
      { key: 'E', text: 'إِلَى الْبَيْتِ' }
    ],
    correctKey: 'C',
    explanation:
      'Pertanyaan "أَيْنَ" menanyakan tempat. Dalam teks disebutkan "إِلَى الْمَكْتَبَةِ" yang berarti ke perpustakaan.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-32',
    packageId: 'TO-1',
    number: 32,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Arab — Mufradat (Kosakata)',
    difficulty: 'Mudah',
    questionText:
      'اِقْرَأِ النَّصَّ: «يَذْهَبُ أَحْمَدُ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ. يَقْرَأُ الْكُتُبَ وَيَكْتُبُ الْمُلَخَّصَاتِ.»\nمَا مَعْنَى كَلِمَةِ «يَقْرَأُ»؟',
    options: [
      { key: 'A', text: 'Menulis' },
      { key: 'B', text: 'Membaca' },
      { key: 'C', text: 'Mengajar' },
      { key: 'D', text: 'Mendengar' },
      { key: 'E', text: 'Berjalan' }
    ],
    correctKey: 'B',
    explanation: 'Kata kerja "يَقْرَأُ" (yaqra’u) berarti membaca.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-33',
    packageId: 'TO-1',
    number: 33,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Arab — Melengkapi Kalimat',
    difficulty: 'Sedang',
    questionText:
      'اِقْرَأِ النَّصَّ: «يَذْهَبُ أَحْمَدُ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ. يَقْرَأُ الْكُتُبَ وَيَكْتُبُ الْمُلَخَّصَاتِ.»\nأَحْمَدُ يَكْتُبُ ______.',
    options: [
      { key: 'A', text: 'الْمُلَخَّصَاتِ' },
      { key: 'B', text: 'السَّيَّارَةَ' },
      { key: 'C', text: 'الطَّعَامَ' },
      { key: 'D', text: 'الْبَابَ' },
      { key: 'E', text: 'النَّافِذَةَ' }
    ],
    correctKey: 'A',
    explanation:
      'Teks menyebut "يَكْتُبُ الْمُلَخَّصَاتِ", artinya menulis ringkasan. Bentuk objek yang tepat adalah "الْمُلَخَّصَاتِ".',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-34',
    packageId: 'TO-1',
    number: 34,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Arab — Terjemah Kalimat',
    difficulty: 'Mudah',
    questionText: 'Pilih arti kalimat «اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ» yang tepat.',
    options: [
      { key: 'A', text: 'Bahasa Inggris itu sulit' },
      { key: 'B', text: 'Bahasa Arab itu indah' },
      { key: 'C', text: 'Bahasa Arab itu jauh' },
      { key: 'D', text: 'Buku itu baru' },
      { key: 'E', text: 'Sekolah itu besar' }
    ],
    correctKey: 'B',
    explanation:
      '"اللُّغَةُ الْعَرَبِيَّةُ" berarti bahasa Arab, sedangkan "جَمِيلَةٌ" berarti indah/cantik.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-35',
    packageId: 'TO-1',
    number: 35,
    subtest: 'Literasi Membaca',
    category: 'Bahasa Arab — Antonim (Lawan Kata)',
    difficulty: 'Mudah',
    questionText: 'Lawan kata «كَبِيرٌ» adalah …',
    options: [
      { key: 'A', text: 'طَوِيلٌ' },
      { key: 'B', text: 'قَرِيبٌ' },
      { key: 'C', text: 'صَغِيرٌ' },
      { key: 'D', text: 'جَمِيلٌ' },
      { key: 'E', text: 'جَدِيدٌ' }
    ],
    correctKey: 'C',
    explanation: '"كَبِيرٌ" berarti besar. Lawan katanya adalah "صَغِيرٌ" yang berarti kecil.',
    createdAt: '2026-12-27'
  },

  // D. LITERASI AJARAN ISLAM (36 - 50)
  {
    id: 'TO1-36',
    packageId: 'TO-1',
    number: 36,
    subtest: 'Literasi Ajaran Islam',
    category: 'Sumber Hukum Islam',
    difficulty: 'Mudah',
    questionText:
      'Sumber utama ajaran Islam yang menjadi pedoman pertama bagi umat Islam adalah …',
    options: [
      { key: 'A', text: 'Ijma’' },
      { key: 'B', text: 'Qiyas' },
      { key: 'C', text: 'Al-Qur’an' },
      { key: 'D', text: 'Istihsan' },
      { key: 'E', text: 'Urf' }
    ],
    correctKey: 'C',
    explanation:
      'Al-Qur’an merupakan sumber utama ajaran Islam. Sumber lain seperti hadis, ijma’, dan qiyas digunakan sebagai landasan setelahnya sesuai kedudukannya.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-37',
    packageId: 'TO-1',
    number: 37,
    subtest: 'Literasi Ajaran Islam',
    category: 'Ulumul Qur’an & Sejarah Wahyu',
    difficulty: 'Mudah',
    questionText: 'Wahyu pertama yang diterima Nabi Muhammad saw. terdapat dalam …',
    options: [
      { key: 'A', text: 'QS Al-Fatihah ayat 1–7' },
      { key: 'B', text: 'QS Al-Baqarah ayat 1–5' },
      { key: 'C', text: 'QS Al-‘Alaq ayat 1–5' },
      { key: 'D', text: 'QS Al-Ikhlas ayat 1–4' },
      { key: 'E', text: 'QS An-Nas ayat 1–6' }
    ],
    correctKey: 'C',
    explanation:
      'Wahyu pertama adalah lima ayat awal Surah Al-‘Alaq, dimulai dengan perintah “Iqra’”.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-38',
    packageId: 'TO-1',
    number: 38,
    subtest: 'Literasi Ajaran Islam',
    category: 'Ulumul Hadis',
    difficulty: 'Mudah',
    questionText: 'Hadis secara umum berfungsi terhadap Al-Qur’an sebagai …',
    options: [
      { key: 'A', text: 'Penghapus seluruh isi Al-Qur’an' },
      { key: 'B', text: 'Penjelas dan perinci ajaran Al-Qur’an' },
      { key: 'C', text: 'Pengganti Al-Qur’an' },
      { key: 'D', text: 'Sumber yang bertentangan dengan Al-Qur’an' },
      { key: 'E', text: 'Catatan sejarah semata' }
    ],
    correctKey: 'B',
    explanation:
      'Hadis menjelaskan (bayan), merinci, dan memberi contoh penerapan ajaran Al-Qur’an dalam kehidupan.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-39',
    packageId: 'TO-1',
    number: 39,
    subtest: 'Literasi Ajaran Islam',
    category: 'Fikih Ibadah',
    difficulty: 'Mudah',
    questionText: 'Rukun Islam yang kedua adalah …',
    options: [
      { key: 'A', text: 'Syahadat' },
      { key: 'B', text: 'Salat' },
      { key: 'C', text: 'Zakat' },
      { key: 'D', text: 'Puasa' },
      { key: 'E', text: 'Haji' }
    ],
    correctKey: 'B',
    explanation:
      'Urutan rukun Islam: syahadat, salat, zakat, puasa Ramadan, dan haji bagi yang mampu.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-40',
    packageId: 'TO-1',
    number: 40,
    subtest: 'Literasi Ajaran Islam',
    category: 'Akidah Akhlak',
    difficulty: 'Mudah',
    questionText: 'Sikap jujur dalam Islam dikenal dengan istilah …',
    options: [
      { key: 'A', text: 'Amanah' },
      { key: 'B', text: 'Shiddiq' },
      { key: 'C', text: 'Tabligh' },
      { key: 'D', text: 'Fathanah' },
      { key: 'E', text: 'Hasad' }
    ],
    correctKey: 'B',
    explanation:
      'Shiddiq berarti benar atau jujur. Amanah berarti dapat dipercaya, tabligh berarti menyampaikan, dan fathanah berarti cerdas.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-41',
    packageId: 'TO-1',
    number: 41,
    subtest: 'Literasi Ajaran Islam',
    category: 'Fikih Zakat',
    difficulty: 'Mudah',
    questionText: 'Zakat fitrah ditunaikan pada bulan …',
    options: [
      { key: 'A', text: 'Muharam' },
      { key: 'B', text: 'Safar' },
      { key: 'C', text: 'Ramadan hingga sebelum salat Idulfitri' },
      { key: 'D', text: 'Rajab' },
      { key: 'E', text: 'Dzulhijjah' }
    ],
    correctKey: 'C',
    explanation:
      'Zakat fitrah diwajibkan pada bulan Ramadan dan ditunaikan paling lambat sebelum pelaksanaan salat Idulfitri.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-42',
    packageId: 'TO-1',
    number: 42,
    subtest: 'Literasi Ajaran Islam',
    category: 'Sejarah Kebudayaan Islam',
    difficulty: 'Mudah',
    questionText:
      'Peristiwa hijrah Nabi Muhammad saw. dari Makkah ke Madinah menjadi dasar penanggalan …',
    options: [
      { key: 'A', text: 'Masehi' },
      { key: 'B', text: 'Hijriah' },
      { key: 'C', text: 'Jawa' },
      { key: 'D', text: 'Saka' },
      { key: 'E', text: 'Qamariah modern' }
    ],
    correctKey: 'B',
    explanation:
      'Kalender Hijriah ditetapkan pada masa Khalifah Umar bin Khattab dengan menjadikan peristiwa hijrah sebagai titik awal perhitungan tahun.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-43',
    packageId: 'TO-1',
    number: 43,
    subtest: 'Literasi Ajaran Islam',
    category: 'Moderasi Beragama',
    difficulty: 'Mudah',
    questionText: 'Sikap toleransi dalam kehidupan beragama berarti …',
    options: [
      { key: 'A', text: 'Mencampuradukkan semua tata cara ibadah' },
      { key: 'B', text: 'Memaksa orang lain mengikuti keyakinan kita' },
      { key: 'C', text: 'Menghormati pemeluk agama lain tanpa mengorbankan akidah' },
      { key: 'D', text: 'Menganggap semua perbedaan harus dihapus' },
      { key: 'E', text: 'Menolak bekerja sama dalam urusan sosial' }
    ],
    correctKey: 'C',
    explanation:
      'Toleransi berarti menghormati hak dan perbedaan orang lain. Dalam urusan sosial dapat bekerja sama, sambil tetap menjaga keyakinan dan ibadah masing-masing.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-44',
    packageId: 'TO-1',
    number: 44,
    subtest: 'Literasi Ajaran Islam',
    category: 'Ilmu Tajwid',
    difficulty: 'Sedang',
    questionText:
      'Dalam ilmu tajwid, nun sukun atau tanwin bertemu huruf ب dibaca dengan hukum …',
    options: [
      { key: 'A', text: 'Izhar' },
      { key: 'B', text: 'Idgham bila ghunnah' },
      { key: 'C', text: 'Iqlab' },
      { key: 'D', text: 'Ikhfa' },
      { key: 'E', text: 'Qalqalah' }
    ],
    correctKey: 'C',
    explanation:
      'Nun sukun atau tanwin jika bertemu huruf ba’ (ب) berubah bunyi menjadi mim samar disertai dengung; hukumnya iqlab.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-45',
    packageId: 'TO-1',
    number: 45,
    subtest: 'Literasi Ajaran Islam',
    category: 'Tafsir Ayat Ibadah',
    difficulty: 'Mudah',
    questionText:
      'Tujuan utama puasa Ramadan sebagaimana disebutkan dalam QS Al-Baqarah ayat 183 adalah membentuk …',
    options: [
      { key: 'A', text: 'Kekayaan' },
      { key: 'B', text: 'Ketakwaan' },
      { key: 'C', text: 'Kekuatan fisik semata' },
      { key: 'D', text: 'Ketenaran' },
      { key: 'E', text: 'Kemenangan politik' }
    ],
    correctKey: 'B',
    explanation:
      'Ayat tersebut menyatakan kewajiban puasa agar orang beriman mencapai derajat takwa (لَعَلَّكُمْ تَتَّقُونَ).',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-46',
    packageId: 'TO-1',
    number: 46,
    subtest: 'Literasi Ajaran Islam',
    category: 'Ukhuwah dalam Islam',
    difficulty: 'Mudah',
    questionText: 'Makna ukhuwah Islamiyah adalah …',
    options: [
      { key: 'A', text: 'Persaudaraan sesama manusia saja' },
      { key: 'B', text: 'Persaudaraan sesama umat Islam' },
      { key: 'C', text: 'Persaingan antarumat' },
      { key: 'D', text: 'Hubungan perdagangan' },
      { key: 'E', text: 'Hubungan kekerabatan satu keluarga' }
    ],
    correctKey: 'B',
    explanation: 'Ukhuwah Islamiyah berarti persaudaraan berdasarkan ikatan keislaman.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-47',
    packageId: 'TO-1',
    number: 47,
    subtest: 'Literasi Ajaran Islam',
    category: 'Fikih Muamalah',
    difficulty: 'Mudah',
    questionText:
      'Dalam muamalah, prinsip dasar transaksi yang sesuai ajaran Islam adalah …',
    options: [
      { key: 'A', text: 'Mengandung penipuan' },
      { key: 'B', text: 'Dilakukan atas dasar kerelaan dan kejujuran' },
      { key: 'C', text: 'Memastikan salah satu pihak dirugikan' },
      { key: 'D', text: 'Menyembunyikan cacat barang' },
      { key: 'E', text: 'Mengambil hak orang lain' }
    ],
    correctKey: 'B',
    explanation:
      'Transaksi yang baik dilakukan secara adil, jujur, transparan, dan atas dasar saling ridha (‘an taradhin) tanpa penipuan atau kezaliman.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-48',
    packageId: 'TO-1',
    number: 48,
    subtest: 'Literasi Ajaran Islam',
    category: 'Akidah — Iman kepada Malaikat',
    difficulty: 'Mudah',
    questionText: 'Nama malaikat yang bertugas menyampaikan wahyu adalah …',
    options: [
      { key: 'A', text: 'Mikail' },
      { key: 'B', text: 'Israfil' },
      { key: 'C', text: 'Izrail' },
      { key: 'D', text: 'Jibril' },
      { key: 'E', text: 'Raqib' }
    ],
    correctKey: 'D',
    explanation: 'Malaikat Jibril bertugas menyampaikan wahyu Allah kepada para nabi dan rasul.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-49',
    packageId: 'TO-1',
    number: 49,
    subtest: 'Literasi Ajaran Islam',
    category: 'Etika & Akhlak Mahasiswa',
    difficulty: 'Mudah',
    questionText: 'Salah satu contoh perilaku amanah di lingkungan kampus adalah …',
    options: [
      { key: 'A', text: 'Menyalin tugas teman dan mengakuinya' },
      { key: 'B', text: 'Menggunakan uang organisasi untuk kepentingan pribadi' },
      { key: 'C', text: 'Menjaga dan menggunakan dana kegiatan sesuai kesepakatan' },
      { key: 'D', text: 'Menyebarkan informasi yang belum jelas' },
      { key: 'E', text: 'Mengabaikan tanggung jawab kelompok' }
    ],
    correctKey: 'C',
    explanation:
      'Amanah berarti menjaga kepercayaan dan menunaikan tanggung jawab. Mengelola dana sesuai kesepakatan merupakan contoh konkret amanah.',
    createdAt: '2026-12-27'
  },
  {
    id: 'TO1-50',
    packageId: 'TO-1',
    number: 50,
    subtest: 'Literasi Ajaran Islam',
    category: 'Tafsir Ayat Sosial',
    difficulty: 'Mudah',
    questionText:
      'Surah Al-Hujurat ayat 13 menjelaskan bahwa manusia diciptakan berbangsa-bangsa dan bersuku-suku agar …',
    options: [
      { key: 'A', text: 'Saling merendahkan' },
      { key: 'B', text: 'Saling mengenal' },
      { key: 'C', text: 'Saling bermusuhan' },
      { key: 'D', text: 'Membentuk kasta' },
      { key: 'E', text: 'Menguasai kelompok lain' }
    ],
    correctKey: 'B',
    explanation:
      'Ayat tersebut menyebut tujuan perbedaan bangsa dan suku adalah لِتَعَارَفُوا (lita’arafu), yaitu agar saling mengenal. Kemuliaan di sisi Allah ditentukan oleh ketakwaan.',
    createdAt: '2026-12-27'
  }
];
