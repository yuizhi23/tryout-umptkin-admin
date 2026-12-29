import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, Lock, Search, Medal, Building2, GraduationCap } from 'lucide-react';

const formatScore1000 = (val) => {
  const num = Number(val) || 0;
  const scaled = num <= 100 && num > 0 ? Math.round(num * 10) : Math.round(num);
  return scaled.toLocaleString('id-ID');
};

export const RankingPage = () => {
  const { packages, rankings, currentUser } = useApp();
  const [selectedPkgId, setSelectedPkgId] = useState('TO-1');
  const [search, setSearch] = useState('');

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];

  const pkgRankings = useMemo(() => {
    const list = rankings
      .filter((r) => r.packageId === selectedPkg?.id)
      .sort((a, b) => b.score - a.score)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (r) =>
        (r.name || '').toLowerCase().includes(q) ||
        (r.school || '').toLowerCase().includes(q) ||
        (r.ptkin || '').toLowerCase().includes(q) ||
        (r.major || '').toLowerCase().includes(q)
    );
  }, [rankings, selectedPkg, search]);

  const myRankRow = useMemo(() => {
    if (!currentUser) return null;
    return pkgRankings.find((r) => r.studentId === currentUser.id) || null;
  }, [pkgRankings, currentUser]);

  return (
    <div className="space-y-5">
      {/* Header & Package Tabs */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          Menu 7 • Peringkat Peserta Se-Indonesia (Skala 0–1.000)
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Ranking Nasional (Tryout 1–5 & Simulasi 1–2)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Papan peringkat nasional lengkap dengan Target Kampus, Jurusan, dan Skor (0–1.000). Akun peserta baru akan otomatis masuk ke tabel peringkat atas nama sendiri setelah menyelesaikan ujian.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {packages.map((pkg) => {
            const active = pkg.id === selectedPkg?.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
                }`}
              >
                {!pkg.rankingPublished && <Lock className="w-3.5 h-3.5 opacity-75" />}
                <span>{pkg.name.replace(' UMPTKIN 2027', '')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Gate: rankingPublished */}
      {!selectedPkg?.rankingPublished ? (
        <div className="bg-white rounded-3xl p-10 border border-emerald-100 text-center max-w-xl mx-auto shadow-2xs">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900">
            Ranking Nasional {selectedPkg?.name} Belum Ditampilkan
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Data peringkat nasional untuk paket ini sedang dalam tahap rekapitulasi dan akan segera dipublikasikan oleh Admin setelah periode ujian selesai.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-emerald-100 shadow-2xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-800">
                Leaderboard Resmi — {selectedPkg?.name.toUpperCase()}
              </h3>
              {currentUser && (
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {myRankRow ? (
                    <>
                      Posisi Anda (<b>{currentUser.name}</b>):{' '}
                      <b className="text-emerald-700">Peringkat #{myRankRow.rank}</b> dengan skor{' '}
                      <b className="text-emerald-700">{formatScore1000(myRankRow.score)}</b>
                    </>
                  ) : (
                    <>
                      Halo <b>{currentUser.name}</b>, kerjakan paket ini agar nama Anda tercatat di Ranking Nasional.
                    </>
                  )}
                </p>
              )}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama, sekolah, kampus, jurusan..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4 w-20">Rank</th>
                  <th className="py-3 px-4">Nama Peserta & Sekolah</th>
                  <th className="py-3 px-4">Kampus Tujuan</th>
                  <th className="py-3 px-4">Jurusan Tujuan</th>
                  <th className="py-3 px-4 text-right">Skor (0–1.000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {pkgRankings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">
                      Belum ada data peringkat untuk pencarian ini.
                    </td>
                  </tr>
                ) : (
                  pkgRankings.map((row) => {
                    // Strict studentId matching ONLY — prevents new users seeing Siti Aisyah as themselves (Revisi A.16)
                    const isMe = Boolean(currentUser && row.studentId === currentUser.id);
                    return (
                      <tr
                        key={`${row.rank}-${row.studentId || row.name}`}
                        className={
                          isMe
                            ? 'bg-emerald-100/70 font-bold text-emerald-950'
                            : 'hover:bg-slate-50/80 text-slate-700'
                        }
                      >
                        <td className="py-3.5 px-4">
                          {row.rank <= 3 ? (
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black ${
                                row.rank === 1
                                  ? 'bg-amber-100 text-amber-800'
                                  : row.rank === 2
                                  ? 'bg-slate-200 text-slate-800'
                                  : 'bg-orange-100 text-orange-800'
                              }`}
                            >
                              <Medal className="w-3.5 h-3.5" /> #{row.rank}
                            </span>
                          ) : (
                            <span className="font-bold text-slate-500 pl-2">#{row.rank}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{row.name}</span>
                            {isMe && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700 text-white font-extrabold">
                                Akun Anda
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{row.school || '-'}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                            <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{row.ptkin || '-'}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-900">
                            <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{row.major || '-'}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-black text-emerald-800 text-sm">
                          {formatScore1000(row.score)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
