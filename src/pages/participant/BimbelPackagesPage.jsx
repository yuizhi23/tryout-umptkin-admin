import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  GraduationCap,
  CalendarDays,
  Clock,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  UserCheck,
  ShieldAlert
} from 'lucide-react';

export const BimbelPackagesPage = () => {
  const { bimbelPackages, buildWhatsAppUrl } = useApp();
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
            Ikuti kelas Live Zoom bersama mentor berpengalaman. Tersedia Bimbel Gratis sesuai tanggal pelaksanaan (bersyarat) maupun Bimbel Berbayar Rp10.000. Jadwal sesi berikutnya muncul secara bertahap.
          </p>
        </div>
      </div>

      {/* Bimbel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    {item.hasRequirement ? '(Ada Syarat)' : '(Tanpa Syarat)'}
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
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-500/20">
                {isComingSoon ? (
                  <div className="py-2.5 px-4 rounded-xl bg-slate-200 text-slate-600 text-xs font-bold text-center">
                    Jadwal Segera Dibuka Admin
                  </div>
                ) : item.hasRequirement ? (
                  <button
                    type="button"
                    onClick={() => setSelectedFreeBimbel(item)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Lihat Syarat & Daftar via WA</span>
                  </button>
                ) : (
                  <a
                    href={buildWhatsAppUrl(item.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-extrabold shadow-xs transition-all ${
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

      {/* Modal Syarat Bimbel Gratis */}
      <Modal
        isOpen={Boolean(selectedFreeBimbel)}
        onClose={() => setSelectedFreeBimbel(null)}
        title={`Syarat Pendaftaran — ${selectedFreeBimbel?.title || ''}`}
      >
        {selectedFreeBimbel && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs space-y-2">
              <p className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-emerald-700" />
                <span>Syarat Mengikuti Bimbel Gratis ({selectedFreeBimbel.dateLabel}):</span>
              </p>
              <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                {selectedFreeBimbel.requirements}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildWhatsAppUrl(selectedFreeBimbel.waMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSelectedFreeBimbel(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold"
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
