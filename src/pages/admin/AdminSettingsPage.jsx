import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Save,
  Download,
  Upload,
  PenTool,
  Eraser,
  RotateCcw,
  CheckCircle2,
  Image as ImageIcon
} from 'lucide-react';

/**
 * Automatically converts near-white paper backgrounds into transparent pixels
 * so a smartphone photo of a signature on white paper looks crisp on the certificate!
 */
const processSignatureImageToTransparentPng = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 520;
        const scale = Math.min(1, maxW / Math.max(1, img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          // Remove white / very light gray paper background automatically
          if (r > 228 && g > 228 && b > 228) {
            d[i + 3] = 0;
          } else if (r > 200 && g > 200 && b > 200) {
            d[i + 3] = Math.round(((228 - Math.min(r, g, b)) / 28) * d[i + 3]);
          }
        }
        ctx.putImageData(imgData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const AdminSettingsPage = () => {
  const {
    siteSettings,
    updateSiteSettings,
    exportConfigJSON,
    importConfigJSON,
    showToast
  } = useApp();

  const [form, setForm] = useState({ ...siteSettings });
  const [sigMode, setSigMode] = useState('upload'); // 'upload' | 'draw'

  // Digital Signature Pad Canvas (Revisi B.2)
  const sigCanvasRef = useRef(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    if (sigMode === 'draw' && sigCanvasRef.current) {
      const ctx = sigCanvasRef.current.getContext('2d');
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = '#064E3B';
    }
  }, [sigMode]);

  const getCanvasCoords = (e) => {
    const canvas = sigCanvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    if (!sigCanvasRef.current) return;
    const ctx = sigCanvasRef.current.getContext('2d');
    const { x, y } = getCanvasCoords(e);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const moveDraw = (e) => {
    if (!drawingRef.current || !sigCanvasRef.current) return;
    e.preventDefault();
    const ctx = sigCanvasRef.current.getContext('2d');
    const { x, y } = getCanvasCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  const clearPad = () => {
    if (!sigCanvasRef.current) return;
    const ctx = sigCanvasRef.current.getContext('2d');
    ctx.clearRect(0, 0, sigCanvasRef.current.width, sigCanvasRef.current.height);
  };

  const applyDrawnSignature = () => {
    if (!sigCanvasRef.current) return;
    const dataUri = sigCanvasRef.current.toDataURL('image/png');
    setForm((prev) => ({ ...prev, signatureDataUri: dataUri }));
    updateSiteSettings({ ...form, signatureDataUri: dataUri });
    showToast('Tanda tangan sertifikat berhasil diperbarui!', 'success');
  };

  const handleSignatureFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const transparentPng = await processSignatureImageToTransparentPng(file);
      setForm((prev) => ({ ...prev, signatureDataUri: transparentPng }));
      updateSiteSettings({ ...form, signatureDataUri: transparentPng });
      showToast('Gambar tanda tangan berhasil diunggah (latar putih otomatis dihapus)!', 'success');
    } catch {
      showToast('Gagal memproses gambar tanda tangan.', 'error');
    }
    e.target.value = '';
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateSiteSettings(form);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        importConfigJSON(reader.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Pengaturan Website, Tanda Tangan Sertifikat & WhatsApp
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Ubah tanda tangan resmi pada sertifikat (upload foto tanda tangan atau tulis langsung di layar), nama penandatangan, batas halaman gratis PDF materi, serta nomor WhatsApp tujuan.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-6 max-w-4xl text-xs"
      >
        {/* BAGIAN KHUSUS TANDA TANGAN SERTIFIKAT (Revisi B.2) */}
        <div className="p-5 rounded-3xl bg-emerald-50/70 border-2 border-emerald-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-black text-emerald-950 flex items-center gap-2">
                <PenTool className="w-4 h-4 text-emerald-700" />
                <span>Ubah Tanda Tangan Resmi pada Sertifikat</span>
              </h2>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Pilih salah satu cara: <b>1) Upload foto/PNG tanda tangan</b> (background kertas putih otomatis dibuat transparan) atau <b>2) Tulis tanda tangan langsung di layar</b>.
              </p>
            </div>

            {form.signatureDataUri && (
              <button
                type="button"
                onClick={() => {
                  setForm((prev) => ({ ...prev, signatureDataUri: '' }));
                  updateSiteSettings({ ...form, signatureDataUri: '' });
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset ke TTD Default</span>
              </button>
            )}
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSigMode('upload')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold cursor-pointer ${
                sigMode === 'upload'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-slate-700 border border-emerald-200'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Cara 1: Upload Gambar / Foto TTD</span>
            </button>
            <button
              type="button"
              onClick={() => setSigMode('draw')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold cursor-pointer ${
                sigMode === 'draw'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-slate-700 border border-emerald-200'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Cara 2: Gambar TTD Langsung di Layar</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {sigMode === 'upload' ? (
              <div className="bg-white p-4 rounded-2xl border border-emerald-200 space-y-3">
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Unggah file <b>PNG transparan</b> atau <b>foto tanda tangan di kertas putih (JPG/PNG)</b>. Sistem otomatis membersihkan warna kertas putih agar menyatu rapi di atas sertifikat.
                </p>
                <label className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer shadow-xs">
                  <Upload className="w-4 h-4" />
                  <span>Pilih Gambar Tanda Tangan</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleSignatureFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl border border-emerald-200 space-y-2.5">
                <p className="text-[11px] font-bold text-slate-600">
                  Goreskan tanda tangan dengan jari (HP/Tablet) atau mouse di kotak bawah ini:
                </p>
                <div className="rounded-xl border-2 border-dashed border-emerald-300 bg-[#FAFDF9] overflow-hidden touch-none">
                  <canvas
                    ref={sigCanvasRef}
                    width={440}
                    height={140}
                    onMouseDown={startDraw}
                    onMouseMove={moveDraw}
                    onMouseUp={endDraw}
                    onMouseLeave={endDraw}
                    onTouchStart={startDraw}
                    onTouchMove={moveDraw}
                    onTouchEnd={endDraw}
                    className="w-full h-[130px] block cursor-crosshair"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={applyDrawnSignature}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Gunakan Tanda Tangan Ini</span>
                  </button>
                  <button
                    type="button"
                    onClick={clearPad}
                    className="inline-flex items-center gap-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    <span>Bersihkan</span>
                  </button>
                </div>
              </div>
            )}

            {/* Live Preview on Certificate Footer Style */}
            <div className="bg-white p-4 rounded-2xl border border-emerald-200 text-center space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                Pratinjau Tanda Tangan Aktif di Sertifikat
              </span>
              <div className="h-24 flex items-center justify-center border-b border-slate-300 mx-6">
                {form.signatureDataUri ? (
                  <img
                    src={form.signatureDataUri}
                    alt="Tanda Tangan Sertifikat"
                    className="max-h-20 max-w-full object-contain"
                  />
                ) : (
                  <svg viewBox="0 0 260 80" className="h-16 w-auto">
                    <path
                      d="M22,58 C44,16 74,18 66,52 C60,68 98,26 112,48 C124,64 154,22 174,42 C190,56 216,36 242,32 M54,64 C110,58 178,54 235,52"
                      fill="none"
                      stroke="#064E3B"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
              <p className="text-sm font-black text-slate-900 pt-1">{form.founderName}</p>
              <p className="text-[11px] font-bold text-emerald-700">{form.founderRole}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="font-extrabold text-slate-700 block mb-1">
                Nama Penandatangan Sertifikat
              </label>
              <input
                type="text"
                value={form.founderName}
                onChange={(e) => setForm({ ...form, founderName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-emerald-200 font-bold"
              />
            </div>
            <div>
              <label className="font-extrabold text-slate-700 block mb-1">
                Jabatan Penandatangan Sertifikat
              </label>
              <input
                type="text"
                value={form.founderRole}
                onChange={(e) => setForm({ ...form, founderRole: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-emerald-200"
              />
            </div>
          </div>
        </div>

        {/* Brand & WhatsApp Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">Nama Website / Brand</label>
            <input
              type="text"
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
          </div>
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">Slogan Footer</label>
            <input
              type="text"
              value={form.brandSubtitle}
              onChange={(e) => setForm({ ...form, brandSubtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">
              Nomor WhatsApp Tujuan (Format 628xxx)
            </label>
            <input
              type="text"
              value={form.adminWhatsApp}
              onChange={(e) => setForm({ ...form, adminWhatsApp: e.target.value })}
              placeholder="6288247854631"
              className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-300 font-mono font-bold text-emerald-900"
            />
          </div>
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">
              Tampilan Nomor WA di Website
            </label>
            <input
              type="text"
              value={form.adminWhatsAppDisplay}
              onChange={(e) => setForm({ ...form, adminWhatsAppDisplay: e.target.value })}
              placeholder="0882-4785-4631"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
          </div>
        </div>

        {/* Pengaturan Halaman Gratis PDF Rangkuman Materi (Revisi A.4) */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
          <p className="font-extrabold text-amber-950">
            Pengaturan Modul PDF Rangkuman Materi (Halaman Gratis & Notifikasi Berbayar WA)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Jumlah Halaman Gratis (Default: 5 Halaman)
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={form.freePageLimit ?? 5}
                onChange={(e) => setForm({ ...form, freePageLimit: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-amber-200 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Label Harga Full PDF Materi
              </label>
              <input
                type="text"
                value={form.ebookFullPrice || 'Rp15.000'}
                onChange={(e) => setForm({ ...form, ebookFullPrice: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-amber-200 font-bold"
              />
            </div>
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Pesan Otomatis WhatsApp Pembelian Full PDF Materi
            </label>
            <input
              type="text"
              value={form.ebookWaMessage || ''}
              onChange={(e) => setForm({ ...form, ebookWaMessage: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-amber-200"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">Instagram Resmi</label>
            <input
              type="text"
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">Channel YouTube</label>
            <input
              type="text"
              value={form.youtube}
              onChange={(e) => setForm({ ...form, youtube: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
        </div>

        <div>
          <label className="font-extrabold text-slate-700 block mb-1">
            Syarat Default Pendaftaran Jalur Gratis
          </label>
          <textarea
            rows={3}
            value={form.defaultFreeRequirements}
            onChange={(e) => setForm({ ...form, defaultFreeRequirements: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Pengaturan</span>
          </button>

          <button
            type="button"
            onClick={exportConfigJSON}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Backup Konfigurasi (JSON)</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Impor Konfigurasi</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>
      </form>
    </div>
  );
};
