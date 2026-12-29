import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { Modal } from '../../components/common/Modal';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Save,
  Volume2,
  ZoomIn,
  LogOut
} from 'lucide-react';

export const ExamPage = () => {
  const {
    activeExam,
    getQuestionsForPackage,
    setExamAnswer,
    clearExamAnswer,
    toggleExamDoubtful,
    setExamQuestionIndex,
    updateTimeRemaining,
    finishExam,
    pauseAndExitExam,
    navigateTo,
    siteSettings
  } = useApp();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    if (!activeExam) {
      navigateTo('paket-tryout');
      return;
    }
    const timer = setInterval(() => {
      if (activeExam.timeRemaining <= 1) {
        clearInterval(timer);
        finishExam();
      } else {
        updateTimeRemaining(activeExam.timeRemaining - 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam]);

  if (!activeExam) return null;

  const pkgQuestions = getQuestionsForPackage(activeExam.packageId);
  const currentIdx = Math.min(activeExam.currentQuestionIndex || 0, pkgQuestions.length - 1);
  const currentQ = pkgQuestions[currentIdx];

  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = pkgQuestions.filter((q) => Boolean(activeExam.answers[q.id])).length;
  const doubtfulCount = pkgQuestions.filter((q) => Boolean(activeExam.doubtful[q.id])).length;

  return (
    <div className="min-h-screen bg-[#ECFDF5]/70 flex flex-col">
      {/* Top CBT Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-emerald-200 px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <div>
            <p className="text-xs sm:text-sm font-black text-emerald-950 leading-none">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <p className="text-[11px] font-bold text-emerald-700 uppercase">
                {activeExam.packageName}
              </p>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-extrabold text-emerald-800">
                <Save className="w-3 h-3 text-emerald-600" />
                <span>Tersimpan Otomatis</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono text-sm sm:text-base font-black ${
              activeExam.timeRemaining < 300
                ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}
          >
            <Clock className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-sans font-bold text-slate-500 hidden md:inline">
              Sisa Waktu
            </span>
            <span>{formatTime(activeExam.timeRemaining)}</span>
          </div>

          <button
            type="button"
            onClick={pauseAndExitExam}
            title="Simpan jawaban sementara & keluar ke menu"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Simpan & Keluar</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer"
          >
            Selesai Ujian
          </button>
        </div>
      </header>

      {/* Auto-save reassurance strip */}
      <div className="bg-emerald-900 text-emerald-50 text-[11px] px-4 py-1.5 text-center font-medium">
        Seluruh jawaban & sisa waktu Anda <b>otomatis tersimpan</b> di perangkat. Jika tidak sengaja keluar atau tertutup, Anda dapat melanjutkan kembali kapan saja tanpa kehilangan jawaban.
      </div>

      {/* Main Split Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Question Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-8 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-6">
          {currentQ && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900">
                    Soal Nomor {currentIdx + 1} dari {pkgQuestions.length}
                  </h2>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold">
                    Subtes: {currentQ.subtest}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExamDoubtful(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    activeExam.doubtful[currentQ.id]
                      ? 'bg-amber-400 text-amber-950 border-amber-500'
                      : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Ragu-Ragu</span>
                </button>
              </div>

              {/* Optional Question Audio (B.1) */}
              {currentQ.questionAudio && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
                  <p className="text-[11px] font-extrabold text-emerald-900 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                    <span>Audio Soal (Putar untuk mendengarkan):</span>
                  </p>
                  <audio controls src={currentQ.questionAudio} className="w-full h-10" />
                </div>
              )}

              {/* Optional Question Image (B.1) */}
              {currentQ.questionImage && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <img
                    src={currentQ.questionImage}
                    alt={`Gambar Soal ${currentIdx + 1}`}
                    onClick={() => setZoomImage(currentQ.questionImage)}
                    className="max-h-80 w-auto mx-auto object-contain rounded-xl cursor-zoom-in"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomImage(currentQ.questionImage)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Klik gambar untuk memperbesar</span>
                  </button>
                </div>
              )}

              {/* Question Stem */}
              <div className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium whitespace-pre-line">
                <RichQuestionText text={currentQ.questionText} />
              </div>

              {/* Options A - E */}
              <div className="space-y-2.5 pt-1">
                {currentQ.options.map((opt) => {
                  const selected = activeExam.answers[currentQ.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setExamAnswer(currentQ.id, opt.key)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                        selected
                          ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/20 text-emerald-950 font-bold'
                          : 'bg-slate-50/70 hover:bg-emerald-50/40 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                          selected
                            ? 'bg-emerald-700 text-white'
                            : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <div className="flex-1 text-xs sm:text-sm">
                        <RichQuestionText text={opt.text} isOption />
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeExam.answers[currentQ.id] && (
                <div>
                  <button
                    type="button"
                    onClick={() => clearExamAnswer(currentQ.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Pilihan Jawaban</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setExamQuestionIndex(Math.max(0, currentIdx - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-extrabold text-slate-700 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < pkgQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setExamQuestionIndex(currentIdx + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Selesai & Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Question Palette */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs h-fit space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900">Navigasi Soal</h3>
            <span className="text-[11px] font-bold text-emerald-700">Skala Nilai 0–1.000</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600" /> Dijawab ({answeredCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-400" /> Ragu ({doubtfulCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-200" /> Kosong ({pkgQuestions.length - answeredCount})
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-5 gap-2 max-h-96 overflow-y-auto pr-1">
            {pkgQuestions.map((q, idx) => {
              const isCurr = idx === currentIdx;
              const isDoubt = activeExam.doubtful[q.id];
              const isAns = Boolean(activeExam.answers[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setExamQuestionIndex(idx)}
                  className={`h-10 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    isCurr ? 'ring-2 ring-emerald-900 scale-105 ' : ''
                  }${
                    isDoubt
                      ? 'bg-amber-400 text-amber-950'
                      : isAns
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold shadow-sm cursor-pointer"
          >
            Kumpulkan Jawaban Ujian
          </button>
        </div>
      </div>

      {/* Image Zoom Lightbox */}
      <Modal
        isOpen={Boolean(zoomImage)}
        onClose={() => setZoomImage(null)}
        title="Pratinjau Gambar Soal"
        maxWidth="max-w-3xl"
      >
        {zoomImage && (
          <div className="text-center">
            <img
              src={zoomImage}
              alt="Gambar Soal Penuh"
              className="max-h-[75vh] w-auto mx-auto object-contain rounded-xl"
            />
          </div>
        )}
      </Modal>

      {/* Confirm Submit Modal */}
      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Konfirmasi Selesai Ujian CBT"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold">Periksa Kembali Rekap Jawaban Anda:</p>
              <p className="mt-1">
                Terjawab: <b>{answeredCount}</b> dari <b>{pkgQuestions.length}</b> soal • Ragu-ragu:{' '}
                <b>{doubtfulCount}</b> soal • Belum dijawab:{' '}
                <b>{pkgQuestions.length - answeredCount}</b> soal.
              </p>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setConfirmOpen(false);
                finishExam();
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer"
            >
              Ya, Selesai & Hitung Skor (0–1.000)
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Kembali ke Soal
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
