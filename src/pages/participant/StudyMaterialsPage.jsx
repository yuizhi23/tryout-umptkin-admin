import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import {
  BookMarked,
  FileText,
  Lock,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  BellRing,
  Sparkles
} from 'lucide-react';

const buildFallbackPages = (mat) => {
  if (Array.isArray(mat.pages) && mat.pages.length >= 6) {
    return mat.pages;
  }
  const kp = mat.keyPoints || [];
  return [
    {
      page: 1,
      title: `Pengantar & Peta Konsep ${mat.subtestName}`,
      body: mat.summary || 'Ringkasan konsep inti sesuai kisi-kisi seleksi nasional terbaru.',
      bullets: kp.slice(0, 2)
    },
    {
      page: 2,
      title: 'Konsep Dasar & Prinsip Utama',
      body: 'Pahami struktur konsep dasar berikut sebelum melangkah ke latihan soal HOTS.',
      bullets: kp.slice(1, 3)
    },
    {
      page: 3,
      title: 'Rumus Cepat & Pola Soal Sering Muncul',
      body: 'Pola penyelesaian efisien untuk menghemat waktu pengerjaan per butir soal.',
      bullets: kp.slice(2, 4)
    },
    {
      page: 4,
      title: 'Contoh Soal & Pembahasan Terstruktur',
      body: mat.exampleQuestion || ' Analisis langkah demi langkah dalam menentukan jawaban tepat.',
      bullets: ['Identifikasi kata kunci utama pada soal.', 'Eliminasi opsi pengecoh yang ekstrem.']
    },
    {
      page: 5,
      title: 'Strategi Manajemen Waktu Subtes',
      body: 'Alokasikan waktu secara proporsional dan tandai soal ragu-ragu untuk ditinjau di akhir.',
      bullets: ['Kerjakan soal mudah di 15 menit pertama.', 'Jaga akurasi pada soal penalaran bacaan.']
    },
    {
      page: 6,
      title: 'Bank Rumus Lanjutan & Materi Mendalam (Bagian 1)',
      body: 'Pembahasan komprehensif seluruh bab lanjutan beserta bedah kasus soal tersulit.',
      bullets: ['Pendalaman materi lanjutan lengkap.', 'Variasi soal jebakan & trik penyelesaiannya.']
    },
    {
      page: 7,
      title: 'Paket Latihan Mandiri & Pembahasan Lengkap (Bagian 2)',
      body: 'Kumpulan latihan soal prediksi beserta pembahasan langkah demi langkah.',
      bullets: ['30+ butir latihan terfokus per bab.', 'Kunci jawaban & skor evaluasi mandiri.']
    },
    {
      page: 8,
      title: 'Rangkuman Final & Checklist Siap Ujian',
      body: 'Intisari seluruh materi yang wajib dikuasai H-7 menjelang ujian resmi.',
      bullets: ['Checklist penguasaan seluruh indikator.', 'Tips tenang & fokus menghadapi ujian CBT.']
    }
  ];
};

