import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { OfficialCertificateArtwork } from '../../components/participant/OfficialCertificateArtwork';
import logoImg from '../../assets/logo.png';
import { Award, Lock, Download, Printer, ShieldCheck, CheckCircle2 } from 'lucide-react';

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

  // Pre-embed official logo as base64 data URI so SVG -> Canvas PNG HD export is 100% self-contained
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

  const myHistory = useMemo(
    () =>
      examHistory.filter(
        (h) => !currentUser || h.studentId === currentUser.id || h.studentName === currentUser.name
      ),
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

  // Compute Official National Ranking for this package
  const rankInfo = useMemo(() => {
    if (!resultForPkg) return { rank: '-', total: 0 };
    const list = rankings
      .filter((r) => r.packageId === selectedPkgId)
      .sort((a, b) => b.score - a.score);
    const idx = list.findIndex(
      (r) => r.isCurrentUser || r.name === resultForPkg.studentName
    );
    return {
      rank: idx >= 0 ? idx + 1 : 1,
      total: Math.max(list.length, 1)
    };
  }, [rankings, selectedPkgId, resultForPkg]);

  // Export exact live SVG Certificate to Ultra-HD 2400 x 1697 PNG
  const handleDownloadCertificatePNG = () => {
    if (!resultForPkg || !svgRef.current) return;
    setIsExporting(true);

    try {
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

        const link = document.createElement('a');
        link.download = `Sertifikat_Resmi_${resultForPkg.packageId}_${resultForPkg.studentName.replace(/\s+/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setIsExporting(false);
        showToast('Sertifikat resmi Ultra-HD (2400×1697 px) berhasil diunduh!', 'success');
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        setIsExporting(false);
        showToast('Gagal mengekspor gambar sertifikat.', 'error');
      };
      img.src = url;
    } catch {
      setIsExporting(false);
      showToast('Terjadi kesalahan saat mengunduh sertifikat.', 'error');
    }
  };

  // Vector Print / Save as PDF (A4 Landscape)
  const handlePrintPDF = () => {
    if (!resultForPkg || !svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgMarkup = serializer.serializeToString(svgRef.current);
    const win = window.open('', '_blank', 'width=1200,height=860');
    if (!win) {
      showToast('Izinkan pop-up browser untuk mencetak PDF sertifikat.', 'info');
      return;
    }
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>Sertifikat ${resultForPkg.packageName} - ${resultForPkg.studentName}</title>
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
          Menu 12 • Sertifikat Akademik Resmi Terverifikasi
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Sertifikat Hasil Tryout 1–5 & Simulasi 1–2
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Sertifikat resmi berbingkai guilloche islami, lengkap dengan Nama, Target Kampus & Jurusan, Rincian Nilai 4 Subtes, Ranking Nasional, Segel Emas, & QR Verifikasi Anti-Penyalahgunaan.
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
                <span>{pkg.name.replace(' UMPTKIN 2027', '')}</span>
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
            Sertifikat {selectedPkg?.name} Belum Tersedia
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Demi mencegah penyalahgunaan sertifikat, unduhan hanya terbuka secara otomatis setelah Anda menyelesaikan pengerjaan <b>{selectedPkg?.name}</b> hingga tuntas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Anti-Abuse Security & Export Action Bar */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-emerald-950">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                <b>Proteksi Keaslian Kriptografis:</b> QR Verifikasi, watermark mikro, & nomor seri{' '}
                <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-emerald-200">
                  {resultForPkg.certificateSerial}
                </code>{' '}
                dikunci otomatis sesuai hasil CBT.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrintPDF}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-emerald-700" />
                <span>Cetak / Simpan PDF</span>
              </button>

              <button
                type="button"
                disabled={isExporting}
                onClick={handleDownloadCertificatePNG}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isExporting ? 'Menyiapkan HD...' : 'Unduh PNG Ultra-HD'}</span>
              </button>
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
              rankInfo={rankInfo}
              rankingPublished={Boolean(selectedPkg?.rankingPublished)}
              logoDataUri={logoDataUri}
              className="w-full h-auto rounded-2xl shadow-xs block"
            />
          </div>
        </div>
      )}
    </div>
  );
};
