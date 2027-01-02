import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { RequirementPosterCard } from '../../components/common/RequirementPosterCard';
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
  Award,
  Image as ImageIcon,
  RotateCw,
  RefreshCw,
  ShieldAlert
} from 'lucide-react';

export const ExamPackagesPage = ({ category = 'tryout' }) => {
  const {
    packages,
    unlockedPackages,
    redeemPackageCode,
    refreshCloudData,
    startExam,
    getSavedExamForPackage,
    buildWhatsAppUrl,
    examHistory,
    currentUser,
    siteSettings,
    showToast,
    navigateTo
  } = useApp();

  const [selectedWaModal, setSelectedWaModal] = useState(null); // { pkg }
  const [codeInputs, setCodeInputs] = useState({});
  const [checkingAccess, setCheckingAccess] = useState(false);

  const filtered = packages.filter((p) => p.category === category);
  const isSimulasi = category === 'simulasi';

  const handleCodeSubmit = async (e, pkgId) => {
    e.preventDefault();
    const val = codeInputs[pkgId] || '';
    const res = await redeemPackageCode(pkgId, val);
    if (res?.success) {
      setCodeInputs((prev) => ({ ...prev, [pkgId]: '' }));
    }
  };

  const handleCheckAccessStatus = async () => {
    setCheckingAccess(true);
    await refreshCloudData();
    setCheckingAccess(false);
    showToast('Status akses terbaru dari Admin telah diperiksa.', 'info');
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            {isSimulasi
              ? 'Menu 4 • Paket Simulasi Nasional (Skor 0–1.000)'
              : 'Menu 2 • Paket Tryout Resmi 2027 (Skor 0–1.000)'}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isSimulasi ? 'Paket Simulasi UMPTKIN 2027' : 'Paket Tryout UMPTKIN 2027'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            {isSimulasi
              ? 'Simulasi akbar berstandar Sistem Seleksi Elektronik (SSE) dengan skala nilai 0–1.000. Poster syarat pendaftaran gratis langsung ditampilkan pada paket yang bersyarat.'
              : 'Skala penilaian resmi 0–1.000. Pilih jalur Gratis (Poster Syarat langsung tampil di bawah) atau Berbayar Rp10.000 Tanpa Syarat via WhatsApp Admin.'}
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((pkg, idx) => {
          const letter = pkg.code || String.fromCharCode(65 + idx);
          const isUnlockedForUser =
            !pkg.isLocked && (pkg.allowDirectDemo || unlockedPackages.includes(pkg.id));
          const hasCompleted = Boolean(
            currentUser &&
              examHistory.some((h) => h.packageId === pkg.id && h.studentId === currentUser.id)
          );
          const savedSession = getSavedExamForPackage ? getSavedExamForPackage(pkg.id) : null;
          const savedAnsweredCount = savedSession
            ? Object.keys(savedSession.answers || {}).length
            : 0;

          return (
            <div
              key={pkg.id}
              className={`rounded-3xl border p-6 transition-all flex flex-col justify-between ${
                pkg.isLocked
                  ? 'bg-slate-50/95 border-slate-200/90 opacity-95'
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
                  <span>{pkg.name.toUpperCase()}</span>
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
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-900 text-amber-300 font-extrabold">
                    Nilai 0–1.000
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

                {/* Poster Syarat Langsung Muncul untuk Paket Bersyarat yang Aktif (Revisi A.1) */}
                {pkg.hasFreeOption && !pkg.isLocked && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-emerald-800 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Poster Syarat Jalur Gratis:</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedWaModal({ pkg })}
                        className="text-[11px] font-extrabold text-emerald-700 hover:underline cursor-pointer"
                      >
                        Perbesar Poster →
                      </button>
                    </div>
                    <RequirementPosterCard
                      posterUrl={pkg.requirementPosterUrl}
                      title={pkg.name}
                      subtitle="POSTER SYARAT JALUR GRATIS"
                      requirementsText={pkg.freeRequirements}
                      brandName={siteSettings.brandName}
                      instagram={siteSettings.instagram}
                      whatsappDisplay={siteSettings.adminWhatsAppDisplay}
                    />
                  </div>
                )}
              </div>

              {/* Action Area */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                {pkg.isLocked ? (
                  <div className="space-y-2.5">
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
                    {pkg.hasFreeOption && (
                      <button
                        type="button"
                        onClick={() => setSelectedWaModal({ pkg })}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Lihat Poster Syarat Pendaftaran</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* 2 Jalur WhatsApp: Gratis (Poster Syarat) & Berbayar (10k tanpa syarat) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {pkg.hasFreeOption && (
                        <button
                          type="button"
                          onClick={() => setSelectedWaModal({ pkg })}
                          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold transition-all cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Daftar Gratis (Kirim Bukti WA)</span>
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

                    {/* Area Masuk / Lanjutkan Ujian Tersimpan / Mulai Ujian CBT (Revisi A.22) */}
                    {isUnlockedForUser ? (
                      savedSession ? (
                        <button
                          type="button"
                          onClick={() => startExam(pkg.id)}
                          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-emerald-950 text-xs font-black shadow-md transition-all cursor-pointer"
                        >
                          <RotateCw className="w-4 h-4" />
                          <span>
                            Lanjutkan Ujian Tersimpan ({savedAnsweredCount} Soal Terjawab)
                          </span>
                        </button>
                      ) : (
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
                      )
                    ) : (
                      <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-2.5">
                        <div className="flex items-start gap-2 text-[11px] text-amber-950">
                          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div className="leading-relaxed">
                            <p className="font-extrabold">Verifikasi Akses Diperlukan Sebelum Mulai Ujian</p>
                            <p className="text-slate-700 mt-0.5">
                              1) Pilih jalur <b>Daftar Gratis (Kirim Bukti Syarat WA)</b> atau <b>Berbayar Rp{Number(pkg.paidPrice || 10000) / 1000}K (Kirim Bukti Bayar WA)</b> di atas.
                              <br />
                              2) Setelah diverifikasi Admin, masukkan <b>Kode Akses dari WA Admin</b> di bawah ini, atau tekan <b>Cek Status Akses</b> jika Admin sudah membukakan langsung ke akun Anda.
                            </p>
                          </div>
                        </div>

                        <form
                          onSubmit={(e) => handleCodeSubmit(e, pkg.id)}
                          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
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
                              className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white border border-amber-300 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                          <button
                            type="submit"
                            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                          >
                            <Unlock className="w-3.5 h-3.5" />
                            <span>Buka Akses</span>
                          </button>
                        </form>

                        <button
                          type="button"
                          disabled={checkingAccess}
                          onClick={handleCheckAccessStatus}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 text-emerald-700 ${checkingAccess ? 'animate-spin' : ''}`} />
                          <span>{checkingAccess ? 'Memeriksa...' : 'Cek Status Akses (Jika Sudah Dibuka Admin)'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Poster Syarat Gratis -> Lanjut ke WhatsApp */}
      <Modal
        isOpen={Boolean(selectedWaModal)}
        onClose={() => setSelectedWaModal(null)}
        title={`Poster Syarat Gratis — ${(selectedWaModal?.pkg?.name || '').toUpperCase()}`}
        maxWidth="max-w-xl"
      >
        {selectedWaModal && (
          <div className="space-y-4">
            <RequirementPosterCard
              posterUrl={selectedWaModal.pkg.requirementPosterUrl}
              title={selectedWaModal.pkg.name}
              subtitle="JALUR PENDAFTARAN GRATIS (BERSYARAT)"
              requirementsText={selectedWaModal.pkg.freeRequirements}
              brandName={siteSettings.brandName}
              instagram={siteSettings.instagram}
              whatsappDisplay={siteSettings.adminWhatsAppDisplay}
            />

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
              Tidak ingin repot memenuhi syarat share? Anda bisa memilih{' '}
              <b>
                Jalur Berbayar cuma Rp
                {Number(selectedWaModal.pkg.paidPrice || 10000).toLocaleString('id-ID')} tanpa
                syarat
              </b>{' '}
              langsung lewat WhatsApp Admin.
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(selectedWaModal.pkg.freeWaMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSelectedWaModal(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Bukti Syarat ke WhatsApp Admin</span>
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
