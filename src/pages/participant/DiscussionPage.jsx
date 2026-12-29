import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import { Modal } from '../../components/common/Modal';
import {
  BookOpenCheck,
  Lock,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Filter,
  Volume2,
  ZoomIn
} from 'lucide-react';

export const DiscussionPage = () => {
  const { packages, getQuestionsForPackage, examHistory, currentUser, pageParams } = useApp();

  const [selectedPkgId, setSelectedPkgId] = useState(pageParams?.packageId || 'TO-1');
  const [filterStatus, setFilterStatus] = useState('all'); // all | correct | wrong | empty
  const [filterSubtest, setFilterSubtest] = useState('Semua');
  const [zoomImage, setZoomImage] = useState(null);

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const pkgQuestions = useMemo(
    () => (selectedPkg ? getQuestionsForPackage(selectedPkg.id) : []),
    [selectedPkg, getQuestionsForPackage]
  );

  // Strict user matching by studentId (Revisi A.16)
  const latestAttempt = useMemo(() => {
    if (!currentUser) return null;
    return examHistory.find(
      (h) => h.packageId === selectedPkg?.id && h.studentId === currentUser.id
    );
  }, [examHistory, selectedPkg, currentUser]);

  const subtestList = useMemo(() => {
    const set = new Set(pkgQuestions.map((q) => q.subtest));
    return ['Semua', ...Array.from(set)];
  }, [pkgQuestions]);

  const filteredQuestions = useMemo(() => {
    return pkgQuestions.filter((q) => {
      if (filterSubtest !== 'Semua' && q.subtest !== filterSubtest) return false;
      if (!latestAttempt || filterStatus === 'all') return true;
      const userAns = latestAttempt.answers?.[q.id];
      if (filterStatus === 'correct') return userAns === q.correctKey;
      if (filterStatus === 'wrong') return Boolean(userAns) && userAns !== q.correctKey;
      if (filterStatus === 'empty') return !userAns;
      return true;
    });
  }, [pkgQuestions, filterSubtest, filterStatus, latestAttempt]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <BookOpenCheck className="w-3.5 h-3.5 text-emerald-600" />
          Menu 5 • Kunci Jawaban & Pembahasan Lengkap
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Pembahasan Tryout 1–5 & Simulasi 1–2
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pilih paket ujian di bawah ini. Pembahasan (teks, gambar, maupun audio) hanya terbuka apabila sudah dipublikasikan oleh Admin.
        </p>

        {/* Package Selector Tabs */}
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
                {!pkg.discussionPublished && <Lock className="w-3.5 h-3.5 opacity-75" />}
                <span>{pkg.name.replace(' UMPTKIN 2027', '')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Gate: Admin Discussion Publish Toggle */}
      {!selectedPkg?.discussionPublished ? (
        <div className="bg-white rounded-3xl p-10 border border-emerald-100 text-center max-w-xl mx-auto shadow-2xs">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900">
            Pembahasan {selectedPkg?.name} Belum Dipublikasikan
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Akses pembahasan untuk paket ini masih dikunci oleh Admin untuk menjaga kejujuran selama periode pengerjaan berlangsung. Silakan cek kembali setelah Admin membuka publikasi pembahasan.
          </p>
        </div>
      ) : (
        <>
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <Filter className="w-4 h-4 text-emerald-600 mr-1" />
              {subtestList.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setFilterSubtest(sub)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    filterSubtest === sub
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

            {latestAttempt && (
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: 'Semua' },
                  { id: 'correct', label: 'Benar' },
                  { id: 'wrong', label: 'Salah' },
                  { id: 'empty', label: 'Kosong' }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterStatus(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      filterStatus === f.id
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Question Cards */}
          <div className="space-y-4">
            {filteredQuestions.map((q, index) => {
              const userAns = latestAttempt?.answers?.[q.id];
              const isCorrect = userAns === q.correctKey;

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white text-xs font-black">
                        Soal #{q.number || index + 1}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold">
                        {q.subtest}
                      </span>
                      {q.category && (
                        <span className="text-[11px] text-slate-400 font-medium">
                          • {q.category}
                        </span>
                      )}
                    </div>

                    {latestAttempt && (
                      <div>
                        {!userAns ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                            <MinusCircle className="w-3.5 h-3.5" /> Tidak Dijawab
                          </span>
                        ) : isCorrect ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Jawaban Anda Benar ({userAns})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                            <XCircle className="w-3.5 h-3.5" /> Jawaban Anda: {userAns} (Kunci:{' '}
                            {q.correctKey})
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Question Audio & Image (B.1) */}
                  {q.questionAudio && (
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <p className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Audio Soal:</span>
                      </p>
                      <audio controls src={q.questionAudio} className="w-full h-9" />
                    </div>
                  )}

                  {q.questionImage && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
                      <img
                        src={q.questionImage}
                        alt={`Gambar Soal #${q.number || index + 1}`}
                        onClick={() => setZoomImage(q.questionImage)}
                        className="max-h-72 w-auto mx-auto object-contain rounded-xl cursor-zoom-in"
                      />
                    </div>
                  )}

                  {/* Question Text */}
                  <div className="text-sm text-slate-800 leading-relaxed font-medium whitespace-pre-line">
                    <RichQuestionText text={q.questionText} />
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt) => {
                      const isKey = opt.key === q.correctKey;
                      const isPickedWrong =
                        latestAttempt && userAns === opt.key && opt.key !== q.correctKey;
                      return (
                        <div
                          key={opt.key}
                          className={`p-3 rounded-xl border text-xs flex items-center justify-between gap-3 ${
                            isKey
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                              : isPickedWrong
                              ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold'
                              : 'bg-slate-50/70 border-slate-200/70 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 flex-1">
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                                isKey
                                  ? 'bg-emerald-600 text-white'
                                  : isPickedWrong
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-white border border-slate-300 text-slate-600'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <div className="flex-1">
                              <RichQuestionText text={opt.text} isOption />
                            </div>
                          </div>
                          {isKey && (
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white shrink-0">
                              Kunci Benar
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation Box (Supports Text + Image + Audio - B.1) */}
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-xs text-slate-700 leading-relaxed space-y-3">
                    <p className="font-extrabold text-emerald-900">
                      Pembahasan Resmi (Kunci: {q.correctKey}):
                    </p>

                    {q.explanationAudio && (
                      <div className="p-2.5 rounded-xl bg-white border border-emerald-200 space-y-1">
                        <p className="text-[11px] font-bold text-emerald-900 flex items-center gap-1.5">
                          <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Audio Penjelasan Mentor:</span>
                        </p>
                        <audio controls src={q.explanationAudio} className="w-full h-9" />
                      </div>
                    )}

                    {q.explanationImage && (
                      <div className="rounded-xl border border-emerald-200 bg-white p-2.5 text-center">
                        <img
                          src={q.explanationImage}
                          alt="Gambar Pembahasan"
                          onClick={() => setZoomImage(q.explanationImage)}
                          className="max-h-72 w-auto mx-auto object-contain rounded-lg cursor-zoom-in"
                        />
                        <button
                          type="button"
                          onClick={() => setZoomImage(q.explanationImage)}
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                        >
                          <ZoomIn className="w-3 h-3" />
                          <span>Perbesar Gambar Pembahasan</span>
                        </button>
                      </div>
                    )}

                    <RichQuestionText text={q.explanation} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <Modal
        isOpen={Boolean(zoomImage)}
        onClose={() => setZoomImage(null)}
        title="Pratinjau Gambar Penuh"
        maxWidth="max-w-3xl"
      >
        {zoomImage && (
          <div className="text-center">
            <img
              src={zoomImage}
              alt="Gambar Penuh"
              className="max-h-[75vh] w-auto mx-auto object-contain rounded-xl"
            />
          </div>
        )}
      </Modal>
    </div>
  );
};
