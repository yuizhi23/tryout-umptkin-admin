import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  Lock,
  Unlock,
  Clock,
  FileText,
  MessageCircle,
  KeyRound,
  Play,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  Award
} from 'lucide-react';

export const ExamPackagesPage = ({ category = 'tryout' }) => {
  const {
    packages,
    unlockedPackages,
    redeemPackageCode,
    startExam,
    buildWhatsAppUrl,
    examHistory,
    currentUser,
    navigateTo
  } = useApp();

  const [selectedWaModal, setSelectedWaModal] = useState(null); // { pkg, mode: 'free' | 'paid' }
  const [codeInputs, setCodeInputs] = useState({});

  const filtered = packages.filter((p) => p.category === category);
  const isSimulasi = category === 'simulasi';

  const handleCodeSubmit = (e, pkgId) => {
    e.preventDefault();
    const val = codeInputs[pkgId] || '';
    const res = redeemPackageCode(pkgId, val);
    if (res.success) {
      setCodeInputs((prev) => ({ ...prev, [pkgId]: '' }));
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            {isSimulasi ? 'Menu 4 • Paket Simulasi Nasional' : 'Menu 2 • Paket Tryout Resmi 2027'}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isSimulasi ? 'Paket Simulasi UMPTKIN 2027' : 'Paket Tryout UMPTKIN 2027'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            {isSimulasi
              ? 'Simulasi akbar berstandar Sistem Seleksi Elektronik (SSE) UMPTKIN 2027. Paket bertanda Coming Soon akan dibuka sesuai jadwal resmi Admin.'
              : 'Pilih jalur pendaftaran Gratis (bersyarat via WhatsApp) atau Berbayar Rp10.000 Tanpa Syarat via WhatsApp Admin.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo('hasil-analisis')}
            className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer"
          >
            Lihat Hasil Saya
          </button>
          <button
            type="button"
            onClick={() => navigateTo('sertifikat')}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Sertifikat</span>
          </button>
        </div>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((pkg, idx) => {
          const letter = pkg.code || String.fromCharCode(65 + idx);
          const isUnlockedForUser =
            !pkg.isLocked && (pkg.allowDirectDemo || unlockedPackages.includes(pkg.id));
          const hasCompleted = examHistory.some(
            (h) =>
              h.packageId === pkg.id &&
              (!currentUser || h.studentId === currentUser.id || h.studentName === currentUser.name)
          );

          return (
            <div
              key={pkg.id}
              className={`rounded-3xl border p-6 transition-all flex flex-col justify-between ${
                pkg.isLocked
                  ? 'bg-slate-50/95 border-slate-200/90 opacity-90'
                  : 'bg-white border-emerald-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {/* Top Row Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center ${
                        pkg.isLocked
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-emerald-700 text-white'
                      }`}
                    >
                      {letter}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        pkg.isLocked
                          ? 'bg-slate-200/70 text-slate-600 border-slate-300'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {pkg.isLocked ? '🔒 Coming Soon (Terkunci)' : pkg.badge || 'Tersedia'}
                    </span>
                  </div>

                  {hasCompleted && !pkg.isLocked && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Sudah Dikerjakan
                    </span>
                  )}
                </div>

                {/* Title & Desc */}
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <span>{pkg.name}</span>
                  {pkg.isLocked && <Lock className="w-4 h-4 text-slate-400 shrink-0" />}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{pkg.description}</p>

                {/* Meta Specs */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    {pkg.questionCount} Soal CBT
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {pkg.durationMinutes} Menit
                  </span>
                  {pkg.hasFreeOption && (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/70 font-bold">
                      Gratis (Bersyarat)
                    </span>
                  )}
                  {pkg.hasPaidOption && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/70 font-bold">
                      Berbayar Rp{Number(pkg.paidPrice || 10000).toLocaleString('id-ID')} (Tanpa Syarat)
                    </span>
                  )}
                </div>

                {/* Subtests Breakdown */}
                {pkg.subtests && (
                  <div className="mt-3.5 pt-3.5 border-t border-slate-100 grid grid-cols-2 gap-1.5">
                    {pkg.subtests.map((s, i) => (
                      <div
                        key={i}
                        className="text-[11px] text-slate-600 flex items-center justify-between bg-slate-50 px-2.5 py-1.5 rounded-lg"
                      >
                        <span className="truncate font-medium">{s.name}</span>
                        <span className="font-bold text-emerald-800 ml-1">{s.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Area */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                {pkg.isLocked ? (
                  <div className="p-3.5 rounded-2xl bg-slate-200/70 border border-slate-300/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Lock className="w-4 h-4 shrink-0 text-slate-500" />
                      <div>
                        <p className="text-xs font-extrabold text-slate-700">
                          Paket Masih Dikunci (Coming Soon)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Akan dibuka secara bertahap oleh Admin sesuai jadwal pelaksanaan.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* 2 Jalur WhatsApp sesuai permintaan klien: Gratis (ada syarat) & Berbayar (10k tanpa syarat) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {pkg.hasFreeOption && (
                        <button
                          type="button"
                          onClick={() => setSelectedWaModal({ pkg, mode: 'free' })}
                          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold transition-all cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Daftar Gratis (Via WA)</span>
                        </button>
                      )}

                      {pkg.hasPaidOption && (
                        <a
                          href={buildWhatsAppUrl(pkg.paidWaMessage)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-xs transition-all"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>
                            Berbayar Rp{Number(pkg.paidPrice || 10000) / 1000}K (Tanpa Syarat)
                          </span>
                        </a>
                      )}
                    </div>

                    {/* Area Masuk / Mulai Ujian CBT */}
                    {isUnlockedForUser ? (
                      <button
                        type="button"
                        onClick={() => startExam(pkg.id)}
                        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md shadow-emerald-900/15 transition-all cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>
                          {hasCompleted ? 'Kerjakan Ulang Ujian CBT' : 'Mulai Kerjakan Ujian CBT'}
                        </span>
                      </button>
                    ) : (
                      <form
                        onSubmit={(e) => handleCodeSubmit(e, pkg.id)}
                        className="flex items-center gap-2"
                      >
                        <div className="relative flex-1">
                          <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={codeInputs[pkg.id] || ''}
                            onChange={(e) =>
                              setCodeInputs((prev) => ({ ...prev, [pkg.id]: e.target.value }))
                            }
                            placeholder="Masukkan Kode Akses dari WA Admin..."
                            className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Buka</span>
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Info Syarat Gratis -> Lanjut ke WhatsApp */}
      <Modal
        isOpen={Boolean(selectedWaModal)}
        onClose={() => setSelectedWaModal(null)}
        title={`Syarat Pendaftaran Gratis — ${selectedWaModal?.pkg?.name || ''}`}
      >
        {selectedWaModal && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-2">
              <p className="font-extrabold flex items-center gap-1.5 text-emerald-900">
                <ShieldAlert className="w-4 h-4 text-emerald-700" />
                <span>Ketentuan Jalur Gratis (Bersyarat):</span>
              </p>
              <p className="whitespace-pre-line leading-relaxed text-slate-700">
                {selectedWaModal.pkg.freeRequirements}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
              Tidak ingin repot memenuhi syarat share? Anda bisa memilih{' '}
              <b>
                Jalur Berbayar cuma Rp
                {Number(selectedWaModal.pkg.paidPrice || 10000).toLocaleString('id-ID')} tanpa
                syarat
              </b>{' '}
              langsung lewat WhatsApp Admin.
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <a
                href={buildWhatsAppUrl(selectedWaModal.pkg.freeWaMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSelectedWaModal(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Lanjut Konfirmasi Syarat ke WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedWaModal(null)}
                className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
