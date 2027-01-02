import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { OfficialCertificateArtwork } from '../../components/participant/OfficialCertificateArtwork';
import { Modal } from '../../components/common/Modal';
import logoImg from '../../assets/logo.png';
import {
  Award,
  Lock,
  Download,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Smartphone,
  Image as ImageIcon
} from 'lucide-react';

export const CertificatePage = () => {
  const {
    packages,
    examHistory,
    rankings,
    currentUser,
    siteSettings,
    pageParams,
    showToast
  } = useApp();

  const svgRef = useRef(null);
  const [logoDataUri, setLogoDataUri] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  // Revisi A.11: Modal Pratinjau Gambar PNG HD + Simpan langsung ke Galeri Foto HP (iPhone & Android)
  const [savedPreviewModal, setSavedPreviewModal] = useState(null); // { dataUrl, fileName, blob }

  useEffect(() => {
    let active = true;
    fetch(logoImg)
      .then((res) => res.blob())
      .then((blob) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (active && typeof reader.result === 'string') {
            setLogoDataUri(reader.result);
          }
        };
        reader.readAsDataURL(blob);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Strict studentId matching (Revisi A.16)
  const myHistory = useMemo(
    () => (currentUser ? examHistory.filter((h) => h.studentId === currentUser.id) : []),
    [examHistory, currentUser]
  );

  const [selectedPkgId, setSelectedPkgId] = useState(() => {
    if (pageParams?.resultId) {
      const found = myHistory.find((h) => h.id === pageParams.resultId);
      if (found) return found.packageId;
    }
    return myHistory[0]?.packageId || 'TO-1';
  });

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const resultForPkg = myHistory.find((h) => h.packageId === selectedPkgId) || null;

  const rankInfo = useMemo(() => {
    if (!resultForPkg) return { rank: '-', total: 0 };
    const list = rankings
      .filter((r) => r.packageId === selectedPkgId)
      .sort((a, b) => b.score - a.score);
    const idx = list.findIndex((r) => r.studentId === resultForPkg.studentId);
    return {
      rank: idx >= 0 ? idx + 1 : 1,
      total: Math.max(list.length, 1)
    };
  }, [rankings, selectedPkgId, resultForPkg]);

  // Helper: Render live SVG into 2400x1697 PNG Blob + DataURL
  const renderCertificateToPng = () =>
    new Promise((resolve, reject) => {
      if (!resultForPkg || !svgRef.current) {
        reject(new Error('Sertifikat belum siap'));
        return;
      }
      const serializer = new XMLSerializer();
      const clone = svgRef.current.cloneNode(true);
      clone.setAttribute('width', '2400');
      clone.setAttribute('height', '1697');
      const svgString = serializer.serializeToString(clone);
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 2400;
        canvas.height = 1697;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);

        const dataUrl = canvas.toDataURL('image/png', 1.0);
        const safeStudent = (resultForPkg.studentName || 'Peserta').replace(/[^a-zA-Z0-9]+/g, '_');
        const fileName = `SERTIFIKAT_${resultForPkg.packageId}_${safeStudent}.png`;

        canvas.toBlob(
          (blob) => {
            if (blob) resolve({ blob, dataUrl, fileName });
            else reject(new Error('Gagal membuat file gambar'));
          },
          'image/png',
          1.0
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Gagal merender sertifikat'));
      };
      img.src = url;
    });

  // 1) Simpan Langsung ke Galeri Foto HP (iOS / Android Share Sheet -> "Simpan Gambar / Save Image") + Buka Modal Gambar
  const handleSaveToPhoneGallery = async () => {
    setIsExporting(true);
    try {
      const { blob, dataUrl, fileName } = await renderCertificateToPng();
      const pngFile = new File([blob], fileName, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [pngFile] })) {
        try {
          await navigator.share({
            files: [pngFile],
            title: `Sertifikat ${(resultForPkg.packageName || '').toUpperCase()}`,
            text: `Sertifikat Resmi ${(resultForPkg.packageName || '').toUpperCase()} - ${resultForPkg.studentName}`
          });
          setIsExporting(false);
          showToast('Pilih "Simpan Gambar / Save Image" agar masuk ke Galeri Foto HP!', 'success');
          return;
        } catch {
          // User closed share sheet or WebView blocked share -> fall through to modal preview!
        }
      }

      // Open high-res image modal where iPhone/Android users can long-press -> Simpan ke Foto / Galeri!
      setSavedPreviewModal({ blob, dataUrl, fileName });
      setIsExporting(false);
    } catch {
      setIsExporting(false);
      showToast('Gagal menyiapkan gambar sertifikat.', 'error');
    }
  };

  // 2) Unduh File PNG HD (Blob URL download + tampilkan panduan lokasi penyimpanan & gambar siap simpan ke Galeri)
  const handleDownloadCertificatePNG = async () => {
    setIsExporting(true);
    try {
      const { blob, dataUrl, fileName } = await renderCertificateToPng();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);

      setSavedPreviewModal({ blob, dataUrl, fileName });
      setIsExporting(false);
      showToast('File PNG Sertifikat berhasil diunduh! Lihat panduan simpan ke Galeri HP.', 'success');
    } catch {
      setIsExporting(false);
      showToast('Terjadi kesalahan saat mengunduh sertifikat.', 'error');
    }
  };

  // 3) Cetak / Simpan sebagai File PDF A4 Landscape
  const handlePrintPDF = () => {
    if (!resultForPkg || !svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgMarkup = serializer.serializeToString(svgRef.current);
    const win = window.open('', '_blank', 'width=1200,height=860');
    if (!win) {
      showToast('Izinkan pop-up browser untuk menyimpan PDF sertifikat.', 'info');
      return;
    }
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>SERTIFIKAT ${(resultForPkg.packageName || '').toUpperCase()} - ${resultForPkg.studentName}</title>
  <style>
    @page { size: A4 landscape; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 100%; height: 100%; background: #fff; display: flex; align-items: center; justify-content: center; }
    svg { width: 100vw; height: 100vh; max-width: 100%; max-height: 100%; display: block; }
  </style>
</head>
<body>
  ${svgMarkup}
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 250); };
  </script>
</body>
</html>`);
    win.document.close();
  };

  return (
    <div className="space-y-5">
      {/* Header & Package Selector */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          Menu 12 • Sertifikat Akademik Resmi Terverifikasi (Skor 0–1.000)
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Sertifikat Hasil Tryout 1–5 & Simulasi 1–2
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Dilengkapi fitur <b>Simpan Langsung ke Galeri Foto HP</b> (iPhone & Android) maupun unduhan file PNG Ultra-HD dan PDF A4.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {packages.map((pkg) => {
            const done = myHistory.some((h) => h.packageId === pkg.id);
            const active = pkg.id === selectedPkgId;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Lock className="w-3.5 h-3.5 opacity-60" />
                )}
                <span>{pkg.name.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Certificate Gate */}
      {!resultForPkg || selectedPkg?.certificateEnabled === false ? (
        <div className="bg-white rounded-3xl p-10 border border-emerald-100 text-center max-w-xl mx-auto shadow-2xs">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900">
            SERTIFIKAT {(selectedPkg?.name || '').toUpperCase()} BELUM TERSEDIA
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Demi mencegah penyalahgunaan sertifikat, unduhan hanya terbuka secara otomatis setelah Anda menyelesaikan pengerjaan <b>{(selectedPkg?.name || '').toUpperCase()}</b> hingga tuntas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Action Bar with Direct Save-to-Phone-Gallery Support (Revisi A.11) */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-emerald-950">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold">
                  No. Seri Resmi:{' '}
                  <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-200">
                    {resultForPkg.certificateSerial}
                  </code>
                </p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Pengguna <b>iPhone / Android</b>: Klik tombol hijau <b>Simpan ke Galeri HP</b> agar gambar langsung masuk ke aplikasi <b>Foto / Galeri</b>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                disabled={isExporting}
                onClick={handleSaveToPhoneGallery}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span>{isExporting ? 'Menyiapkan...' : 'Simpan ke Galeri HP'}</span>
              </button>

              <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadCertificatePNG}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-emerald-950 text-xs font-black shadow-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Unduh PNG HD</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintPDF}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Cetak PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Exact WYSIWYG High-Resolution Certificate Artwork */}
          <div className="bg-white p-2 sm:p-4 rounded-3xl border border-emerald-200 shadow-xl max-w-5xl mx-auto">
            <OfficialCertificateArtwork
              svgRef={svgRef}
              result={resultForPkg}
              brandName={siteSettings.brandName || 'INFO UMPTKIN 2027'}
              founderName={siteSettings.founderName || 'Lenny Agustin, S. Pd.'}
              founderRole={siteSettings.founderRole || 'Founder INFO UMPTKIN'}
              signatureDataUri={siteSettings.signatureDataUri || ''}
              certConfig={siteSettings.certificateConfig || {}}
              rankInfo={rankInfo}
              rankingPublished={Boolean(selectedPkg?.rankingPublished)}
              logoDataUri={logoDataUri}
              className="w-full h-auto rounded-2xl shadow-xs block"
            />
          </div>
        </div>
      )}

      {/* Modal Simpan Gambar ke Galeri Foto HP & Panduan Lokasi File (Revisi A.11) */}
      <Modal
        isOpen={Boolean(savedPreviewModal)}
        onClose={() => setSavedPreviewModal(null)}
        title="Simpan Sertifikat Langsung ke Galeri Foto HP"
        maxWidth="max-w-2xl"
      >
        {savedPreviewModal && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1.5">
              <p className="font-black flex items-center gap-1.5 text-emerald-900">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                <span>Cara Agar Masuk Langsung ke Galeri / Aplikasi Foto HP (iPhone & Android):</span>
              </p>
              <ol className="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>
                  <b>Tekan & Tahan (Long-Press) gambar sertifikat di bawah ini selama 2 detik</b>, lalu pilih{' '}
                  <b>&ldquo;Simpan ke Foto / Save to Photos / Download Gambar&rdquo;</b> — gambar otomatis langsung masuk ke <b>Galeri Foto HP</b>!
                </li>
                <li>
                  Atau jika Anda menekan tombol Unduh File: pada <b>iPhone</b> file tersimpan di aplikasi bawaan{' '}
                  <b>&ldquo;File&rdquo; (ikon map biru) → folder &ldquo;Unduhan / Downloads&rdquo;</b>, dan pada <b>Android / Laptop</b> tersimpan di folder <b>Downloads</b>.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-md bg-slate-100 p-2">
              <img
                src={savedPreviewModal.dataUrl}
                alt="Tekan dan Tahan untuk Simpan ke Galeri Foto"
                className="w-full h-auto rounded-xl block"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              {typeof navigator !== 'undefined' && navigator.share && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const f = new File([savedPreviewModal.blob], savedPreviewModal.fileName, {
                        type: 'image/png'
                      });
                      await navigator.share({ files: [f], title: savedPreviewModal.fileName });
                    } catch {
                      // ignore
                    }
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Bagikan / Save Image ke Galeri</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSavedPreviewModal(null)}
                className="py-2.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
