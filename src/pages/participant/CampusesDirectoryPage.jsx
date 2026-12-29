import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  Search,
  MapPin,
  Globe,
  CheckCircle2,
  GraduationCap,
  Info
} from 'lucide-react';

export const CampusesDirectoryPage = () => {
  const { campuses, ptnCampuses, currentUser, updateUserProfile, navigateTo } = useApp();

  // Revisi A.7 & A.9: Bagi menjadi 2: Pertama PTN (125), Kedua PTKIN (59)
  const [activeGroup, setActiveGroup] = useState('PTN'); // 'PTN' | 'PTKIN'
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Semua');
  const [regionFilter, setRegionFilter] = useState('Semua');

  const regions = [
    'Semua',
    'Sumatera',
    'Jawa',
    'Kalimantan',
    'Sulawesi',
    'Bali & Nusa Tenggara',
    'Maluku & Papua'
  ];

  const activeList = activeGroup === 'PTN' ? ptnCampuses : campuses;

  const typeButtons =
    activeGroup === 'PTKIN'
      ? ['Semua', 'UIN', 'IAIN', 'STAIN']
      : ['Semua', 'Universitas', 'Institut', 'Politeknik'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeList.filter((c) => {
      if (typeFilter !== 'Semua' && c.type !== typeFilter) return false;
      if (regionFilter !== 'Semua' && c.region !== regionFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.city || '').toLowerCase().includes(q) ||
        (c.province || '').toLowerCase().includes(q)
      );
    });
  }, [activeList, query, typeFilter, regionFilter]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Building2 className="w-3.5 h-3.5 text-emerald-600" />
            Menu 10 • Direktori Resmi PTN ({ptnCampuses.length}) & PTKIN ({campuses.length})
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Daftar Kampus di Indonesia (PTN & PTKIN)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pilih kategori kampus Negeri di bawah ini: <b>1. PTN ({ptnCampuses.length} Kampus)</b> atau <b>2. PTKIN ({campuses.length} Kampus)</b>.
          </p>
        </div>

        {/* 2 Main Category Tabs: 1. PTN (125) | 2. PTKIN (59) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveGroup('PTN');
              setTypeFilter('Semua');
            }}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
              activeGroup === 'PTN'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/50 hover:bg-emerald-50 text-slate-800 border-emerald-200'
            }`}
          >
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-85">
                Kategori Pertama
              </p>
              <p className="text-base sm:text-lg font-black mt-0.5">
                1. Kampus PTN ({ptnCampuses.length})
              </p>
              <p
                className={`text-[11px] mt-0.5 ${
                  activeGroup === 'PTN' ? 'text-emerald-100' : 'text-slate-500'
                }`}
              >
                Universitas, Institut, & Politeknik Negeri Umum
              </p>
            </div>
            <span
              className={`px-3 py-1.5 rounded-xl text-sm font-black ${
                activeGroup === 'PTN'
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {ptnCampuses.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveGroup('PTKIN');
              setTypeFilter('Semua');
            }}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
              activeGroup === 'PTKIN'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/50 hover:bg-emerald-50 text-slate-800 border-emerald-200'
            }`}
          >
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-85">
                Kategori Kedua
              </p>
              <p className="text-base sm:text-lg font-black mt-0.5">
                2. Kampus PTKIN ({campuses.length})
              </p>
              <p
                className={`text-[11px] mt-0.5 ${
                  activeGroup === 'PTKIN' ? 'text-emerald-100' : 'text-slate-500'
                }`}
              >
                Khusus Kampus UIN, IAIN, dan STAIN (Kemenag RI)
              </p>
            </div>
            <span
              className={`px-3 py-1.5 rounded-xl text-sm font-black ${
                activeGroup === 'PTKIN'
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {campuses.length}
            </span>
          </button>
        </div>

        {/* Penjelasan Khusus PTKIN = UIN, IAIN, STAIN (Revisi A.9) */}
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <b>Penjelasan Perbedaan PTN & PTKIN:</b> Kategori <b>PTKIN ({campuses.length} Kampus)</b> adalah Perguruan Tinggi Keagamaan Islam Negeri di bawah Kementerian Agama RI yang <b>khusus untuk kampus UIN (Universitas Islam Negeri), IAIN (Institut Agama Islam Negeri), dan STAIN (Sekolah Tinggi Agama Islam Negeri)</b>. Sedangkan <b>PTN ({ptnCampuses.length} Kampus)</b> mencakup Universitas, Institut (ITB/ITS/IPB/ISI), dan Politeknik Negeri umum di seluruh Indonesia.
          </div>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeGroup === 'PTKIN'
                  ? 'Cari nama UIN / IAIN / STAIN, kota, atau provinsi...'
                  : 'Cari nama Universitas / Institut / Politeknik Negeri...'
              }
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200 overflow-x-auto">
            {typeButtons.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  typeFilter === t
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-emerald-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r === 'Semua' ? 'Semua Wilayah Kepulauan' : `Wilayah ${r}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Campus Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((campus) => {
          const isTarget = currentUser?.targetPTKIN === campus.name;
          return (
            <div
              key={campus.code}
              className={`bg-white rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                isTarget
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
                  : 'border-emerald-100 shadow-2xs hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black ${
                      campus.type === 'UIN' || campus.type === 'Universitas'
                        ? 'bg-emerald-700 text-white'
                        : campus.type === 'IAIN' || campus.type === 'Institut'
                        ? 'bg-teal-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {activeGroup} • {campus.type}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      campus.accreditation === 'Unggul'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Akreditasi {campus.accreditation}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                  {campus.name}
                </h3>

                <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {campus.city}, {campus.province}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{campus.prodiCount} Program Studi Aktif</span>
                  </div>
                  {campus.website && (
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <a
                        href={`https://${campus.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-700 hover:underline truncate font-medium"
                      >
                        {campus.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateUserProfile({ targetPTKIN: campus.name })}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    isTarget
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white border border-emerald-200'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isTarget ? 'Kampus Target Saya' : 'Pilih Jadi Target'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('daftar-jurusan', { group: activeGroup, campusName: campus.name })}
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer"
                >
                  Lihat Jurusan
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
