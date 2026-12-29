import React from 'react';
import { Logo } from './Logo';
import { CheckCircle2, Sparkles } from 'lucide-react';

/**
 * Menampilkan Poster Syarat Pendaftaran langsung secara utuh (tanpa terpotong).
 * Jika Admin mengunggah gambar poster khusus (posterUrl), gambar asli tersebut ditampilkan penuh.
 * Jika belum ada upload khusus, otomatis menampilkan Poster Resmi Visual INFO UMPTKIN 2027 yang siap di-screenshot/dibaca!
 */
export const RequirementPosterCard = ({
  posterUrl = '',
  title = 'TRYOUT 1 UMPTKIN 2027',
  subtitle = 'JALUR PENDAFTARAN GRATIS (BERSYARAT)',
  dateText = '',
  requirementsText = '',
  brandName = 'INFO UMPTKIN 2027',
  instagram = '@info.umptkin',
  whatsappDisplay = '0882-4785-4631'
}) => {
  if (posterUrl) {
    return (
      <div className="rounded-2xl overflow-hidden border-2 border-emerald-300 bg-slate-900/5 shadow-sm">
        <img
          src={posterUrl}
          alt={`Poster Syarat ${title}`}
          className="w-full max-h-[65vh] object-contain mx-auto block"
        />
      </div>
    );
  }

  const lines = (requirementsText || '')
    .split('\n')
    .map((s) => s.replace(/^\d+\.\s*/, '').trim())
    .filter(Boolean);

  return (
    <div className="rounded-3xl overflow-hidden border-2 border-emerald-600 bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white p-5 sm:p-6 shadow-lg relative">
      {/* Decorative Islamic Arch Top Accent */}
      <div className="border border-amber-400/50 rounded-2xl p-4 sm:p-5 space-y-4 bg-emerald-950/35">
        <div className="flex items-center justify-between gap-3 border-b border-emerald-700/70 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-1 rounded-xl bg-white">
              <Logo size="sm" rounded="rounded-lg" />
            </div>
            <div>
              <p className="text-xs font-black tracking-wide text-amber-300">{brandName}</p>
              <p className="text-[10px] text-emerald-200">Poster Syarat Pendaftaran Resmi</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-black uppercase">
            100% Gratis
          </span>
        </div>

        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-200">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {subtitle}
          </span>
          <h4 className="text-lg sm:text-xl font-black text-white leading-snug">
            {title.toUpperCase()}
          </h4>
          {dateText && (
            <p className="text-xs font-bold text-amber-300">Pelaksanaan: {dateText}</p>
          )}
        </div>

        <div className="bg-white/95 text-slate-800 rounded-2xl p-4 space-y-2.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
            Langkah & Syarat Pendaftaran Gratis:
          </p>
          {lines.map((line, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs font-semibold leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{line}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-emerald-200 pt-1">
          <span className="font-bold">IG Resmi: {instagram}</span>
          <span className="font-bold text-amber-300">Konfirmasi WA: {whatsappDisplay}</span>
        </div>
      </div>
    </div>
  );
};
