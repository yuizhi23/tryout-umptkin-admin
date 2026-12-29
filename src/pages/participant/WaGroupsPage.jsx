import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageCircle, Users, ExternalLink, Sparkles } from 'lucide-react';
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

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
          Menu 14 • Komunitas Belajar Resmi (100% Gratis)
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Grup WhatsApp Pejuang PTKIN 2027
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
          Bergabung bersama ribuan calon mahasiswa PTKIN se-Indonesia untuk mendapatkan latihan soal harian, info resmi pendaftaran, serta jadwal tryout & bimbel terbaru.
        </p>
      </div>

      {/* Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeGroups.map((grp) => {
          const isDirect = grp.joinMode === 'direct_link' && grp.directGroupUrl;
          const targetHref = isDirect
            ? grp.directGroupUrl
            : buildWhatsAppUrl(grp.waMessage);
          const poster = POSTER_MAP[grp.posterKey] || posterSpan;

          return (
            <div
              key={grp.id}
              className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-4"
            >
              <img
                src={poster}
                alt={grp.name}
                className="w-full sm:w-40 h-auto max-h-80 object-contain bg-emerald-50/40 rounded-2xl border border-emerald-100 shrink-0"
              />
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
          href={buildWhatsAppUrl('Assalamu’alaikum Kak Lenny, saya ingin bertanya info Grup Belajar & Tryout UMPTKIN 2027.')}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-extrabold shrink-0"
        >
          Chat WA Admin →
        </a>
      </div>
    </div>
  );
};
