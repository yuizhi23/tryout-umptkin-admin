import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  CheckCircle2,
  XCircle,
  Award,
  BookOpenCheck,
  Sparkles,
  Play,
  Building2,
  GraduationCap
} from 'lucide-react';

const normalizeScore1000 = (val) => {
  const num = Number(val) || 0;
  return num <= 100 && num > 0 ? Math.round(num * 10) : Math.round(num);
};

export const ResultsAnalysisPage = () => {
  const { packages, examHistory, currentUser, navigateTo, pageParams } = useApp();

  // Strict studentId match (Revisi A.16)
  const myHistory = useMemo(
    () => (currentUser ? examHistory.filter((h) => h.studentId === currentUser.id) : []),
    [examHistory, currentUser]
  );

  const [selectedPkgId, setSelectedPkgId] = useState(
    pageParams?.packageId || myHistory[0]?.packageId || 'TO-1'
  );

  const attemptsForPkg = myHistory.filter((h) => h.packageId === selectedPkgId);
  const activeResult =
    (pageParams?.resultId &&
      myHistory.find((h) => h.id === pageParams.resultId && h.packageId === selectedPkgId)) ||
    attemptsForPkg[0] ||
    null;

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];

  // Determine strongest & weakest subtest
  const analysisNote = useMemo(() => {
    if (!activeResult?.subtestScores) return null;
    const entries = Object.entries(activeResult.subtestScores);
    if (entries.length === 0) return null;
    const sorted = [...entries].sort((a, b) => normalizeScore1000(b[1].score) - normalizeScore1000(a[1].score));
    return {
      strongest: sorted[0],
      weakest: sorted[sorted.length - 1]
    };
  }, [activeResult]);

  const upperPackageTitle = (activeResult?.packageName || selectedPkg?.name || 'TRYOUT 1 UMPTKIN 2027').toUpperCase();
  const upperStudentName = (activeResult?.studentName || currentUser?.name || 'PESERTA').toUpperCase();
  const targetCampusLabel = activeResult?.targetPTKIN || currentUser?.targetPTKIN || '-';
  const targetMajorLabel = activeResult?.targetMajor || currentUser?.targetMajor || '-';
  const totalScore1000 = activeResult ? normalizeScore1000(activeResult.score) : 0;

  return (
    <div className="space-y-5">
      {/* Header & Package Tabs */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
          Menu 6 • Evaluasi Skor (Skala 0–1.000) & Analisis Subtes
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Hasil dan Analisis (Tryout 1–5 & Simulasi 1–2)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pantau pencapaian skor skala 0–1.000, status kelulusan, dan analisis kemampuan per subtes untuk setiap paket ujian.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {packages.map((pkg) => {
            const done = myHistory.some((h) => h.packageId === pkg.id);
            const active = pkg.id === selectedPkgId;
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
                {done && (
                  <span
                    className={`w-2 h-2 rounded-full ${active ? 'bg-amber-300' : 'bg-emerald-500'}`}
                  />
                )}
                <span>{pkg.name.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!activeResult ? (
        <div className="bg-white rounded-3xl p-10 border border-emerald-100 text-center max-w-xl mx-auto shadow-2xs">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900">
            BELUM ADA RIWAYAT PENGERJAAN {(selectedPkg?.name || '').toUpperCase()}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            {selectedPkg?.isLocked
              ? 'Paket ini masih berstatus Coming Soon (dikunci oleh Admin).'
              : 'Kerjakan paket ini terlebih dahulu untuk melihat skor otomatis (0–1.000), analisis kekuatan subtes, dan mengunduh sertifikat.'}
          </p>
          {!selectedPkg?.isLocked && (
            <button
              type="button"
              onClick={() =>
                navigateTo(selectedPkg?.category === 'simulasi' ? 'paket-simulasi' : 'paket-tryout')
              }
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Menuju Paket Ujian</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Score Card (Revisi A.2 & A.18 Exact Rules) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-6">
            <div className="text-center pb-6 border-b border-slate-100">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${
                  activeResult.isPassed
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-600'
                }`}
              >
                {activeResult.isPassed ? (
                  <CheckCircle2 className="w-8 h-8" />
                ) : (
                  <XCircle className="w-8 h-8" />
                )}
              </div>

              {/* 1. Huruf Kapital TRYOUT 1 UMPTKIN 2027 */}
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-black tracking-wide text-emerald-900">
                {upperPackageTitle}
              </span>

              {/* 4. Ucapan Personal Nama Peserta + Status Lulus / Belum Lulus */}
              <h3
                className={`mt-3 text-base sm:text-xl font-black leading-snug tracking-tight px-2 ${
                  activeResult.isPassed ? 'text-emerald-900' : 'text-rose-800'
                }`}
              >
                {activeResult.isPassed
                  ? `HALLO ${upperStudentName} SELAMAT KAMU LULUS ${upperPackageTitle}`
                  : `HALLO ${upperStudentName} MAAF KAMU BELUM LULUS ${upperPackageTitle}`}
              </h3>

              {/* Di bawahnya langsung: Target Kampus dan Target Jurusan */}
              <div className="mt-3 max-w-lg mx-auto p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-left grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Target Kampus
                    </p>
                    <p className="font-extrabold text-slate-900 leading-snug">
                      {targetCampusLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Target Jurusan
                    </p>
                    <p className="font-extrabold text-slate-900 leading-snug">
                      {targetMajorLabel}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-3">
                Diselesaikan pada {activeResult.completedAt}
              </p>

              {/* Skor 0–1.000 & Badge Lulus / Belum Lulus (2. Belum Lulus, 3. Hapus Batas Lulus) */}
              <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-3">
                <span className="text-4xl sm:text-5xl font-black text-emerald-800">
                  {totalScore1000.toLocaleString('id-ID')}
                </span>
                <span className="text-lg font-bold text-slate-400">/ 1.000</span>
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-black ${
                    activeResult.isPassed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {activeResult.isPassed ? 'Lulus' : 'Belum Lulus'}
                </span>
              </div>

              {/* Statistik Jawaban TANPA Batas Lulus (Revisi A.18 poin 3) */}
              <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-bold">
                  Benar: {activeResult.correctCount}
                </span>
                <span className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold">
                  Salah: {activeResult.incorrectCount}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-bold">
                  Kosong: {activeResult.emptyCount}
                </span>
              </div>
            </div>

            {/* Horizontal Subtest Bars (0–1.000) */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Performa Per Subtes (Skala 0–1.000)
              </h4>
              {Object.entries(activeResult.subtestScores || {}).map(([subName, data]) => {
                const subScore1000 = normalizeScore1000(data.score);
                const pct =
                  data.percent !== undefined
                    ? data.percent
                    : data.total > 0
                    ? Math.round((data.correct / data.total) * 100)
                    : Math.round(subScore1000 / 10);
                return (
                  <div key={subName} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700">{subName}</span>
                      <span className="font-black text-emerald-800">
                        {subScore1000.toLocaleString('id-ID')}{' '}
                        <span className="text-slate-400 font-medium">
                          / 1.000 ({data.correct}/{data.total} benar)
                        </span>
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => navigateTo('pembahasan', { packageId: activeResult.packageId })}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-colors cursor-pointer"
              >
                <BookOpenCheck className="w-4 h-4 text-emerald-700" />
                <span>Lihat Pembahasan</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('sertifikat', { resultId: activeResult.id })}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Download Sertifikat</span>
              </button>
            </div>
          </div>

          {/* Right Column: Smart Analysis & Certificate Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-emerald-800">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-black">Analisis Kekuatan & Evaluasi Belajar</h4>
              </div>

              {analysisNote && (
                <div className="space-y-2.5 text-xs leading-relaxed">
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/80">
                    <p className="font-extrabold text-emerald-900">
                      Subtes Terkuat: {analysisNote.strongest[0]} (Skor{' '}
                      {normalizeScore1000(analysisNote.strongest[1].score).toLocaleString('id-ID')})
                    </p>
                    <p className="text-slate-600 mt-1">
                      Pertahankan ketelitian Anda pada subtes ini sebagai penyumbang poin tertinggi saat ujian sesungguhnya.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80">
                    <p className="font-extrabold text-amber-900">
                      Prioritas Penguatan: {analysisNote.weakest[0]} (Skor{' '}
                      {normalizeScore1000(analysisNote.weakest[1].score).toLocaleString('id-ID')})
                    </p>
                    <p className="text-slate-600 mt-1">
                      Pelajari kembali modul PDF subtes ini di menu <b>Rangkuman Materi</b> dan bedah kesalahan di menu <b>Pembahasan</b>.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-3xl p-6 text-white space-y-2">
              <p className="text-xs font-bold text-emerald-200 uppercase tracking-wider">
                Profil Peserta & Target Seleksi
              </p>
              <p className="text-base font-black text-amber-300">{upperStudentName}</p>
              <p className="text-sm font-extrabold">{targetCampusLabel}</p>
              <p className="text-xs text-emerald-200">{targetMajorLabel}</p>
              <p className="text-[11px] text-emerald-100/80 pt-2 border-t border-emerald-700/60">
                No. Seri Sertifikat:{' '}
                <span className="font-mono font-bold">{activeResult.certificateSerial}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
