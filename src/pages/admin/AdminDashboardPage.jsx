import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  ClipboardList,
  FileQuestion,
  GraduationCap,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  ArrowRight,
  Settings,
  Megaphone
} from 'lucide-react';

export const AdminDashboardPage = () => {
  const {
    students,
    packages,
    questions,
    bimbelPackages,
    examHistory,
    announcements,
    adminTogglePackageLock,
    adminToggleDiscussion,
    adminToggleRanking,
    navigateTo
  } = useApp();

  const activePkgs = packages.filter((p) => !p.isLocked).length;

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      {/* Top Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Dashboard Admin</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pusat kendali penuh untuk mengatur seluruh menu peserta INFO UMPTKIN 2027 secara mandiri.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigateTo('admin-settings')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer w-fit"
        >
          <Settings className="w-4 h-4" />
          <span>Pengaturan Nomor WA & Website</span>
        </button>
      </div>

      {/* 4 KPI Summary Cards (Matches Image 5 Bottom-Right) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Peserta Terdaftar',
            val: students.length,
            sub: 'Siswa aktif',
            icon: Users,
            target: 'admin-students'
          },
          {
            label: 'Tryout & Simulasi',
            val: `${activePkgs} / ${packages.length}`,
            sub: 'Paket dibuka',
            icon: ClipboardList,
            target: 'admin-packages'
          },
          {
            label: 'Bank Soal CBT',
            val: questions.length,
            sub: 'Butir soal siap ujian',
            icon: FileQuestion,
            target: 'admin-questions'
          },
          {
            label: 'Jadwal Bimbel',
            val: bimbelPackages.length,
            sub: 'Sesi terjadwal',
            icon: GraduationCap,
            target: 'admin-bimbel'
          }
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => navigateTo(kpi.target)}
              className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs hover:shadow-md transition-all text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-black text-slate-900">{kpi.val}</p>
              <p className="text-xs font-extrabold text-slate-700 mt-0.5">{kpi.label}</p>
              <p className="text-[11px] text-slate-400">{kpi.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Control Table: Buka/Kunci Paket, Pembahasan, & Ranking Nasional */}
      <div className="bg-white rounded-3xl border border-emerald-100 shadow-2xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-black text-slate-900">
              Saklar Cepat Kontrol Paket (Tryout 1–5 & Simulasi 1–2)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Klik tombol di bawah untuk langsung membuka/mengunci paket (Coming Soon), mempublikasikan Pembahasan, atau menampilkan Ranking Nasional.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('admin-packages')}
            className="text-xs font-extrabold text-emerald-700 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>Edit Detail & Harga WA</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Stacked Quick Toggles (md:hidden) */}
        <div className="md:hidden divide-y divide-slate-100">
          {packages.map((pkg) => (
            <div key={`m-${pkg.id}`} className="p-4 space-y-2.5 text-xs">
              <div>
                <p className="font-black text-slate-900">{pkg.name.toUpperCase()}</p>
                <span className="text-[11px] text-slate-400">
                  Kode Akses: <b className="font-mono text-slate-600">{pkg.accessCode}</b>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => adminTogglePackageLock(pkg.id)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-extrabold cursor-pointer ${
                    pkg.isLocked ? 'bg-slate-200 text-slate-700' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {pkg.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  <span>Status: {pkg.isLocked ? 'Terkunci (Coming Soon)' : 'Dibuka (Aktif)'}</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => adminToggleDiscussion(pkg.id)}
                    className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                      pkg.discussionPublished
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {pkg.discussionPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>Bahas: {pkg.discussionPublished ? 'Publik' : 'Kunci'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => adminToggleRanking(pkg.id)}
                    className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                      pkg.rankingPublished
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {pkg.rankingPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>Rank: {pkg.rankingPublished ? 'Tampil' : 'Tutup'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table (hidden md:block) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 border-b border-emerald-100">
                <th className="py-3.5 px-4">Nama Paket</th>
                <th className="py-3.5 px-4">Status Kunci / Coming Soon</th>
                <th className="py-3.5 px-4">Publikasi Pembahasan</th>
                <th className="py-3.5 px-4">Tampilan Ranking Nasional</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {packages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-slate-900">{pkg.name}</p>
                    <span className="text-[11px] text-slate-400">
                      Kode Akses: <b className="font-mono text-slate-600">{pkg.accessCode}</b>
                    </span>
                  </td>

                  {/* Toggle Lock */}
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => adminTogglePackageLock(pkg.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold transition-all cursor-pointer ${
                        pkg.isLocked
                          ? 'bg-slate-200 text-slate-700 hover:bg-emerald-100 hover:text-emerald-900'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {pkg.isLocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Terkunci (Coming Soon)</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Dibuka (Aktif)</span>
                        </>
                      )}
                    </button>
                  </td>

                  {/* Toggle Discussion */}
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => adminToggleDiscussion(pkg.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold transition-all cursor-pointer ${
                        pkg.discussionPublished
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {pkg.discussionPublished ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Sudah Dipublikasikan</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Belum Dipublikasikan</span>
                        </>
                      )}
                    </button>
                  </td>

                  {/* Toggle Ranking */}
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => adminToggleRanking(pkg.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold transition-all cursor-pointer ${
                        pkg.rankingPublished
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {pkg.rankingPublished ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Bisa Dilihat Peserta</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Disembunyikan</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Grid: Recent Submissions & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900">Pengerjaan Ujian Terbaru</h3>
            <button
              type="button"
              onClick={() => navigateTo('admin-students')}
              className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              Semua Hasil →
            </button>
          </div>
          <div className="space-y-2">
            {examHistory.slice(0, 4).map((h) => (
              <div
                key={h.id}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-extrabold text-slate-800">{h.studentName}</p>
                  <p className="text-[11px] text-slate-500">
                    {h.packageName} • {h.completedAt}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-black">
                  {h.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <Megaphone className="w-4 h-4 text-emerald-600" />
              <span>Pengumuman Aktif di Dashboard Peserta</span>
            </h3>
            <button
              type="button"
              onClick={() => navigateTo('admin-community')}
              className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              Kelola →
            </button>
          </div>
          <div className="space-y-2">
            {announcements.slice(0, 3).map((a) => (
              <div key={a.id} className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-xs">
                <p className="font-extrabold text-slate-800">{a.title}</p>
                <p className="text-[11px] text-slate-600 mt-0.5">{a.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
