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
    <div className="space-y-4 sm:space-y-5">
      {/* Header & Package Tabs */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-100 shadow-sm">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          Menu 7 • Peringkat Peserta Se-Indonesia (Skala 0–1.000)
        </span>
        <h2 className="text-lg sm:text-2xl font-black text-slate-900">
          Ranking Nasional (Tryout 1–5 & Simulasi 1–2)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Papan peringkat nasional lengkap dengan Target Kampus, Jurusan, dan Skor (0–1.000).
        </p>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
          {packages.map((pkg) => {
            const active = pkg.id === selectedPkg?.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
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
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-100 text-center max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-black text-slate-900">
            Ranking Nasional {selectedPkg?.name} Belum Ditampilkan
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Data peringkat nasional untuk paket ini sedang dalam tahap rekapitulasi dan akan segera dipublikasikan oleh Admin setelah periode ujian selesai.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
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
                      <b className="text-emerald-700">Peringkat #{myRankRow.rank}</b> • Skor{' '}
                      <b className="text-emerald-700">{formatScore1000(myRankRow.score)}</b>
                    </>
                  ) : (
                    <>
                      Halo <b>{currentUser.name}</b>, kerjakan paket ini agar nama Anda masuk ke Ranking Nasional.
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

          {pkgRankings.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              Belum ada data peringkat untuk pencarian ini.
            </div>
          ) : (
            <>
              {/* MOBILE CARDS VIEW (md:hidden) — Tanpa perlu geser tabel ke samping di HP! */}
              <div className="md:hidden divide-y divide-slate-100">
                {pkgRankings.map((row) => {
                  const isMe = Boolean(currentUser && row.studentId === currentUser.id);
                  return (
                    <div
                      key={`m-${row.rank}-${row.studentId || row.name}`}
                      className={`p-4 space-y-2.5 ${
                        isMe ? 'bg-emerald-50/90' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {row.rank <= 3 ? (
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black shrink-0 ${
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
                            <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center shrink-0">
                              #{row.rank}
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <p className="text-xs font-black text-slate-900 truncate">
                                {row.name}
                              </p>
                              {isMe && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700 text-white font-extrabold">
                                  Akun Anda
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 truncate">
                              {row.school || '-'}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block text-base font-black text-emerald-800 leading-none">
                            {formatScore1000(row.score)}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">/ 1.000</span>
                        </div>
                      </div>

                      {/* Kampus & Jurusan Jelas di Layar HP (Revisi A.3) */}
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1 text-[11px]">
                        <div className="flex items-start gap-1.5 font-bold text-slate-800">
                          <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.ptkin || '-'}</span>
                        </div>
                        <div className="flex items-start gap-1.5 font-semibold text-emerald-800">
                          <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.major || '-'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP TABLE VIEW (hidden md:block) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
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
                    {pkgRankings.map((row) => {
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
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
