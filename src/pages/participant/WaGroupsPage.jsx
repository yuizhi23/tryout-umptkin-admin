import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { MessageCircle, Users, ExternalLink, Sparkles, ZoomIn } from 'lucide-react';
import posterSpan from '../../assets/grup-span-umptkin.jpg';
import posterSnbt from '../../assets/grup-snbp-snbt.jpg';
import posterKip from '../../assets/grup-kip-kuliah.jpg';
import posterPtn from '../../assets/grup-pejuang-ptn.jpg';

const POSTER_MAP = {
  'span-umptkin': posterSpan,
  'snbp-snbt': posterSnbt,
  'kip-kuliah': posterKip,
  'pejuang-ptn': posterPtn
};

export const WaGroupsPage = () => {
  const { waGroups, buildWhatsAppUrl, siteSettings } = useApp();
  const activeGroups = waGroups.filter((g) => g.isActive !== false);
  const [zoomPoster, setZoomPoster] = useState(null);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
          Menu 14 • Komunitas Belajar Resmi (100% Gratis)
        </span>
        <h2 className="text-lg sm:text-2xl font-black text-slate-900">
          Grup WhatsApp Pejuang Kampus Impian 2027
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
          Bergabung bersama ribuan calon mahasiswa PTN & PTKIN se-Indonesia untuk mendapatkan latihan soal harian, info resmi pendaftaran, serta jadwal tryout & bimbel terbaru. Ketuk poster untuk memperbesar.
        </p>
      </div>

      {/* Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeGroups.map((grp) => {
          const isDirect = grp.joinMode === 'direct_link' && grp.directGroupUrl;
          const targetHref = isDirect ? grp.directGroupUrl : buildWhatsAppUrl(grp.waMessage);
          const poster = grp.posterUrl || POSTER_MAP[grp.posterKey] || posterSpan;

          return (
            <div
              key={grp.id}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                onClick={() => setZoomPoster({ src: poster, title: grp.name })}
                className="relative group w-full sm:w-40 shrink-0 rounded-2xl overflow-hidden border border-emerald-100 bg-emerald-50/40 cursor-zoom-in"
              >
                <img
                  src={poster}
                  alt={grp.name}
                  className="w-full h-auto max-h-80 object-contain mx-auto block"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/70 text-white text-[10px] font-bold">
                  <ZoomIn className="w-3 h-3" />
                  <span>Zoom</span>
                </span>
              </button>

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                      {grp.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      {grp.membersLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 leading-snug">{grp.name}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {grp.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <a
                    href={targetHref}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {isDirect ? 'Gabung Langsung ke Grup WA' : 'Minta Link Grup via WA Admin'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contact Admin Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 rounded-3xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-amber-300 shrink-0" />
          <div>
            <p className="text-sm font-black">Butuh Bantuan Masuk Grup atau Info Bimbel?</p>
            <p className="text-xs text-emerald-100/85">
              Hubungi langsung WhatsApp Resmi {siteSettings.founderName} ({siteSettings.adminWhatsAppDisplay})
            </p>
          </div>
        </div>
        <a
          href={buildWhatsAppUrl('Halo Kak Lenny, saya ingin bertanya info Grup Belajar & Tryout 2027.')}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-extrabold shrink-0"
        >
          Chat WA Admin →
        </a>
      </div>

      {/* Lightbox Poster Grup WA */}
      <Modal
        isOpen={Boolean(zoomPoster)}
        onClose={() => setZoomPoster(null)}
        title={zoomPoster?.title || 'Poster Grup WhatsApp'}
        maxWidth="max-w-3xl"
      >
        {zoomPoster && (
          <div className="text-center">
            <img
              src={zoomPoster.src}
              alt={zoomPoster.title}
              className="max-h-[78vh] w-auto mx-auto object-contain rounded-2xl"
            />
          </div>
        )}
      </Modal>
    </div>
  );
};
