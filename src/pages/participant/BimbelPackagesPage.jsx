import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { RequirementPosterCard } from '../../components/common/RequirementPosterCard';
import {
  GraduationCap,
  CalendarDays,
  Clock,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  UserCheck,
  Image as ImageIcon
} from 'lucide-react';

export const BimbelPackagesPage = () => {
  const { bimbelPackages, buildWhatsAppUrl, siteSettings } = useApp();
  const [selectedFreeBimbel, setSelectedFreeBimbel] = useState(null);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Menu 3 • Paket Bimbingan Belajar UMPTKIN 2027
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Jadwal & Paket Bimbel UMPTKIN 2027
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Ikuti kelas Live Zoom bersama mentor berpengalaman. Pada Bimbel Gratis (bersyarat), <b>Poster Syarat langsung ditampilkan</b> agar peserta mudah membaca ketentuan sebelum daftar ke WhatsApp.
          </p>
        </div>
      </div>

      {/* Bimbel Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {bimbelPackages.map((item, idx) => {
          const letter = item.code || String.fromCharCode(65 + idx);
          const isFree = item.type === 'gratis' || Number(item.price) === 0;
          const isComingSoon = item.status === 'Coming Soon';

          return (
            <div
              key={item.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between transition-all ${
                isComingSoon
                  ? 'bg-slate-50 border-slate-200 opacity-90'
                  : isFree
                  ? 'bg-white border-emerald-200 shadow-sm hover:shadow-md'
                  : 'bg-gradient-to-b from-emerald-900 to-emerald-950 text-white border-emerald-800 shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center ${
                      isFree && !isComingSoon
                        ? 'bg-emerald-700 text-white'
                        : !isFree
                        ? 'bg-amber-400 text-emerald-950'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {letter}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      isComingSoon
                        ? 'bg-slate-200 text-slate-600'
                        : isFree
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                    }`}
                  >
                    {isComingSoon ? 'Segera Hadir' : item.badge}
                  </span>
                </div>

                <h3
                  className={`text-lg font-black leading-snug ${
                    !isFree && !isComingSoon ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {item.title}
                </h3>

                <div className="mt-2.5 flex items-baseline gap-1.5">
                  <span
                    className={`text-2xl font-black ${
                      !isFree && !isComingSoon ? 'text-amber-300' : 'text-emerald-700'
                    }`}
                  >
                    {isFree ? 'GRATIS' : `Rp${Number(item.price || 10000).toLocaleString('id-ID')}`}
                  </span>
                  <span
                    className={`text-[11px] font-semibold ${
                      !isFree && !isComingSoon ? 'text-emerald-200' : 'text-slate-500'
                    }`}
                  >
                    {item.hasRequirement ? '(Bersyarat — Poster di Bawah)' : '(Tanpa Syarat)'}
                  </span>
                </div>

                <div
                  className={`mt-4 space-y-2 text-xs ${
                    !isFree && !isComingSoon ? 'text-emerald-100' : 'text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 shrink-0 text-emerald-500" />
                    <span className="font-bold">{item.dateLabel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-emerald-500" />
                    <span>{item.timeLabel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 shrink-0 text-emerald-500" />
                    <span>{item.mentor}</span>
                  </div>
                  {item.topic && (
                    <div className="flex items-start gap-2 pt-1">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span className="leading-relaxed">{item.topic}</span>
                    </div>
                  )}
                </div>

                {/* Poster Syarat Langsung Muncul pada Bimbel Bersyarat (Revisi A.1) */}
                {item.hasRequirement && !isComingSoon && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-emerald-800 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Poster Syarat Bimbel Gratis:</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedFreeBimbel(item)}
                        className="text-[11px] font-extrabold text-emerald-700 hover:underline cursor-pointer"
                      >
                        Perbesar Poster →
                      </button>
                    </div>
                    <RequirementPosterCard
                      posterUrl={item.requirementPosterUrl}
                      title={item.title}
                      subtitle="SYARAT MENGIKUTI BIMBEL GRATIS"
                      dateText={item.dateLabel}
                      requirementsText={item.requirements}
                      brandName={siteSettings.brandName}
                      instagram={siteSettings.instagram}
                      whatsappDisplay={siteSettings.adminWhatsAppDisplay}
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-500/20">
                {isComingSoon ? (
                  <div className="py-2.5 px-4 rounded-xl bg-slate-200 text-slate-600 text-xs font-bold text-center">
                    Jadwal Segera Dibuka Admin
                  </div>
                ) : item.hasRequirement ? (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href={buildWhatsAppUrl(item.waMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Kirim Bukti Syarat & Daftar via WA</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedFreeBimbel(item)}
                      className="py-3 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold cursor-pointer"
                    >
                      Zoom Poster
                    </button>
                  </div>
                ) : (
                  <a
                    href={buildWhatsAppUrl(item.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-extrabold shadow-xs transition-all ${
                      !isFree
                        ? 'bg-amber-400 hover:bg-amber-300 text-emerald-950'
                        : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Daftar Sekarang via WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Jadwal Bertahap */}
      <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-emerald-900">
        <GraduationCap className="w-5 h-5 text-emerald-700 shrink-0" />
        <p>
          <b>Catatan Jadwal Bertahap:</b> Jadwal kelas Bimbel berikutnya hingga menjelang ujian Juni 2027 akan terus diperbarui secara bertahap oleh Admin pada halaman ini.
        </p>
      </div>

      {/* Modal Zoom Poster Syarat Bimbel Gratis */}
      <Modal
        isOpen={Boolean(selectedFreeBimbel)}
        onClose={() => setSelectedFreeBimbel(null)}
        title={`Poster Syarat — ${selectedFreeBimbel?.title || ''}`}
        maxWidth="max-w-xl"
      >
        {selectedFreeBimbel && (
          <div className="space-y-4">
            <RequirementPosterCard
              posterUrl={selectedFreeBimbel.requirementPosterUrl}
              title={selectedFreeBimbel.title}
              subtitle="SYARAT MENGIKUTI BIMBEL GRATIS"
              dateText={selectedFreeBimbel.dateLabel}
              requirementsText={selectedFreeBimbel.requirements}
              brandName={siteSettings.brandName}
              instagram={siteSettings.instagram}
              whatsappDisplay={siteSettings.adminWhatsAppDisplay}
            />
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildWhatsAppUrl(selectedFreeBimbel.waMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSelectedFreeBimbel(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Bukti & Daftar ke WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedFreeBimbel(null)}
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
