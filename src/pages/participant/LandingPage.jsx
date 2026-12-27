import React from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import {
  ArrowRight,
  ClipboardCheck,
  BarChart3,
  Brain,
  GraduationCap,
  Award,
  MessageCircle,
  Lock,
  Sparkles,
  Building2
} from 'lucide-react';

export const LandingPage = () => {
  const {
    siteSettings,
    currentUser,
    packages,
    bimbelPackages,
    campuses,
    majors,
    navigateTo,
    buildWhatsAppUrl
  } = useApp();

  const handleEnterPortal = () => {
    navigateTo(currentUser ? 'dashboard' : 'login');
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-slate-800 flex flex-col">
      {/* Top Navbar (Matches Image 5 Top-Left) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Logo size="md" />
            <div>
              <span className="font-black text-sm sm:text-base text-emerald-950 block leading-none">
                {siteSettings.brandName || 'INFO UMPTKIN 2027'}
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold">
                Platform Persiapan PTKIN #1
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <a href="#fitur" className="hover:text-emerald-700">Fitur</a>
            <a href="#tryout" className="hover:text-emerald-700">Paket Tryout</a>
            <a href="#bimbel" className="hover:text-emerald-700">Jadwal Bimbel</a>
            <a href="#kontak" className="hover:text-emerald-700">Kontak WA</a>
          </nav>

          <div className="flex items-center gap-2">
            {currentUser ? (
              <button
                type="button"
                onClick={() => navigateTo('dashboard')}
                className="px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer"
              >
                Buka Dashboard Saya →
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo('login')}
                  className="px-4 py-2 rounded-full text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('register')}
                  className="px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer"
                >
                  Daftar Akun
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section with Mosque Vector Illustration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-12 w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#34D399]/80 border border-emerald-200 p-8 sm:p-12 shadow-sm">
          <svg
            viewBox="0 0 420 190"
            className="hidden lg:block absolute right-8 bottom-0 h-56 w-auto pointer-events-none"
          >
            <ellipse cx="210" cy="180" rx="195" ry="14" fill="#059669" opacity="0.22" />
            <rect x="86" y="52" width="18" height="120" rx="3" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
            <polygon points="95,22 83,52 107,52" fill="#059669" />
            <rect x="296" y="45" width="18" height="127" rx="3" fill="#ECFDF5" stroke="#047857" strokeWidth="1.5" />
            <polygon points="305,18 293,45 317,45" fill="#059669" />
            <rect x="114" y="88" width="172" height="84" rx="4" fill="#FFFFFF" stroke="#047857" strokeWidth="1.5" />
            <path d="M150,88 C150,40 250,40 250,88 Z" fill="#10B981" stroke="#047857" strokeWidth="1.5" />
            {[132, 162, 192, 222, 252].map((x, idx) => (
              <path
                key={idx}
                d={`M${x},172 L${x},120 C${x},106 ${x + 18},106 ${x + 18},120 L${x + 18},172 Z`}
                fill={idx === 2 ? '#065F46' : '#A7F3D0'}
              />
            ))}
          </svg>

          <div className="relative z-10 max-w-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 text-emerald-800 text-xs font-extrabold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Simulasi CBT Standar Resmi SSE Kemenag RI
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-emerald-950 tracking-tight leading-tight">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </h1>
            <p className="text-base sm:text-lg font-bold text-emerald-900">
              Persiapkan Dirimu. Raih Kampus Impianmu.
            </p>
            <p className="text-xs sm:text-sm text-emerald-950/80 leading-relaxed">
              Dilengkapi Tryout 1–5 & Simulasi 1–2 (Gratis & Berbayar 10K), Bimbel Live Zoom, Rangkuman Materi UMPTKIN & SNBT, Tes Bakat & Minat, Direktori {campuses.length} PTKIN & {majors.length.toLocaleString('id-ID')} Jurusan, serta Sertifikat Resmi.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleEnterPortal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
              >
                <span>Mulai Tryout Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl('Assalamu’alaikum Kak Lenny, saya ingin bertanya info Tryout & Bimbel UMPTKIN 2027.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-extrabold"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Hubungi WA Admin</span>
              </a>
            </div>
          </div>
        </div>

        {/* 5 Feature Highlight Tiles (Matches Image 5 Top-Left) */}
        <div id="fitur" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6">
          {[
            { icon: ClipboardCheck, title: 'Tryout & Simulasi CBT', sub: 'Tryout 1–5 & Simulasi 1–2' },
            { icon: BarChart3, title: 'Analisis & Ranking', sub: 'Evaluasi Subtes Nasional' },
            { icon: Brain, title: 'Tes Bakat & Minat', sub: 'Top 5 Rekomendasi Prodi' },
            { icon: Building2, title: `${campuses.length} Kampus PTKIN`, sub: `${majors.length.toLocaleString('id-ID')} Jurusan Lengkap` },
            { icon: Award, title: 'Sertifikat Resmi', sub: 'Otomatis & Terverifikasi' }
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                onClick={handleEnterPortal}
                className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all text-center cursor-pointer"
              >
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-2.5">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-black text-slate-900">{f.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{f.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Paket Tryout Preview */}
      <section id="tryout" className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 w-full space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-900">Daftar Paket Tryout UMPTKIN 2027</h2>
            <p className="text-xs text-slate-500">
              Tersedia pilihan Gratis (bersyarat via WA) atau Berbayar Rp10.000 tanpa syarat
            </p>
          </div>
          <button
            type="button"
            onClick={handleEnterPortal}
            className="text-xs font-extrabold text-emerald-700 hover:underline cursor-pointer"
          >
            Buka Portal Peserta →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages
            .filter((p) => p.category === 'tryout')
            .map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-5 border flex flex-col justify-between ${
                  pkg.isLocked
                    ? 'bg-white/70 border-slate-200 opacity-85'
                    : 'bg-white border-emerald-300 shadow-sm'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      pkg.isLocked
                        ? 'bg-slate-200 text-slate-600'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {pkg.isLocked ? <Lock className="w-3 h-3" /> : null}
                    {pkg.isLocked ? 'Coming Soon (Terkunci)' : 'Tersedia Sekarang'}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-2">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{pkg.description}</p>
                </div>
                <button
                  type="button"
                  onClick={handleEnterPortal}
                  disabled={pkg.isLocked}
                  className={`mt-4 w-full py-2.5 rounded-xl text-xs font-extrabold ${
                    pkg.isLocked
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
                  }`}
                >
                  {pkg.isLocked ? 'Segera Hadir' : 'Pilih Paket di Portal →'}
                </button>
              </div>
            ))}
        </div>
      </section>

      {/* Paket Bimbel Preview */}
      <section id="bimbel" className="max-w-7xl mx-auto px-4 sm:px-8 pb-14 w-full space-y-4">
        <h2 className="text-xl font-black text-slate-900">Jadwal Paket Bimbel Terdekat</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bimbelPackages.slice(0, 3).map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold">
                  {b.dateLabel}
                </span>
                <h3 className="text-base font-black text-slate-900 mt-2">{b.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{b.topic}</p>
              </div>
              <button
                type="button"
                onClick={handleEnterPortal}
                className="mt-4 w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-700 text-emerald-900 hover:text-white border border-emerald-200 text-xs font-extrabold transition-colors cursor-pointer"
              >
                Daftar Bimbel →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="mt-auto bg-emerald-950 text-emerald-100 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <Logo size="sm" />
            <div>
              <p className="font-black text-white">{siteSettings.brandName}</p>
              <p className="text-emerald-300/80">
                {siteSettings.founderName} • WA {siteSettings.adminWhatsAppDisplay}
              </p>
            </div>
          </div>
          <p className="text-emerald-300/70">
            © 2027 {siteSettings.brandName} • IG {siteSettings.instagram} • YT {siteSettings.youtube}
          </p>
        </div>
      </footer>
    </div>
  );
};
