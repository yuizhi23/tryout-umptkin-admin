import React from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { NationalCampusIllustration } from '../../components/common/NationalCampusIllustration';
import {
  ArrowRight,
  ClipboardCheck,
  BarChart3,
  Brain,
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
    ptnCampuses,
    ptnMajors,
    ptkinMajors,
    navigateTo,
    buildWhatsAppUrl
  } = useApp();

  const handleEnterPortal = () => {
    navigateTo(currentUser ? 'dashboard' : 'login');
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-slate-800 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Logo size="md" />
            <div>
              <span className="font-black text-sm sm:text-base text-emerald-950 block leading-none">
                {siteSettings.brandName || 'INFO UMPTKIN 2027'}
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold">
                Platform Tryout & Bimbel PTN / PTKIN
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

      {/* Hero Section with General National Campus Illustration (Editable by Admin - Revisi #7) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-12 w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7]/85 border border-emerald-200 p-6 sm:p-12 shadow-sm">
          <NationalCampusIllustration
            customImageUrl={siteSettings.bannerImageUrl}
            theme={siteSettings.bannerTheme || 'campus'}
            variant="hero"
            className="hidden lg:block absolute right-0 top-0 h-full w-[48%] xl:w-[50%] pointer-events-none select-none"
          />

          <div className="relative z-10 max-w-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 text-emerald-800 text-xs font-extrabold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Simulasi CBT Nasional • Penilaian Skala 0–1.000
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-emerald-950 tracking-tight leading-tight">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </h1>
            <p className="text-base sm:text-lg font-bold text-emerald-900">
              Persiapkan Dirimu. Raih Kampus Impianmu.
            </p>
            <p className="text-xs sm:text-sm text-emerald-950/80 leading-relaxed">
              Dilengkapi Tryout 1–5 & Simulasi 1–2 (Skor 0–1.000), Bimbel Live Zoom & Galeri Bimbel, Modul PDF Rangkuman Materi UMPTKIN & SNBT, Tes Bakat & Minat Real, Daftar {ptnCampuses.length} PTN & {campuses.length} PTKIN ({ptnMajors.length.toLocaleString('id-ID')} + {ptkinMajors.length.toLocaleString('id-ID')} Jurusan), serta Sertifikat Resmi.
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
                href={buildWhatsAppUrl('Halo Kak Lenny, saya ingin bertanya info Tryout & Bimbel PTN/PTKIN 2027.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-extrabold"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Hubungi WA Admin</span>
              </a>
            </div>
            {(siteSettings.bannerTheme || 'campus') !== 'none' && (
              <div className="lg:hidden mt-5">
                <NationalCampusIllustration
                  customImageUrl={siteSettings.bannerImageUrl}
                  theme={siteSettings.bannerTheme || 'campus'}
                  variant="card"
                  className="w-full h-48 sm:h-56 rounded-2xl border border-white/70 shadow-xs block"
                />
              </div>
            )}
          </div>
        </div>

        {/* 5 Feature Highlight Tiles */}
        <div id="fitur" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6">
          {[
            { icon: ClipboardCheck, title: 'Tryout & Simulasi CBT', sub: 'Skala Skor 0–1.000' },
            { icon: BarChart3, title: 'Analisis & Ranking', sub: 'Kampus, Prodi & Skor' },
            { icon: Brain, title: 'Tes Bakat & Minat', sub: 'Skoring Real 5 Jurusan' },
            {
              icon: Building2,
              title: `${ptnCampuses.length} PTN & ${campuses.length} PTKIN`,
              sub: `${ptnMajors.length.toLocaleString('id-ID')} + ${ptkinMajors.length.toLocaleString('id-ID')} Jurusan`
            },
            { icon: Award, title: 'Sertifikat Resmi', sub: 'Simpan Mudah ke Galeri HP' }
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
              Tersedia pilihan Gratis (Poster Syarat langsung tampil) atau Berbayar Rp10.000 tanpa syarat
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
                  <h3 className="text-base font-black text-slate-900 mt-2">
                    {pkg.name.toUpperCase()}
                  </h3>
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
