import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Lock, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';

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

  // High-resolution Anti-Abuse PNG Certificate Generator via HTML5 Canvas
  const handleDownloadCertificatePNG = () => {
    if (!resultForPkg) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1130;
    const ctx = canvas.getContext('2d');

    // 1. Background Ivory-Mint Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1130);
    bgGrad.addColorStop(0, '#F0FDF4');
    bgGrad.addColorStop(0.5, '#FFFFFF');
    bgGrad.addColorStop(1, '#ECFDF5');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1600, 1130);

    // 2. Anti-Abuse Diagonal Security Watermark Pattern (Minimalisir Penyalahgunaan)
    ctx.save();
    ctx.translate(800, 565);
    ctx.rotate(-Math.PI / 7);
    ctx.fillStyle = 'rgba(5, 150, 105, 0.045)';
    ctx.font = 'bold 26px Georgia, serif';
    const wmText = `${resultForPkg.certificateSerial} • ${resultForPkg.studentName.toUpperCase()} • ${siteSettings.brandName}   `;
    for (let y = -700; y <= 700; y += 95) {
      for (let x = -1100; x <= 1100; x += 680) {
        ctx.fillText(wmText, x, y);
      }
    }
    ctx.restore();

    // 3. Double Islamic Emerald & Gold Frame
    ctx.strokeStyle = '#065F46';
    ctx.lineWidth = 18;
    ctx.strokeRect(42, 42, 1516, 1046);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 1472, 1002);

    // Decorative Top Header Ribbon
    ctx.fillStyle = '#065F46';
    ctx.fillRect(500, 42, 600, 74);
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(siteSettings.brandName || 'INFO UMPTKIN 2027', 800, 88);

    // 4. Title
    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText('SERTIFIKAT HASIL UJIAN', 800, 210);

    ctx.fillStyle = '#B45309';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(
      `${resultForPkg.packageName.toUpperCase()} — SISTEM SELEKSI ELEKTRONIK (SSE)`,
      800,
      252
    );

    // Serial Number Pill
    ctx.fillStyle = '#ECFDF5';
    ctx.fillRect(570, 274, 460, 38);
    ctx.strokeStyle = '#A7F3D0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(570, 274, 460, 38);
    ctx.fillStyle = '#065F46';
    ctx.font = 'bold 17px monospace';
    ctx.fillText(`NO. VERIFIKASI: ${resultForPkg.certificateSerial}`, 800, 299);

    // 5. Recipient Name (Locked from Exam Record)
    ctx.fillStyle = '#475569';
    ctx.font = '22px sans-serif';
    ctx.fillText('Diberikan secara resmi kepada peserta:', 800, 368);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 50px Georgia, serif';
    ctx.fillText(resultForPkg.studentName, 800, 432);

    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(420, 452);
    ctx.lineTo(1180, 452);
    ctx.stroke();

    // 6. Target Kampus & Jurusan
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 23px sans-serif';
    ctx.fillText(`Target Kampus: ${resultForPkg.targetPTKIN}`, 800, 496);
    ctx.fillStyle = '#047857';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText(`Target Program Studi: ${resultForPkg.targetMajor}`, 800, 530);

    // 7. Score & National Ranking Box
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(210, 568, 1180, 225);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(210, 568, 1180, 225);

    // Total Score Left
    ctx.fillStyle = '#64748B';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('NILAI AKHIR CBT', 420, 614);
    ctx.fillStyle = '#065F46';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(`${String(resultForPkg.score).replace('.', ',')} / 100`, 420, 688);
    ctx.fillStyle = resultForPkg.isPassed ? '#059669' : '#DC2626';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(
      resultForPkg.isPassed ? 'STATUS: LULUS AMBANG BATAS' : 'STATUS: BELUM MENCAPAI BATAS',
      420,
      728
    );

    // Ranking Right
    ctx.fillStyle = '#64748B';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('PERINGKAT NASIONAL', 1140, 614);
    ctx.fillStyle = '#B45309';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(
      selectedPkg?.rankingPublished ? `#${rankInfo.rank}` : 'TERVERIFIKASI',
      1140,
      688
    );
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText(
      selectedPkg?.rankingPublished
        ? `Dari ${rankInfo.total} Peserta Terdaftar`
        : `Benar ${resultForPkg.correctCount} dari ${resultForPkg.totalQuestions} Soal`,
      1140,
      728
    );

    // Subtest summary line inside box
    const subSummary = Object.entries(resultForPkg.subtestScores || {})
      .map(([k, v]) => `${k}: ${v.score}%`)
      .join('   •   ');
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(subSummary, 800, 772);

    // 8. Footer Signatures & Anti-Abuse Notice
    ctx.textAlign = 'left';
    ctx.fillStyle = '#475569';
    ctx.font = '17px sans-serif';
    ctx.fillText(`Tanggal Penyelesaian: ${resultForPkg.completedAt}`, 160, 900);
    ctx.fillText(`Asal Sekolah: ${resultForPkg.studentSchool}`, 160, 930);
    ctx.fillStyle = '#64748B';
    ctx.font = 'italic 15px sans-serif';
    ctx.fillText(
      'Dokumen ini diterbitkan otomatis oleh sistem CBT & dilindungi kode seri unik anti-penyalahgunaan.',
      160,
      975
    );

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = '18px sans-serif';
    ctx.fillText('Disahkan oleh,', 1260, 875);
    ctx.fillStyle = '#065F46';
    ctx.font = 'italic bold 30px Georgia, serif';
    ctx.fillText(siteSettings.founderName || 'Lenny Agustin, S. Pd.', 1260, 935);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1090, 948);
    ctx.lineTo(1430, 948);
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(siteSettings.founderName || 'Lenny Agustin, S. Pd.', 1260, 974);
    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText(siteSettings.founderRole || 'Founder INFO UMPTKIN', 1260, 998);

    // Download PNG
    const link = document.createElement('a');
    link.download = `Sertifikat_${resultForPkg.packageId}_${resultForPkg.studentName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Sertifikat resmi resolusi tinggi berhasil diunduh!', 'success');
  };

  return (
    <div className="space-y-5">
      {/* Header & Package Selector */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          Menu 12 • Sertifikat Digital Terverifikasi
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Sertifikat Hasil Tryout 1–5 & Simulasi 1–2
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Sertifikat otomatis mencantumkan Nama, Target Kampus & Jurusan, Nilai, serta Ranking Nasional. Hanya terbuka bagi paket yang telah diselesaikan untuk meminimalisir penyalahgunaan.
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
          {/* Anti-Abuse Security Info Bar */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-emerald-950">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                <b>Proteksi Keaslian Aktif:</b> Data nama, nilai, ranking, & watermark nomor seri{' '}
                <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded">
                  {resultForPkg.certificateSerial}
                </code>{' '}
                dikunci otomatis oleh sistem.
              </span>
            </div>
            <button
              type="button"
              onClick={handleDownloadCertificatePNG}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Sertifikat (PNG HD)</span>
            </button>
          </div>

          {/* Visual Certificate Preview Card */}
          <div className="bg-gradient-to-br from-[#F0FDF4] via-white to-[#ECFDF5] rounded-3xl p-4 sm:p-8 border-4 border-emerald-800 shadow-lg relative overflow-hidden max-w-4xl mx-auto">
            <div className="border-2 border-amber-500/70 rounded-2xl p-6 sm:p-10 text-center space-y-5 relative z-10">
              <div className="inline-block px-4 py-1 rounded-full bg-emerald-800 text-amber-200 text-xs font-black tracking-widest uppercase">
                {siteSettings.brandName || 'INFO UMPTKIN 2027'}
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-black text-emerald-950 tracking-tight font-serif">
                  SERTIFIKAT HASIL UJIAN
                </h3>
                <p className="text-xs font-extrabold text-amber-700 uppercase tracking-wider mt-1">
                  {resultForPkg.packageName} • No. Seri: {resultForPkg.certificateSerial}
                </p>
              </div>

              <div className="py-2">
                <p className="text-xs text-slate-500">Diberikan secara resmi kepada:</p>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 font-serif mt-1 border-b-2 border-emerald-500/40 inline-block pb-1 px-6">
                  {resultForPkg.studentName}
                </p>
                <p className="text-xs font-bold text-slate-700 mt-2">
                  Target Kampus: <span className="text-emerald-800">{resultForPkg.targetPTKIN}</span>
                </p>
                <p className="text-xs font-bold text-slate-600 mt-0.5">
                  Target Jurusan: <span className="text-emerald-700">{resultForPkg.targetMajor}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto bg-white/90 p-4 rounded-2xl border border-emerald-200">
                <div className="p-2">
                  <span className="text-[10px] font-extrabold uppercase text-slate-400">
                    Nilai Akhir CBT
                  </span>
                  <p className="text-3xl font-black text-emerald-800 mt-0.5">
                    {String(resultForPkg.score).replace('.', ',')} <span className="text-sm text-slate-400">/ 100</span>
                  </p>
                </div>
                <div className="p-2 border-t sm:border-t-0 sm:border-l border-slate-100">
                  <span className="text-[10px] font-extrabold uppercase text-slate-400">
                    Ranking Nasional
                  </span>
                  <p className="text-3xl font-black text-amber-600 mt-0.5">
                    {selectedPkg?.rankingPublished ? `#${rankInfo.rank}` : 'Terverifikasi'}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 border-t border-emerald-100">
                <div className="text-left">
                  <p>Asal Sekolah: <b>{resultForPkg.studentSchool}</b></p>
                  <p>Diselesaikan: <b>{resultForPkg.completedAt}</b></p>
                </div>
                <div className="text-center sm:text-right">
                  <p className="text-[11px] text-slate-400">Disahkan oleh,</p>
                  <p className="font-serif italic font-bold text-base text-emerald-900 mt-0.5">
                    {siteSettings.founderName}
                  </p>
                  <p className="text-[11px] font-bold text-slate-700">{siteSettings.founderRole}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
