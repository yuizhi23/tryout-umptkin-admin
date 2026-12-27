import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Brain,
  ArrowRight,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Building2,
  Briefcase
} from 'lucide-react';

const SCALE_OPTIONS = [
  { val: 1, label: 'Sangat Kurang Sesuai' },
  { val: 2, label: 'Kurang Sesuai' },
  { val: 3, label: 'Cukup / Netral' },
  { val: 4, label: 'Sesuai' },
  { val: 5, label: 'Sangat Sesuai!' }
];

export const AptitudeTestPage = () => {
  const { aptitudeQuestions, aptitudeResult, submitAptitudeTest, updateUserProfile } = useApp();

  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const totalQ = aptitudeQuestions.length;
  const allAnswered = totalQ > 0 && answeredCount === totalQ;

  const handleFinish = (e) => {
    e.preventDefault();
    submitAptitudeTest(answers);
    setStarted(false);
  };

  const handleRetake = () => {
    setAnswers({});
    setStarted(true);
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Brain className="w-3.5 h-3.5 text-emerald-600" />
            Menu 9 • Pemetaan Minat & Rekomendasi 5 Prodi PTKIN
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Tes Bakat dan Minat UMPTKIN 2027
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Jawab beberapa pernyataan singkat mengenai minat belajar & cita-citamu. Sistem otomatis merekomendasikan <b>5 Jurusan PTKIN terbaik</b> sesuai profil jawabanmu!
          </p>
        </div>

        {aptitudeResult && !started && (
          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi Tes</span>
          </button>
        )}
      </div>

      {/* State 1: Intro Hero (Matches Image 5 Bottom-Center) */}
      {!started && !aptitudeResult && (
        <div className="bg-gradient-to-br from-white via-[#F0FDF4] to-[#D1FAE5] rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-xs max-w-3xl mx-auto text-center space-y-5">
          <div className="w-20 h-20 rounded-3xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-700/20">
            <Brain className="w-10 h-10" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            {totalQ} Pertanyaan Singkat • Hasil Instan 5 Jurusan
          </span>
          <h3 className="text-2xl font-black text-emerald-950">
            Temukan Jurusan PTKIN yang Paling Cocok Untukmu
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Tidak ada jawaban benar atau salah. Pilihlah skala yang paling menggambarkan diri dan ketertarikanmu agar rekomendasi 5 jurusan akurat.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
          >
            <span>Mulai Tes Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* State 2: Questionnaire Form */}
      {started && (
        <form onSubmit={handleFinish} className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-emerald-100 sticky top-18 z-10 shadow-xs flex items-center justify-between gap-4">
            <span className="text-xs font-extrabold text-emerald-900">
              Progres Pengisian: {answeredCount} / {totalQ} Pertanyaan
            </span>
            <div className="w-44 sm:w-64 h-2.5 bg-emerald-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all"
                style={{ width: `${totalQ > 0 ? (answeredCount / totalQ) * 100 : 0}%` }}
              />
            </div>
          </div>

          {aptitudeQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-3.5"
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-emerald-700 text-white text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">{q.question}</p>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mt-1 inline-block">
                    Dimensi: {q.dimension}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                {SCALE_OPTIONS.map((opt) => {
                  const picked = answers[q.id] === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.val }))}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        picked
                          ? 'bg-emerald-700 text-white border-emerald-700 font-extrabold shadow-xs'
                          : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200 font-semibold'
                      }`}
                    >
                      <span className="block text-sm font-black">{opt.val}</span>
                      <span className="block text-[10px] leading-tight mt-0.5">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {allAnswered
                ? 'Seluruh pertanyaan sudah terjawab! Klik tombol di samping untuk melihat 5 rekomendasi jurusanmu.'
                : `Masih ada ${totalQ - answeredCount} pertanyaan yang belum dipilih (atau langsung lihat estimasi).`}
            </p>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md cursor-pointer"
            >
              Lihat 5 Rekomendasi Jurusan Saya →
            </button>
          </div>
        </form>
      )}

      {/* State 3: Top 5 Recommended Majors Result */}
      {!started && aptitudeResult && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 rounded-3xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Hasil Analisis Selesai ({aptitudeResult.completedAt})
              </span>
              <h3 className="text-xl font-black">
                Top 5 Rekomendasi Jurusan PTKIN Sesuai Jawaban Anda
              </h3>
              <p className="text-xs text-emerald-100/90 mt-0.5">
                Klik tombol <b>Jadikan Target Jurusan</b> untuk menyimpannya langsung ke Profil & Sertifikat Anda.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {(aptitudeResult.recommendations || []).map((rec, idx) => (
              <div
                key={rec.id}
                className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white text-xs font-black">
                      Rekomendasi #{idx + 1}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-extrabold">
                      Kecocokan {rec.matchPercent}%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 text-[11px] font-bold">
                      Rumpun {rec.dimension}
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{rec.major}</span>
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">{rec.reason}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <b>Kampus Unggulan:</b> {rec.campuses}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <b>Prospek Karier:</b> {rec.careers}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => updateUserProfile({ targetMajor: rec.major })}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-700 text-emerald-900 hover:text-white border border-emerald-300 text-xs font-extrabold transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Jadikan Target Jurusan</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
