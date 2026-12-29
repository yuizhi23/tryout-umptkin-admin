import React, { useState, useMemo, useEffect } from 'react';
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
  const {
    ptnMajors,
    ptkinMajors,
    ptnCampuses,
    campuses,
    currentUser,
    updateUserProfile,
    pageParams
  } = useApp();

  const [activeGroup, setActiveGroup] = useState(pageParams?.group || 'PTN'); // 'PTN' | 'PTKIN'
  const [query, setQuery] = useState('');
  const [selectedCampus, setSelectedCampus] = useState(pageParams?.campusName || 'Semua');
  const [selectedCluster, setSelectedCluster] = useState('Semua');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (pageParams?.group) {
      setActiveGroup(pageParams.group);
      setSelectedCampus(pageParams.campusName || 'Semua');
      setPage(1);
    }
  }, [pageParams]);

  const activeMajors = activeGroup === 'PTN' ? ptnMajors : ptkinMajors;
  const activeCampuses = activeGroup === 'PTN' ? ptnCampuses : campuses;

  const clusters = useMemo(() => {
    const s = new Set();
    for (let i = 0; i < activeMajors.length; i++) {
      if (activeMajors[i].cluster) s.add(activeMajors[i].cluster);
    }
    return ['Semua', ...Array.from(s)];
  }, [activeMajors]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeMajors.filter((m) => {
      if (selectedCampus !== 'Semua' && m.campusName !== selectedCampus) return false;
      if (selectedCluster !== 'Semua' && m.cluster !== selectedCluster) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.campusName.toLowerCase().includes(q) ||
        (m.faculty || '').toLowerCase().includes(q)
      );
    });
  }, [activeMajors, query, selectedCampus, selectedCluster]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-100 shadow-sm space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
            Menu 11 • Direktori PTN ({ptnMajors.length.toLocaleString('id-ID')}) & PTKIN ({ptkinMajors.length.toLocaleString('id-ID')})
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">
            Daftar Jurusan PTN & PTKIN Se-Indonesia
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Terbagi menjadi 2 kategori resmi: <b>1. Jurusan PTN ({ptnMajors.length.toLocaleString('id-ID')} Prodi)</b> dan <b>2. Jurusan PTKIN ({ptkinMajors.length.toLocaleString('id-ID')} Prodi)</b>.
          </p>
        </div>

        {/* 2 Main Tabs: 1. PTN (8.307) | 2. PTKIN (1.392) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveGroup('PTN');
              setSelectedCampus('Semua');
              setSelectedCluster('Semua');
              setPage(1);
            }}
            className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              activeGroup === 'PTN'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/50 hover:bg-emerald-50 text-slate-800 border-emerald-200'
            }`}
          >
            <div>
              <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider opacity-85">
                Kategori Pertama
              </p>
              <p className="text-sm sm:text-lg font-black mt-0.5">
                1. Jurusan PTN ({ptnMajors.length.toLocaleString('id-ID')})
              </p>
              <p
                className={`text-[11px] mt-0.5 ${
                  activeGroup === 'PTN' ? 'text-emerald-100' : 'text-slate-500'
                }`}
              >
                Program studi di {ptnCampuses.length} Kampus PTN
              </p>
            </div>
            <span
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black shrink-0 ${
                activeGroup === 'PTN'
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {ptnMajors.length.toLocaleString('id-ID')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveGroup('PTKIN');
              setSelectedCampus('Semua');
              setSelectedCluster('Semua');
              setPage(1);
            }}
            className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              activeGroup === 'PTKIN'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/50 hover:bg-emerald-50 text-slate-800 border-emerald-200'
            }`}
          >
            <div>
              <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider opacity-85">
                Kategori Kedua
              </p>
              <p className="text-sm sm:text-lg font-black mt-0.5">
                2. Jurusan PTKIN ({ptkinMajors.length.toLocaleString('id-ID')})
              </p>
              <p
                className={`text-[11px] mt-0.5 ${
                  activeGroup === 'PTKIN' ? 'text-emerald-100' : 'text-slate-500'
                }`}
              >
                Program studi di {campuses.length} UIN, IAIN & STAIN
              </p>
            </div>
            <span
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black shrink-0 ${
                activeGroup === 'PTKIN'
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {ptkinMajors.length.toLocaleString('id-ID')}
            </span>
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3 pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={`Cari nama jurusan atau kampus ${activeGroup}...`}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <select
            value={selectedCampus}
            onChange={(e) => {
              setSelectedCampus(e.target.value);
              setPage(1);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            <option value="Semua">
              Semua {activeCampuses.length} Kampus {activeGroup}
            </option>
            {activeCampuses.map((c) => (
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
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            {clusters.map((cl) => (
              <option key={cl} value={cl}>
                {cl === 'Semua' ? 'Semua Rumpun Keilmuan' : `Rumpun ${cl}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Container */}
      <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-700">
            <b>{activeGroup}</b>: Menampilkan <b>{visibleRows.length}</b> dari{' '}
            <b>{filtered.length.toLocaleString('id-ID')}</b> Jurusan
          </span>
          <span className="text-slate-400 font-medium">
            Hal. {safePage} / {totalPages.toLocaleString('id-ID')}
          </span>
        </div>

        {/* MOBILE STACKED CARDS (md:hidden) — Nyaman dibaca di HP tanpa tabel kepotong */}
        <div className="md:hidden divide-y divide-slate-100">
          {visibleRows.map((m) => {
            const isMyTarget =
              currentUser?.targetMajor === m.name && currentUser?.targetPTKIN === m.campusName;
            return (
              <div key={`m-${m.id}`} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-black text-slate-900 leading-snug">{m.name}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {m.degree} • Kuota ±{m.quota} kursi • {m.cluster}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                      m.accreditation === 'Unggul' || m.accreditation === 'A'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {m.accreditation}
                  </span>
                </div>

                <div className="flex items-start gap-1.5 text-xs font-semibold text-slate-700">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {m.campusName}{' '}
                    <span className="text-[11px] font-normal text-slate-400">({m.province})</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    updateUserProfile({
                      targetPTKIN: m.campusName,
                      targetMajor: m.name
                    })
                  }
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    isMyTarget
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white border border-emerald-200'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isMyTarget ? 'Target Aktif Saya' : 'Pilih Jadi Target Jurusan'}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* DESKTOP TABLE (hidden md:block) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 border-b border-emerald-100">
                <th className="py-3 px-4">Program Studi / Jurusan</th>
                <th className="py-3 px-4">Kampus ({activeGroup})</th>
                <th className="py-3 px-4">Fakultas / Rumpun</th>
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
                    <td className="py-3 px-4 text-slate-600">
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
        <div className="px-4 sm:px-5 py-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <span className="text-xs font-bold text-slate-600">
            Hal. {safePage} / {totalPages.toLocaleString('id-ID')}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
