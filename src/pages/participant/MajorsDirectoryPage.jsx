import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  Search,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Building2
} from 'lucide-react';

const PAGE_SIZE = 24;

export const MajorsDirectoryPage = () => {
  const { majors, campuses, currentUser, updateUserProfile } = useApp();

  const [query, setQuery] = useState('');
  const [selectedCampus, setSelectedCampus] = useState('Semua');
  const [selectedCluster, setSelectedCluster] = useState('Semua');
  const [page, setPage] = useState(1);

  const clusters = [
    'Semua',
    'Pendidikan',
    'Syariah & Hukum',
    'Ekonomi & Bisnis',
    'Keislaman & Humaniora',
    'Komunikasi & Sosial',
    'Sains & Teknologi',
    'Kesehatan'
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return majors.filter((m) => {
      if (selectedCampus !== 'Semua' && m.campusName !== selectedCampus) return false;
      if (selectedCluster !== 'Semua' && m.cluster !== selectedCluster) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.campusName.toLowerCase().includes(q) ||
        m.faculty.toLowerCase().includes(q)
      );
    });
  }, [majors, query, selectedCampus, selectedCluster]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
          Menu 10 • Direktori Lengkap {majors.length.toLocaleString('id-ID')} Program Studi PTKIN
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Rekomendasi & Daftar Jurusan di PTKIN ({majors.length.toLocaleString('id-ID')} Prodi)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Jelajahi seluruh program studi S1 di 59 PTKIN se-Indonesia. Dilengkapi sistem paginasi pintar sehingga sangat ringan dan cepat diakses.
        </p>

        {/* Filters */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari nama jurusan atau kampus PTKIN..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <select
            value={selectedCampus}
            onChange={(e) => {
              setSelectedCampus(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            <option value="Semua">Semua 59 Kampus PTKIN</option>
            {campuses.map((c) => (
              <option key={c.code} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedCluster}
            onChange={(e) => {
              setSelectedCluster(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            {clusters.map((cl) => (
              <option key={cl} value={cl}>
                {cl === 'Semua' ? 'Semua Rumpun Keilmuan' : `Rumpun ${cl}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Info & Cards */}
      <div className="bg-white rounded-3xl border border-emerald-100 shadow-2xs overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-700">
            Menampilkan <b>{visibleRows.length}</b> dari{' '}
            <b>{filtered.length.toLocaleString('id-ID')}</b> Program Studi
          </span>
          <span className="text-slate-400 font-medium">
            Halaman {safePage} dari {totalPages}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 border-b border-emerald-100">
                <th className="py-3 px-4">Program Studi / Jurusan</th>
                <th className="py-3 px-4">Kampus PTKIN</th>
                <th className="py-3 px-4 hidden md:table-cell">Fakultas / Rumpun</th>
                <th className="py-3 px-4">Akreditasi</th>
                <th className="py-3 px-4 text-right">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {visibleRows.map((m) => {
                const isMyTarget =
                  currentUser?.targetMajor === m.name &&
                  currentUser?.targetPTKIN === m.campusName;
                return (
                  <tr key={m.id} className="hover:bg-emerald-50/40 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-extrabold text-slate-900">{m.name}</p>
                      <span className="text-[10px] text-slate-400">
                        {m.degree} • Kuota ±{m.quota} kursi
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                        <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{m.campusName}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">{m.province}</span>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell text-slate-600">
                      <p className="font-medium">{m.faculty}</p>
                      <span className="text-[10px] text-emerald-700 font-semibold">{m.cluster}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          m.accreditation === 'Unggul' || m.accreditation === 'A'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {m.accreditation}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          updateUserProfile({
                            targetPTKIN: m.campusName,
                            targetMajor: m.name
                          })
                        }
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                          isMyTarget
                            ? 'bg-emerald-700 text-white'
                            : 'bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white border border-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isMyTarget ? 'Target Aktif' : 'Pilih Target'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Sebelumnya
          </button>

          <span className="text-xs font-bold text-slate-600">
            Hal. {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Selanjutnya <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
