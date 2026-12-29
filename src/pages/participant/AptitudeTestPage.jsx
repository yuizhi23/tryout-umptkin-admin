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
  Briefcase,
  Info,
  BarChart3
} from 'lucide-react';

const SCALE_OPTIONS = [
  { val: 1, label: 'Sangat Tidak Sesuai' },
  { val: 2, label: 'Kurang Sesuai' },
  { val: 3, label: 'Netral / Cukup' },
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
            Menu 9 • Asesmen Psikometri Minat & Rekomendasi 5 Jurusan Real
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Tes Bakat dan Minat Perguruan Tinggi 2027
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Sistem menghitung bobot skor aktual (Skala Likert 1–5) pada <b>5 Dimensi Akademik</b> berdasarkan jawaban Anda secara real-time—bukan hasil acak—untuk merekomendasikan 5 jurusan paling akurat.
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

      {/* Transparent Scoring Methodology Card (Revisi A.5) */}
      <div className="bg-emerald-50/70 rounded-2xl p-4 sm:p-5 border border-emerald-200/80 flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-extrabold text-emerald-950">
            Cara Kerja Perhitungan Tes Bakat & Minat (100% Real Sesuai Jawaban Peserta):
          </p>
          <p className="leading-relaxed">
            1) Setiap pertanyaan memiliki <b>Dimensi Rumpun Ilmu</b> (Sosial-Humaniora, Pendidikan, Ekonomi & Bisnis, Hukum & Syariah, serta Sains & Teknologi) beserta bobot terukur. • 2) Jawaban skala <b>1 s/d 5</b> peserta diakumulasikan terhadap skor maksimum tiap rumpun menjadi <b>Persentase Kecocokan Aktual (%)</b>. • 3) Sistem mengurutkan <b>Top 5 Jurusan</b> dengan persentase tertinggi dari profil unik peserta.
          </p>
        </div>
      </div>

      {/* State 1: Intro Hero */}
      {!started && !aptitudeResult && (
        <div className="bg-gradient-to-br from-white via-[#F0FDF4] to-[#D1FAE5] rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-xs max-w-3xl mx-auto text-center space-y-5">
          <div className="w-20 h-20 rounded-3xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-700/20">
            <Brain className="w-10 h-10" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            {totalQ} Pertanyaan Terbobot • Grafik 5 Dimensi & Top 5 Jurusan Real
          </span>
          <h3 className="text-2xl font-black text-emerald-950">
            Temukan Jurusan Kuliah yang Paling Cocok Untukmu
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Tidak ada jawaban benar atau salah. Pilihlah skala 1–5 yang paling jujur menggambarkan minat belajar dan rencana kariermu.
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
          <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-emerald-100 sticky top-16 z-10 shadow-sm flex items-center justify-between gap-3">
            <span className="text-xs font-extrabold text-emerald-900">
              Terjawab: {answeredCount} / {totalQ}
            </span>
            <div className="w-36 sm:w-64 h-2.5 bg-emerald-100 rounded-full overflow-hidden">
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
                    Dimensi Rumpun: {q.dimension}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-1">
                {SCALE_OPTIONS.map((opt) => {
                  const picked = answers[q.id] === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.val }))}
                      className={`py-2 px-1 sm:p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        picked
                          ? 'bg-emerald-700 text-white border-emerald-700 font-extrabold shadow-sm'
                          : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200 font-semibold'
                      }`}
                    >
                      <span className="block text-sm font-black">{opt.val}</span>
                      <span className="block text-[9px] sm:text-[10px] leading-tight mt-0.5">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {allAnswered
                ? 'Seluruh pertanyaan sudah terjawab! Klik tombol di samping untuk menghitung skor 5 dimensi & rekomendasi jurusanmu.'
                : `Silakan jawab seluruh pertanyaan (${totalQ - answeredCount} belum dipilih) agar bobot perhitungan 100% akurat.`}
            </p>
            <button
              type="submit"
              disabled={answeredCount === 0}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-extrabold shadow-md cursor-pointer"
            >
              Hitung Skor & Lihat 5 Rekomendasi Jurusan →
            </button>
          </div>
        </form>
      )}

      {/* State 3: Dimension Breakdown + Top 5 Recommended Majors Result */}
      {!started && aptitudeResult && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 rounded-3xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Hasil Kalkulasi Bobot Jawaban Anda ({aptitudeResult.completedAt})
              </span>
              <h3 className="text-xl font-black">
                Profil Minat Akademik & Top 5 Rekomendasi Jurusan Anda
              </h3>
              <p className="text-xs text-emerald-100/90 mt-0.5">
                Klik tombol <b>Jadikan Target Jurusan</b> untuk menyimpannya langsung ke Profil & Sertifikat Anda.
              </p>
            </div>
          </div>

          {/* Real Dimension Breakdown Bars */}
          {Array.isArray(aptitudeResult.dimensionBreakdown) &&
            aptitudeResult.dimensionBreakdown.length > 0 && (
              <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-700" />
                  <h4 className="text-sm font-black text-slate-900">
                    Peta Persentase Kecocokan Rumpun Ilmu Anda (Berdasarkan Skor Jawaban)
                  </h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aptitudeResult.dimensionBreakdown.map((d) => (
                    <div
                      key={d.dimension}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">{d.dimension}</span>
                        <span className="font-black text-emerald-700">{d.percent}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${Math.min(100, Math.max(0, d.percent))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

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
                      Skor Kecocokan {rec.matchPercent}%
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
