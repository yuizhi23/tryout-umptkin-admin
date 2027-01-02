import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  SCHOOL_SUBJECT_STRENGTHS,
  WORK_STYLE_OPTIONS
} from '../../data/aptitudeData';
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
  BarChart3,
  BookOpen,
  Compass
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
  const [campusTrack, setCampusTrack] = useState('ALL'); // 'ALL' | 'PTN' | 'PTKIN'
  const [subjectStrengths, setSubjectStrengths] = useState([]);
  const [workStyle, setWorkStyle] = useState('');

  const answeredCount = Object.keys(answers).length;
  const totalQ = aptitudeQuestions.length;
  const allAnswered = totalQ > 0 && answeredCount === totalQ;

  const toggleSubject = (id) => {
    setSubjectStrengths((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleFinish = (e) => {
    e.preventDefault();
    submitAptitudeTest(answers, { campusTrack, subjectStrengths, workStyle });
    setStarted(false);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubjectStrengths([]);
    setWorkStyle('');
    setCampusTrack('ALL');
    setStarted(true);
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Brain className="w-3.5 h-3.5 text-emerald-600" />
            Menu 9 • Asesmen 10 Rumpun Jurusan Nasional (PTN & PTKIN)
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">
            Tes Bakat dan Minat Perguruan Tinggi 2027
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Menggabungkan <b>3 indikator presisi</b>: Fokus Jalur Kampus (PTN / PTKIN / Keduanya), Mata Pelajaran Terkuat, Gaya Kerja Impian, dan <b>20 pertanyaan psikometri</b> pada <b>10 rumpun ilmu lengkap</b> (Kedokteran, IT, Teknik, Sains/Pertanian, Ekonomi, Hukum/HI, Psikologi/Komunikasi, Pendidikan, Seni/Desain/Bahasa, dan Keislaman/Syariah).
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

      {/* Transparent Scoring Methodology Card */}
      <div className="bg-emerald-50/70 rounded-2xl p-4 sm:p-5 border border-emerald-200/80 flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-extrabold text-emerald-950">
            Cara Kerja Perhitungan Presisi Tinggi (Mencakup Seluruh Rumpun 8.307 Prodi PTN & 1.392 Prodi PTKIN):
          </p>
          <p className="leading-relaxed">
            1) <b>Profil Akademik</b> (Mata Pelajaran Terkuat + Gaya Kerja) memberi bonus presisi hingga +12% pada rumpun ilmu yang sesuai. • 2) <b>20 Pernyataan Skala 1–5</b> dihitung bobot persentasenya di 10 rumpun jurusan. • 3) Sistem menampilkan <b>Grafik 10 Rumpun</b> & <b>Top 7 Rekomendasi Jurusan</b> lengkap dengan mata kuliah inti, kampus unggulan, dan prospek karier.
          </p>
        </div>
      </div>

      {/* State 1: Intro Hero */}
      {!started && !aptitudeResult && (
        <div className="bg-gradient-to-br from-white via-[#F0FDF4] to-[#D1FAE5] rounded-3xl p-7 sm:p-10 border border-emerald-200 shadow-xs max-w-3xl mx-auto text-center space-y-5">
          <div className="w-20 h-20 rounded-3xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-700/20">
            <Brain className="w-10 h-10" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            10 Rumpun Ilmu • {totalQ} Soal Psikometri + Profil Mapel • Top 7 Jurusan
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-emerald-950">
            Temukan Jurusan PTN & PTKIN yang Paling Akurat Untukmu
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Jawab sesuai kondisi jujurmu—bukan karena ikut teman. Hasil tes langsung tersimpan otomatis di akun cloud milikmu.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
          >
            <span>Mulai Tes Bakat & Minat Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* State 2: Step 1 (Profil Akademik & Fokus Jalur) + Step 2 (20 Soal Psikometri) */}
      {started && (
        <form onSubmit={handleFinish} className="space-y-4">
          {/* LANGKAH 1: PROFIL AKADEMIK & FOKUS JALUR */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-emerald-200 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <span className="w-7 h-7 rounded-xl bg-emerald-700 text-white text-xs font-black flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-black text-emerald-950">
                  Langkah 1 — Profil Akademik & Fokus Jalur Kampus
                </h3>
                <p className="text-[11px] text-slate-500">
                  Bantu sistem mempersempit & meningkatkan akurasi rekomendasi jurusanmu.
                </p>
              </div>
            </div>

            {/* Fokus Jalur Kampus */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>A. Fokus Jalur Kampus Tujuan:</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'ALL', label: 'Semua Kampus (PTN & PTKIN)' },
                  { id: 'PTN', label: 'Khusus PTN Umum (SNBP/SNBT/Mandiri)' },
                  { id: 'PTKIN', label: 'Khusus PTKIN (UIN / IAIN / STAIN)' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCampusTrack(opt.id)}
                    className={`p-3 rounded-xl border text-xs font-extrabold text-center transition-all cursor-pointer ${
                      campusTrack === opt.id
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Kekuatan Mata Pelajaran Sekolah (max 3) */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>
                  B. Pilih Maksimal 3 Mata Pelajaran Terkuatmu di Sekolah ({subjectStrengths.length}/3):
                </span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SCHOOL_SUBJECT_STRENGTHS.map((sub) => {
                  const picked = subjectStrengths.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => toggleSubject(sub.id)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        picked
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-500/30'
                          : 'bg-slate-50 hover:bg-emerald-50/40 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>{sub.label}</span>
                      {picked && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gaya Kerja / Lingkungan Karier */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-emerald-600" />
                <span>C. Lingkungan & Gaya Kerja Impianmu Setelah Lulus:</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {WORK_STYLE_OPTIONS.map((ws) => {
                  const picked = workStyle === ws.id;
                  return (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => setWorkStyle(ws.id)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        picked
                          ? 'bg-amber-50 border-amber-500 text-amber-950 ring-1 ring-amber-400/40'
                          : 'bg-slate-50 hover:bg-amber-50/40 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>{ws.label}</span>
                      {picked && <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* LANGKAH 2: STICKY PROGRESS BAR */}
          <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-emerald-100 sticky top-16 z-10 shadow-sm flex items-center justify-between gap-3">
            <span className="text-xs font-extrabold text-emerald-900">
              Langkah 2 — Terjawab: {answeredCount} / {totalQ}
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
              className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-100 shadow-2xs space-y-3.5"
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-emerald-700 text-white text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">{q.question}</p>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mt-1 inline-block">
                    Rumpun: {q.dimension}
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
                ? 'Seluruh pernyataan sudah terjawab! Klik tombol di samping untuk menghitung peta 10 rumpun ilmu & Top 7 rekomendasi jurusanmu.'
                : `Masih ada ${totalQ - answeredCount} pernyataan belum dipilih agar analisis 10 rumpun lebih akurat.`}
            </p>
            <button
              type="submit"
              disabled={answeredCount === 0}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-extrabold shadow-md cursor-pointer shrink-0"
            >
              Hitung Skor & Lihat Top 7 Jurusan →
            </button>
          </div>
        </form>
      )}

      {/* State 3: 10-Dimension Breakdown + Top 7 Recommended Majors */}
      {!started && aptitudeResult && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 rounded-3xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Hasil Kalkulasi Akurat 10 Rumpun ({aptitudeResult.completedAt})
              </span>
              <h3 className="text-lg sm:text-xl font-black">
                Profil Minat Akademik & Top {(aptitudeResult.recommendations || []).length} Rekomendasi Jurusan Anda
              </h3>
              <p className="text-xs text-emerald-100/90 mt-0.5">
                Klik tombol <b>Jadikan Target Jurusan</b> untuk menyimpannya langsung ke Profil & Sertifikat Anda.
              </p>
            </div>
          </div>

          {/* 10-Dimension Breakdown Bars */}
          {Array.isArray(aptitudeResult.dimensionBreakdown) &&
            aptitudeResult.dimensionBreakdown.length > 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-700" />
                  <h4 className="text-sm font-black text-slate-900">
                    Peta Persentase Kecocokan 10 Rumpun Ilmu (Seluruh Jurusan PTN & PTKIN)
                  </h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aptitudeResult.dimensionBreakdown.map((d) => (
                    <div
                      key={d.dimension}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-slate-800">{d.dimension}</span>
                        <span className="font-black text-emerald-700 shrink-0">{d.percent}%</span>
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
                className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4"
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
                      {rec.dimension}
                    </span>
                    {Array.isArray(rec.tracks) && rec.tracks.map((tr) => (
                      <span
                        key={tr}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-extrabold"
                      >
                        {tr}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{rec.major}</span>
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">{rec.reason}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                    {rec.subjects && (
                      <div className="flex items-start gap-1.5 sm:col-span-2">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          <b>Mata Kuliah Inti:</b> {rec.subjects}
                        </span>
                      </div>
                    )}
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
