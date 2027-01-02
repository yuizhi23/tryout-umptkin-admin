import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { NationalCampusIllustration } from '../../components/common/NationalCampusIllustration';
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
  Images,
  MessageCircle,
  Target,
  Clock,
  FileText,
  Sparkles,
  Play
} from 'lucide-react';

export const DashboardPage = () => {
  const {
    currentUser,
    siteSettings,
    packages,
    examHistory,
    rankings,
    announcements,
    readAnnouncementIds,
    markAnnouncementRead,
    aptitudeResult,
    getSavedExamForPackage,
    startExam,
    navigateTo
  } = useApp();

  const [selectedAnn, setSelectedAnn] = useState(null);

  // Strict per-studentId filtering (fixes Revisi #16 so Zahra doesn't inherit Siti Aisyah's data!)
  const myHistory = examHistory.filter(
    (h) => currentUser && h.studentId === currentUser.id
  );
  const completedCount = myHistory.length;
  const avgScore =
    completedCount > 0
      ? Math.round(myHistory.reduce((acc, cur) => acc + Number(cur.score || 0), 0) / completedCount)
      : 0;

  const to1Ranks = rankings
    .filter((r) => r.packageId === 'TO-1')
    .sort((a, b) => b.score - a.score);
  const myRankIdx = currentUser
    ? to1Ranks.findIndex((r) => r.studentId === currentUser.id)
    : -1;
  const nationalRank = myRankIdx >= 0 ? `#${myRankIdx + 1}` : 'Belum Ujian';

  // Detect any unfinished auto-saved exam for current user (Revisi #22)
  const ongoingSavedPkg = packages.find((p) => Boolean(getSavedExamForPackage(p.id)));
  const ongoingSavedSession = ongoingSavedPkg ? getSavedExamForPackage(ongoingSavedPkg.id) : null;

  const activeTryoutCount = packages.filter((p) => !p.isLocked).length || 1;
  const progressPct = Math.min(
    100,
    Math.round(
      Math.min(50, (completedCount / activeTryoutCount) * 50) +
        (aptitudeResult ? 25 : 0) +
        (currentUser?.targetPTKIN ? 25 : 0)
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
    { id: 'daftar-kampus', label: 'Daftar Kampus', icon: Building2 },
    ...(siteSettings.enableMajorsMenu !== false
      ? [{ id: 'daftar-jurusan', label: 'Daftar Jurusan', icon: Briefcase }]
      : []),
    { id: 'sertifikat', label: 'Sertifikat', icon: Award },
    { id: 'galeri-bimbel', label: 'Galeri Bimbel', icon: Images }
  ];

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="space-y-5">
      {/* Banner Lanjutkan Ujian Tersimpan Otomatis (Revisi #22) */}
      {ongoingSavedSession && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="text-xs text-amber-950">
            <p className="font-black text-sm">
              Ujian Belum Selesai Tersimpan Otomatis: {ongoingSavedSession.packageName}
            </p>
            <p className="mt-0.5">
              <b>{Object.keys(ongoingSavedSession.answers || {}).length} jawaban</b> dan sisa waktu Anda tersimpan aman. Klik lanjutkan untuk meneruskan pengerjaan.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startExam(ongoingSavedSession.packageId)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Lanjutkan Ujian</span>
          </button>
        </div>
      )}

      {/* 1. HERO BANNER KAMPUS NASIONAL UMUM (Admin dapat ganti/upload gambar sendiri - Revisi #7) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7]/85 border border-emerald-200/90 p-5 sm:p-8 shadow-sm">
        <NationalCampusIllustration
          customImageUrl={siteSettings.bannerImageUrl}
          theme={siteSettings.bannerTheme || 'campus'}
          variant="hero"
          className="hidden md:block absolute right-0 top-0 h-full w-[48%] lg:w-[50%] pointer-events-none select-none"
        />

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-emerald-800 text-[11px] font-bold shadow-2xs mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Halo, {currentUser?.name || 'Pejuang Kampus Impian'}!
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-emerald-950 tracking-tight leading-tight">
            {siteSettings.heroGreeting || 'Selamat Datang di INFO UMPTKIN 2027'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-900/85 mt-1.5 max-w-md leading-relaxed font-medium">
            {siteSettings.heroSubtitle ||
              'Persiapkan dirimu dengan latihan terbaik untuk meraih kampus PTN & PTKIN impian!'}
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
          {(siteSettings.bannerTheme || 'campus') !== 'none' && (
            <div className="md:hidden mt-4">
              <NationalCampusIllustration
                customImageUrl={siteSettings.bannerImageUrl}
                theme={siteSettings.bannerTheme || 'campus'}
                variant="card"
                className="w-full h-44 sm:h-52 rounded-2xl border border-white/70 shadow-xs block"
              />
            </div>
          )}
        </div>
      </div>

      {/* 2. 4 KARTU METRIK RINGKASAN (Skor 0 - 1.000) */}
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
                {avgScore}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1">Rata-rata Skor (0–1000)</p>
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
                {currentUser?.studyDays || 1}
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
              <p className="text-base sm:text-xl font-black text-slate-900 leading-none">
                {nationalRank}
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
                    <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#D1FAE5" strokeWidth="10" />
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

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 leading-snug truncate">
                    Target: {currentUser?.targetPTKIN || 'Kampus Impian'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    Jurusan: {currentUser?.targetMajor || 'Pilih di Profil Saya'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('rangkuman-materi')}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <span>Baca E-Book Materi</span>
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
                    {featuredPkg?.name || 'TRYOUT 1 UMPTKIN 2027'}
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

          {/* Pengumuman Terbaru (Clickable -> Revisi #14) + Menu Utama */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-emerald-100 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-emerald-600" />
                  <span>Pengumuman Terbaru</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Klik untuk Baca
                </span>
              </div>
              <div className="space-y-2.5">
                {announcements.slice(0, 3).map((ann) => {
                  const isUnread = !readAnnouncementIds.includes(ann.id);
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => {
                        markAnnouncementRead(ann.id);
                        setSelectedAnn(ann);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        isUnread
                          ? 'bg-emerald-50/80 border-emerald-200 hover:bg-emerald-100/70'
                          : 'bg-slate-50/90 hover:bg-emerald-50/50 border-slate-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            isUnread ? 'bg-rose-500' : 'bg-emerald-500'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold text-slate-800 leading-snug truncate">
                              {ann.title}
                            </p>
                            {isUnread && (
                              <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-rose-500 text-white shrink-0">
                                BARU
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                            {ann.content}
                          </p>
                          <span className="text-[10px] text-emerald-700 font-semibold mt-1 block">
                            {ann.date} • Baca selengkapnya →
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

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

        {/* Kartu Vertikal Kanan */}
        <div className="lg:col-span-3 bg-gradient-to-b from-emerald-600 via-emerald-700 to-emerald-900 rounded-3xl p-6 text-white flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold tracking-wide uppercase mb-3">
              Skala Skor 0 – 1.000
            </span>
            <h3 className="text-lg font-black leading-snug">
              Ayo Ikuti TRYOUT 1 UMPTKIN 2027!
            </h3>
            <p className="text-xs text-emerald-100/90 mt-2 leading-relaxed">
              Tersedia jalur <b>Gratis (Bersyarat)</b> maupun <b>Berbayar Cuma Rp10.000</b> tanpa syarat, jawaban tersimpan otomatis, lengkap dengan sertifikat resmi.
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
              <span>125 PTN & 59 PTKIN</span>
            </div>
            <p className="text-[11px] text-emerald-100/85 leading-relaxed mb-3">
              Jelajahi daftar lengkap <b>125 PTN (8.307 jurusan)</b> dan <b>59 PTKIN (1.392 jurusan)</b> serta ikuti Tes Bakat & Minat!
            </p>
            <button
              type="button"
              onClick={() => navigateTo('daftar-kampus')}
              className="w-full py-2 px-3 rounded-xl bg-emerald-950/50 hover:bg-emerald-950/80 border border-emerald-400/30 text-emerald-100 text-[11px] font-bold transition-colors cursor-pointer"
            >
              Lihat Daftar Kampus →
            </button>
          </div>
        </div>
      </div>

      {/* Modal Detail Pengumuman */}
      <Modal
        isOpen={Boolean(selectedAnn)}
        onClose={() => setSelectedAnn(null)}
        title={selectedAnn?.title || 'Pengumuman Resmi'}
      >
        {selectedAnn && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">
                {selectedAnn.category || 'Pengumuman'}
              </span>
              <span className="text-slate-400 font-semibold">{selectedAnn.date}</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedAnn.content}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedAnn(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
