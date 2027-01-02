import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Download, Search, RefreshCw, Lock, Unlock, Phone, Building2, GraduationCap } from 'lucide-react';

export const AdminStudentsResultsPage = () => {
  const {
    students,
    packages,
    examHistory,
    transactions,
    exportTransactionsCSV,
    adminToggleStudentPackageAccess,
    refreshCloudData
  } = useApp();
  const [tab, setTab] = useState('students'); // students | results | transactions
  const [query, setQuery] = useState('');
  const [syncing, setSyncing] = useState(false);

  const q = query.trim().toLowerCase();

  const handleSync = async () => {
    setSyncing(true);
    await refreshCloudData();
    setSyncing(false);
  };

  const filteredStudents = students.filter(
    (s) =>
      !q ||
      (s.name || '').toLowerCase().includes(q) ||
      (s.email || '').toLowerCase().includes(q) ||
      (s.phone || '').toLowerCase().includes(q)
  );

  // Tampilkan semua paket ujian (Tryout 1-5 & Simulasi 1-2) untuk saklar buka/kunci akses per peserta
  const activeOrAllPackages = packages.filter((p) => !p.isLocked || ['TO-1', 'TO-2'].includes(p.id));

  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Data Peserta, Buka Akses Tryout & Hasil Ujian
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Seluruh peserta yang mendaftar tersinkronisasi dari Cloud. Klik tombol paket (mis. <b>TO-1</b>) pada nama peserta untuk membuka/mengunci akses ujian setelah peserta kirim bukti syarat WA atau bayar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={syncing}
            onClick={handleSync}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 text-emerald-700 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Menyinkronkan...' : 'Sinkronkan Data Terbaru'}</span>
          </button>

          <button
            type="button"
            onClick={exportTransactionsCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Laporan CSV</span>
          </button>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'students', label: `Data Peserta (${students.length})` },
            { id: 'results', label: `Hasil & Sertifikat (${examHistory.length})` },
            { id: 'transactions', label: `Pendaftaran WA (${transactions.length})` }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                tab === t.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-slate-700 border border-emerald-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama / email / WA..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-emerald-100 text-xs"
          />
        </div>
      </div>

      {tab === 'students' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-2xs">
          {filteredStudents.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-400">
              Belum ada data peserta yang cocok. Klik <b>Sinkronkan Data Terbaru</b> untuk memuat pendaftar baru dari Cloud.
            </div>
          ) : (
            <>
              {/* MOBILE CARDS (md:hidden) */}
              <div className="md:hidden divide-y divide-slate-100">
                {filteredStudents.map((s) => {
                  const unlocked = Array.isArray(s.unlockedPackages) ? s.unlockedPackages : [];
                  return (
                    <div key={`m-${s.id}`} className="p-4 space-y-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-black text-slate-900 truncate">{s.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{s.email}</p>
                          <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3" /> {s.phone || '-'} • {s.originSchool}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-900 font-black shrink-0">
                          Skor: {s.avgScore || 0}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-[11px]">
                        <p className="font-bold text-slate-800 flex items-start gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{s.targetPTKIN || '-'}</span>
                        </p>
                        <p className="font-semibold text-emerald-800 flex items-start gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{s.targetMajor || '-'}</span>
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                          Saklar Akses Ujian Peserta (Ketuk untuk Buka/Tutup):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeOrAllPackages.map((pkg) => {
                            const isOpen = unlocked.includes(pkg.id);
                            return (
                              <button
                                key={pkg.id}
                                type="button"
                                onClick={() => adminToggleStudentPackageAccess(s.id, pkg.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                                  isOpen
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                                }`}
                              >
                                {isOpen ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                <span>{pkg.id}: {isOpen ? 'Terbuka' : 'Kunci'}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP TABLE (hidden md:block) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                      <th className="py-3 px-4">Nama Peserta & Email</th>
                      <th className="py-3 px-4">Sekolah & WhatsApp</th>
                      <th className="py-3 px-4">Target Kampus & Prodi</th>
                      <th className="py-3 px-4">Akses Paket Ujian (1-Klik)</th>
                      <th className="py-3 px-4 text-right">Rata-rata Skor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((s) => {
                      const unlocked = Array.isArray(s.unlockedPackages) ? s.unlockedPackages : [];
                      return (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-slate-900">{s.name}</p>
                            <span className="text-[11px] text-slate-400">{s.email}</span>
                          </td>
                          <td className="py-3 px-4 text-slate-600">
                            <p className="font-semibold">{s.originSchool}</p>
                            <span className="text-[11px] text-emerald-700 font-bold">{s.phone || '-'}</span>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-slate-800">{s.targetPTKIN}</p>
                            <span className="text-[11px] text-slate-500">{s.targetMajor}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1.5">
                              {activeOrAllPackages.map((pkg) => {
                                const isOpen = unlocked.includes(pkg.id);
                                return (
                                  <button
                                    key={pkg.id}
                                    type="button"
                                    onClick={() => adminToggleStudentPackageAccess(s.id, pkg.id)}
                                    title={isOpen ? 'Klik untuk kunci kembali' : 'Klik untuk membuka akses ujian'}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer ${
                                      isOpen
                                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                        : 'bg-slate-100 hover:bg-amber-100 text-slate-600 hover:text-amber-900 border border-slate-200'
                                    }`}
                                  >
                                    {isOpen ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                    <span>{pkg.id}: {isOpen ? 'Terbuka' : 'Kunci'}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right font-black text-emerald-800">
                            {s.avgScore || 0}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'results' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[600px]">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4">Paket Ujian</th>
                  <th className="py-3 px-4">No. Seri Sertifikat</th>
                  <th className="py-3 px-4">Waktu</th>
                  <th className="py-3 px-4 text-right">Skor (0–1.000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examHistory
                  .filter((h) => !q || (h.studentName || '').toLowerCase().includes(q))
                  .map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <p className="font-extrabold text-slate-900">{h.studentName}</p>
                        <span className="text-[11px] text-slate-500">{h.targetPTKIN}</span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-700">{h.packageName}</td>
                      <td className="py-3 px-4 font-mono text-[11px] font-bold text-emerald-800">
                        {h.certificateSerial || '-'}
                      </td>
                      <td className="py-3 px-4 text-slate-500">{h.completedAt}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800">
                        {h.score} ({h.isPassed ? 'Lulus' : 'Belum Lulus'})
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'transactions' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[540px]">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Nama Peserta</th>
                  <th className="py-3 px-4">Layanan / Paket</th>
                  <th className="py-3 px-4">Jalur</th>
                  <th className="py-3 px-4 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions
                  .filter((t) => !q || t.studentName.toLowerCase().includes(q))
                  .map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono text-slate-500">{t.id}</td>
                      <td className="py-3 px-4 font-extrabold text-slate-900">{t.studentName}</td>
                      <td className="py-3 px-4 text-slate-700">{t.packageName}</td>
                      <td className="py-3 px-4 text-slate-500">{t.method}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800">
                        {t.amount === 0 ? 'Gratis' : `Rp${t.amount.toLocaleString('id-ID')}`}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
