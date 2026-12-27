import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import { BookMarked, CheckCircle2, Sparkles, ExternalLink, Lightbulb } from 'lucide-react';

export const StudyMaterialsPage = () => {
  const { studyMaterials } = useApp();
  const [activeTrack, setActiveTrack] = useState('UMPTKIN'); // 'UMPTKIN' (4 subtes) | 'SNBT' (7 subtes)

  const trackMaterials = useMemo(
    () =>
      studyMaterials
        .filter((m) => m.track === activeTrack)
        .sort((a, b) => (a.order || 0) - (b.order || 0)),
    [studyMaterials, activeTrack]
  );

  const [selectedId, setSelectedId] = useState(null);
  const activeMaterial =
    trackMaterials.find((m) => m.id === selectedId) || trackMaterials[0] || null;

  const umptkinCount = studyMaterials.filter((m) => m.track === 'UMPTKIN').length;
  const snbtCount = studyMaterials.filter((m) => m.track === 'SNBT').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
          Menu 8 • Modul Ringkasan Konsep & Rumus Cepat
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Rangkuman Materi UMPTKIN & SNBT - UTBK
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pilih jalur seleksi di bawah untuk mempelajari rangkuman materi inti setiap subtes.
        </p>

        {/* Track Switcher: A. UMPTKIN (4 menu subtes) & B. SNBT - UTBK (7 menu subtes) */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              setActiveTrack('UMPTKIN');
              setSelectedId(null);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition-all cursor-pointer ${
              activeTrack === 'UMPTKIN'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/60 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            A. UMPTKIN ({umptkinCount} Menu Subtes)
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTrack('SNBT');
              setSelectedId(null);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition-all cursor-pointer ${
              activeTrack === 'SNBT'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-emerald-50/60 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            B. SNBT - UTBK ({snbtCount} Menu Subtes)
          </button>
        </div>
      </div>

      {/* Subtest Menu + Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Subtest Menu List */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-emerald-100 shadow-2xs space-y-1.5 h-fit">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 pb-1">
            Daftar Subtes {activeTrack === 'UMPTKIN' ? 'UMPTKIN' : 'SNBT - UTBK'}
          </p>
          {trackMaterials.map((mat, idx) => {
            const isSelected = activeMaterial?.id === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelectedId(mat.id)}
                className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-emerald-50 text-slate-700'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="leading-snug">{mat.subtestName}</span>
              </button>
            );
          })}
        </div>

        {/* Right Active Subtest Summary */}
        <div className="lg:col-span-8">
          {activeMaterial ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-5">
              <div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-extrabold">
                  {activeMaterial.track === 'UMPTKIN' ? 'Subtes Resmi UMPTKIN' : 'Subtes Resmi SNBT - UTBK'}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">
                  {activeMaterial.subtestName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {activeMaterial.summary}
                </p>
              </div>

              {/* Key Points */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Poin Kunci & Rumus Penting</span>
                </h4>
                <div className="space-y-2">
                  {(activeMaterial.keyPoints || []).map((pt, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-2.5 text-xs text-slate-800 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <RichQuestionText text={pt} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Example */}
              {activeMaterial.exampleQuestion && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-slate-800 space-y-1">
                  <p className="font-extrabold text-amber-900 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>Contoh Penerapan Cepat:</span>
                  </p>
                  <div className="leading-relaxed">
                    <RichQuestionText text={activeMaterial.exampleQuestion} />
                  </div>
                </div>
              )}

              {activeMaterial.pdfUrl && (
                <a
                  href={activeMaterial.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Buka Modul / Lampiran Lengkap</span>
                </a>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 text-center text-xs text-slate-400">
              Belum ada rangkuman materi pada kategori ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