export const StudyMaterialsPage = () => {
  const { studyMaterials, siteSettings, buildWhatsAppUrl } = useApp();
  const [activeTrack, setActiveTrack] = useState('UMPTKIN'); // 'UMPTKIN' (4 subtes) | 'SNBT' (7 subtes)
  const [selectedId, setSelectedId] = useState(null);
  const [paywallToastVisible, setPaywallToastVisible] = useState(false);

  const paywallTriggerRef = useRef(null);
  const viewerScrollRef = useRef(null);

  const freeLimit = Number(siteSettings.freePageLimit) || 5;

  const trackMaterials = useMemo(
    () =>
      studyMaterials
        .filter((m) => m.track === activeTrack)
        .sort((a, b) => (a.order || 0) - (b.order || 0)),
    [studyMaterials, activeTrack]
  );

  const activeMaterial =
    trackMaterials.find((m) => m.id === selectedId) || trackMaterials[0] || null;

  const pages = useMemo(
    () => (activeMaterial ? buildFallbackPages(activeMaterial) : []),
    [activeMaterial]
  );

  // Trigger paid notification automatically when user scrolls down past Page 5 into Page 6+ (Revisi A.4)
  useEffect(() => {
    setPaywallToastVisible(false);
    if (viewerScrollRef.current) {
      viewerScrollRef.current.scrollTop = 0;
    }
  }, [activeMaterial?.id, activeTrack]);

  useEffect(() => {
    const el = paywallTriggerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPaywallToastVisible(true);
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeMaterial?.id, pages.length]);

  const umptkinCount = studyMaterials.filter((m) => m.track === 'UMPTKIN').length;
  const snbtCount = studyMaterials.filter((m) => m.track === 'SNBT').length;

  const waUnlockUrl = buildWhatsAppUrl(
    siteSettings.ebookWaMessage ||
      `Halo Admin INFO UMPTKIN 2027, saya sudah membaca halaman 1-${freeLimit} gratis Rangkuman Materi (${
        activeMaterial?.subtestName || ''
      }) dan ingin membuka Full Modul PDF Lengkap semua halaman.`
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
          Menu 8 • E-Book PDF Rangkuman Materi (Halaman 1–{freeLimit} Gratis)
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Modul PDF Rangkuman Materi UMPTKIN & SNBT - UTBK
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Materi langsung tampil dalam format lembar dokumen PDF per halaman. <b>Halaman 1 sampai {freeLimit} dapat dibaca GRATIS</b>, dan untuk membaca Halaman {freeLimit + 1} hingga selesai silakan buka akses Full PDF via WhatsApp Admin.
        </p>

        {/* Track Switcher */}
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
            A. UMPTKIN ({umptkinCount} Subtes PDF)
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
            B. SNBT - UTBK ({snbtCount} Subtes PDF)
          </button>
        </div>
      </div>

      {/* Floating Notification Banner when scrolling past Page 5 */}
      {paywallToastVisible && (
        <div className="sticky top-18 z-20 bg-gradient-to-r from-amber-500 via-amber-500 to-orange-500 text-white rounded-2xl p-3.5 sm:px-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2.5 text-xs">
            <BellRing className="w-5 h-5 shrink-0 animate-bounce" />
            <div>
              <p className="font-black">
                Notifikasi Modul Berbayar — Batas Baca Gratis Halaman 1–{freeLimit} Terlampaui
              </p>
              <p className="text-white/95 text-[11px]">
                Untuk membuka Halaman {freeLimit + 1} s/d selesai + unduh file PDF penuh ({siteSettings.ebookFullPrice || 'Rp15.000'}), hubungi WhatsApp Admin.
              </p>
            </div>
          </div>
          <a
            href={waUnlockUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-extrabold shrink-0 shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Buka Full PDF via WA</span>
          </a>
        </div>
      )}

      {/* Subtest Menu + Multi-page PDF Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Subtest Menu List */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-emerald-100 shadow-2xs space-y-1.5 h-fit">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 pb-1">
            Pilih Dokumen PDF Subtes
          </p>
          {trackMaterials.map((mat, idx) => {
            const isSelected = activeMaterial?.id === mat.id;
            const totalP = buildFallbackPages(mat).length;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelectedId(mat.id)}
                className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-emerald-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="leading-snug truncate">{mat.subtestName}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-md font-extrabold shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {totalP} Hal PDF
                </span>
              </button>
            );
          })}
        </div>

        {/* Right PDF Document Viewer */}
        <div className="lg:col-span-8">
          {activeMaterial ? (
            <div className="bg-slate-800 rounded-3xl border border-slate-700 shadow-md overflow-hidden">
              {/* PDF Reader Top Toolbar */}
              <div className="bg-slate-900 px-4 sm:px-6 py-3.5 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                    PDF
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold truncate">
                      MODUL_{activeMaterial.subtestName.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}.pdf
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Halaman 1–{freeLimit} Gratis • Halaman {freeLimit + 1}–{pages.length} Premium (Via WA)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {activeMaterial.pdfUrl && (
                    <a
                      href={activeMaterial.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Lampiran PDF</span>
                    </a>
                  )}
                  <a
                    href={waUnlockUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Full PDF (WA)</span>
                  </a>
                </div>
              </div>

              {/* Scrollable A4 PDF Pages Stack */}
              <div
                ref={viewerScrollRef}
                className="p-4 sm:p-6 space-y-6 max-h-[78vh] overflow-y-auto bg-slate-700/70"
              >
                {pages.map((pg, idx) => {
                  const pageNum = pg.page || idx + 1;
                  const isFreePage = pageNum <= freeLimit;
                  const isFirstLockedPage = pageNum === freeLimit + 1;

                  return (
                    <div
                      key={pageNum}
                      ref={isFirstLockedPage ? paywallTriggerRef : undefined}
                      className="relative bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
                    >
                      {/* A4 Page Header */}
                      <div className="px-5 sm:px-8 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-emerald-600" />
                          <span>
                            {siteSettings.brandName || 'INFO UMPTKIN 2027'} — {activeMaterial.subtestName}
                          </span>
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-black ${
                            isFreePage
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {isFreePage
                            ? `HALAMAN ${pageNum} / ${pages.length} (GRATIS)`
                            : `HALAMAN ${pageNum} / ${pages.length} (BERBAYAR)`}
                        </span>
                      </div>

                      {/* A4 Page Content */}
                      <div
                        className={`p-6 sm:p-9 space-y-4 ${
                          !isFreePage ? 'blur-[5px] select-none pointer-events-none opacity-55' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Bagian {pageNum}</span>
                        </div>

                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {pg.title}
                        </h3>

                        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          <RichQuestionText text={pg.body} />
                        </div>

                        {Array.isArray(pg.bullets) && pg.bullets.length > 0 && (
                          <div className="space-y-2 pt-2">
                            {pg.bullets.map((b, bIdx) => (
                              <div
                                key={bIdx}
                                className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-2.5 text-xs text-slate-800"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                  <RichQuestionText text={b} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                          <span>Modul Resmi {siteSettings.brandName || 'INFO UMPTKIN 2027'}</span>
                          <span>Halaman {pageNum}</span>
                        </div>
                      </div>

                      {/* Paywall Overlay on Page 6+ */}
                      {!isFreePage && (
                        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] flex items-center justify-center p-5">
                          <div className="bg-white rounded-3xl p-6 max-w-md w-full text-center shadow-2xl border border-amber-200 space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                              <Lock className="w-6 h-6" />
                            </div>
                            <span className="inline-block px-3 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-black">
                              HALAMAN {pageNum} TERKUNCI (AKSES BERBAYAR)
                            </span>
                            <h4 className="text-base font-black text-slate-900">
                              Buka Full Modul PDF Rangkuman Materi Lengkap
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Halaman 1–{freeLimit} adalah pratinjau gratis. Untuk membaca Halaman{' '}
                              {freeLimit + 1} sampai selesai beserta file PDF lengkap yang bisa diunduh ({siteSettings.ebookFullPrice || 'Rp15.000'}), silakan klik tombol WhatsApp di bawah ini.
                            </p>
                            <a
                              href={waUnlockUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md transition-all"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Hubungi WhatsApp Admin untuk Buka Full PDF</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 text-center text-xs text-slate-400">
              Belum ada modul PDF rangkuman materi pada kategori ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
