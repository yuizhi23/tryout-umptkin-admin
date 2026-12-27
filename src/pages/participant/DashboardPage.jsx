import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardCheck,
  TrendingUp,
  CalendarDays,
  Trophy,
  ArrowRight,
  Megaphone,
  ClipboardList,
  GraduationCap,
  MonitorPlay,
  BookOpenCheck,
  BarChart3,
  BookMarked,
  Brain,
  Briefcase,
  Building2,
  Award,
  MessageSquareQuote,
  MessageCircle,
  Target,
  Clock,
  FileText,
  Sparkles
} from 'lucide-react';

export const DashboardPage = () => {
  const {
    currentUser,
    siteSettings,
    packages,
    examHistory,
    rankings,
    announcements,
    aptitudeResult,
    navigateTo
  } = useApp();

  const myHistory = examHistory.filter(
    (h) => !currentUser || h.studentId === currentUser.id || h.studentName === currentUser.name
  );
  const completedCount = myHistory.length;
  const avgScore =
    completedCount > 0
      ? (myHistory.reduce((acc, cur) => acc + Number(cur.score || 0), 0) / completedCount).toFixed(1)
      : '0,0';

  const to1Ranks = rankings
    .filter((r) => r.packageId === 'TO-1')
    .sort((a, b) => b.score - a.score);
  const myRankIdx = to1Ranks.findIndex(
    (r) => r.isCurrentUser || (currentUser && r.name === currentUser.name)
  );
  const nationalRank = myRankIdx >= 0 ? myRankIdx + 1 : '-';

  // Compute learning progress percentage
  const activeTryoutCount = packages.filter((p) => !p.isLocked).length || 1;
  const progressPct = Math.min(
    100,
    Math.round(
      Math.min(50, (completedCount / activeTryoutCount) * 45) +
        (aptitudeResult ? 25 : 15) +
        (currentUser?.targetPTKIN ? 20 : 0)
    )
  );

  const featuredPkg = packages.find((p) => p.id === 'TO-1') || packages[0];
  const hasDoneFeatured = myHistory.some((h) => h.packageId === featuredPkg?.id);

  const quickMenus = [
    { id: 'paket-tryout', label: 'Paket Tryout', icon: ClipboardList },
    { id: 'paket-bimbel', label: 'Paket Bimbel', icon: GraduationCap },
    { id: 'paket-simulasi', label: 'Paket Simulasi', icon: MonitorPlay },
    { id: 'pembahasan', label: 'Pembahasan', icon: BookOpenCheck },
    { id: 'hasil-analisis', label: 'Hasil & Analisis', icon: BarChart3 },
    { id: 'ranking', label: 'Ranking Nasional', icon: Trophy },
    { id: 'rangkuman-materi', label: 'Rangkuman Materi', icon: BookMarked },
    { id: 'tes-bakat-minat', label: 'Tes Bakat & Minat', icon: Brain },
    ...(siteSettings.enableMajorsMenu !== false
      ? [{ id: 'rekomendasi-jurusan', label: 'Rekomendasi Jurusan', icon: Briefcase }]
      : []),
    { id: 'rekomendasi-kampus', label: '59 Kampus PTKIN', icon: Building2 },
    { id: 'sertifikat', label: 'Sertifikat', icon: Award },
    { id: 'grup-whatsapp', label: 'Grup WhatsApp', icon: MessageCircle }
  ];

  // SVG Ring Parameters
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="space-y-5">
      {/* 1. HERO BANNER ISLAMI HIJAU (Sesuai Desain Referensi) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#34D399]/70 border border-emerald-200/80 p-6 sm:p-8 shadow-sm">
        {/* Mosque & Clouds Vector Illustration */}
        <svg
          viewBox="0 0 420 180"
          className="hidden md:block absolute right-4 bottom-0 h-44 w-auto pointer-events-none opacity-90"
        >
          {/* Soft Dome & Campus Mosque Architecture */}
          <ellipse cx="210" cy="172" rx="195" ry="14" fill="#059669" opacity="0.22" />
          {/* Left Minaret */}
          <rect x="92" y="55" width="16" height="110" rx="3" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
          <polygon points="100,28 89,55 111,55" fill="#059669" />
          <circle cx="100" cy="24" r="3" fill="#047857" />
          {/* Right Minaret */}
          <rect x="292" y="48" width="16" height="117" rx="3" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
          <polygon points="300,22 289,48 311,48" fill="#059669" />
          <circle cx="300" cy="18" r="3" fill="#047857" />
          {/* Main Building */}
          <rect x="118" y="88" width="164" height="77" rx="4" fill="#FFFFFF" stroke="#047857" strokeWidth="1.5" />
          {/* Center Grand Dome */}
          <path d="M155,88 C155,46 245,46 245,88 Z" fill="#10B981" stroke="#047857" strokeWidth="1.5" />
          <circle cx="200" cy="44" r="4" fill="#047857" />
          {/* Side Domes */}
          <path d="M124,88 C124,68 154,68 154,88 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />
          <path d="M246,88 C246,68 276,68 276,88 Z" fill="#34D399" stroke="#047857" strokeWidth="1.2" />
          {/* Islamic Arches */}
          {[134, 162, 190, 218, 246].map((x, idx) => (
            <path
              key={idx}
              d={`M${x},165 L${x},118 C${x},106 ${x + 18},106 ${x + 18},118 L${x + 18},165 Z`}
              fill={idx === 2 ? '#065F46' : '#A7F3D0'}
            />
          ))}
          {/* Trees */}
          <circle cx="78" cy="150" r="16" fill="#059669" />
          <circle cx="115" cy="154" r="13" fill="#047857" />
          <circle cx="284" cy="154" r="14" fill="#047857" />
          <circle cx="322" cy="148" r="17" fill="#059669" />
        </svg>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-emerald-800 text-[11px] font-bold shadow-2xs mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Assalamu’alaikum, {currentUser?.name || 'Pejuang PTKIN'}!
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-emerald-950 tracking-tight leading-tight">
            {siteSettings.heroGreeting || 'Selamat Datang di INFO UMPTKIN 2027'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-900/85 mt-1.5 max-w-md leading-relaxed font-medium">
            {siteSettings.heroSubtitle ||
              'Persiapkan dirimu dengan latihan terbaik untuk meraih kampus PTKIN impian!'}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('paket-tryout')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-md shadow-emerald-900/15 transition-all cursor-pointer"
            >
              <span>Mulai Tryout Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('paket-bimbel')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/90 hover:bg-white text-emerald-900 text-xs font-bold border border-emerald-300 transition-all cursor-pointer"
            >
              <span>Lihat Jadwal Bimbel</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. 4 KARTU METRIK RINGKASAN */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => navigateTo('hasil-analisis')}
          className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex items-center justify-between text-left group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
                {String(completedCount).padStart(2, '0')}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1">Tryout Diikuti</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors hidden sm:block" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('hasil-analisis')}
          className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex items-center justify-between text-left group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
                {String(avgScore).replace('.', ',')}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1">Rata-rata Skor</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors hidden sm:block" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('rangkuman-materi')}
          className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex items-center justify-between text-left group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
                {currentUser?.studyDays || 12}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1">Hari Belajar</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors hidden sm:block" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('ranking')}
          className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex items-center justify-between text-left group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
                #{nationalRank}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1">Peringkat Nasional</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors hidden sm:block" />
        </button>
      </div>

      {/* 3. BARIS TENGAH + KARTU CTA KANAN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-9 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Progres Belajar Anda */}
            <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                  <span>Progres Belajar Anda</span>
                </h3>
                <button
                  type="button"
                  onClick={() => navigateTo('rangkuman-materi')}
                  className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  Lihat Materi →
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="transparent"
                      stroke="#D1FAE5"
                      strokeWidth="10"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="transparent"
                      stroke="#059669"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                  <span className="absolute text-lg font-black text-emerald-900">
                    {progressPct}%
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800 leading-snug">
                    Target: {currentUser?.targetPTKIN || 'Kampus PTKIN Impian'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    Prodi: {currentUser?.targetMajor || 'Pilih di Profil Saya'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('rangkuman-materi')}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <span>Lanjutkan Belajar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tryout Terbaru */}
            <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-emerald-600" />
                  <span>Tryout Terbaru</span>
                </h3>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    hasDoneFeatured
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {hasDoneFeatured ? 'Selesai Dikerjakan' : 'Tersedia'}
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-700 shrink-0">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-extrabold text-slate-900 truncate">
                    {featuredPkg?.name || 'Tryout 1 UMPTKIN 2027'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-500 mt-1">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-emerald-600" />
                      {featuredPkg?.questionCount || 50} Soal
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {featuredPkg?.durationMinutes || 100} Menit
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('paket-tryout')}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Buka Paket →
                    </button>
                    {hasDoneFeatured && (
                      <button
                        type="button"
                        onClick={() => navigateTo('hasil-analisis')}
                        className="px-3 py-1.5 rounded-full text-slate-600 hover:text-emerald-700 text-[11px] font-bold cursor-pointer"
                      >
                        Lihat Hasil
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pengumuman Terbaru + Menu Utama Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Pengumuman Terbaru */}
            <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-emerald-100 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-emerald-600" />
                  <span>Pengumuman Terbaru</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Info Resmi
                </span>
              </div>
              <div className="space-y-2.5">
                {announcements.slice(0, 3).map((ann) => (
                  <div
                    key={ann.id}
                    className="p-3 rounded-xl bg-slate-50/90 hover:bg-emerald-50/60 border border-slate-100 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-800 leading-snug">{ann.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                          {ann.content}
                        </p>
                        <span className="text-[10px] text-slate-400 font-medium mt-1 block">
                          {ann.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu Utama Quick Access Grid */}
            <div className="md:col-span-7 bg-white rounded-2xl p-5 border border-emerald-100 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-slate-800">Menu Utama Peserta</h3>
                <span className="text-[11px] text-slate-400 font-medium">Akses Cepat</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {quickMenus.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => navigateTo(m.id)}
                      className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-emerald-50/50 hover:bg-emerald-100/80 border border-emerald-100/90 transition-all group cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white shadow-2xs text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-1.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-700 group-hover:text-emerald-900 leading-tight">
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Kartu Vertikal Kanan (CTA Tryout & Tes Bakat Minat) */}
        <div className="lg:col-span-3 bg-gradient-to-b from-emerald-600 via-emerald-700 to-emerald-900 rounded-3xl p-6 text-white flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold tracking-wide uppercase mb-3">
              CBT SSE 2027
            </span>
            <h3 className="text-lg font-black leading-snug">
              Ayo Ikuti Tryout UMPTKIN 2027!
            </h3>
            <p className="text-xs text-emerald-100/90 mt-2 leading-relaxed">
              Tersedia jalur <b>Gratis (Bersyarat)</b> maupun <b>Berbayar Cuma Rp10.000</b> tanpa syarat, lengkap dengan analisis nilai & sertifikat resmi.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('paket-tryout')}
              className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-extrabold shadow-sm transition-all cursor-pointer"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-emerald-500/40 relative z-10">
            <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold mb-1">
              <Target className="w-4 h-4" />
              <span>Bingung Pilih Prodi?</span>
            </div>
            <p className="text-[11px] text-emerald-100/85 leading-relaxed mb-3">
              Coba fitur <b>Tes Bakat & Minat</b> dan dapatkan 5 rekomendasi jurusan PTKIN paling cocok untukmu!
            </p>
            <button
              type="button"
              onClick={() => navigateTo('tes-bakat-minat')}
              className="w-full py-2 px-3 rounded-xl bg-emerald-950/50 hover:bg-emerald-950/80 border border-emerald-400/30 text-emerald-100 text-[11px] font-bold transition-colors cursor-pointer"
            >
              Coba Tes Bakat & Minat →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
