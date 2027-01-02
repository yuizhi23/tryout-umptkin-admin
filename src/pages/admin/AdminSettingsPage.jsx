import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_CERTIFICATE_CONFIG } from '../../data/platformSeedData';
import { NationalCampusIllustration } from '../../components/common/NationalCampusIllustration';
import { OfficialCertificateArtwork } from '../../components/participant/OfficialCertificateArtwork';
import logoImg from '../../assets/logo.png';
import {
  Save,
  Download,
  Upload,
  PenTool,
  Eraser,
  RotateCcw,
  CheckCircle2,
  Image as ImageIcon,
  Palette,
  Type,
  Award,
  Settings,
  Trash2,
  Eye
} from 'lucide-react';

/**
 * Automatically converts near-white paper backgrounds into transparent pixels
 * so a smartphone photo of a signature or stamp on white paper looks crisp on the certificate!
 */
const processWhiteBgToTransparentPng = (file, maxW = 520) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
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

/**
 * Compresses uploaded banner/background/logo image into lightweight Data URI
 * so cloud sync in Supabase platform_config stays super fast.
 */
const compressImageToDataUrl = (file, maxW = 1400, quality = 0.84, preferPng = false) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / Math.max(1, img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        if (preferPng) {
          resolve(canvas.toDataURL('image/png'));
        } else {
          resolve(canvas.toDataURL('image/jpeg', quality));
        }
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const COLOR_PRESETS = [
  {
    name: 'Hijau Akademik',
    primaryColor: '#065F46',
    accentColor: '#D97706',
    paperColor: '#FAFDF9',
    nameColor: '#064E3B'
  },
  {
    name: 'Biru Navy',
    primaryColor: '#1E3A8A',
    accentColor: '#CA8A04',
    paperColor: '#F8FAFC',
    nameColor: '#172554'
  },
  {
    name: 'Merah Maroon',
    primaryColor: '#7F1D1D',
    accentColor: '#D97706',
    paperColor: '#FFFBF7',
    nameColor: '#450A0A'
  },
  {
    name: 'Ungu Royal',
    primaryColor: '#581C87',
    accentColor: '#EAB308',
    paperColor: '#FCF9FF',
    nameColor: '#3B0764'
  },
  {
    name: 'Hitam Emas',
    primaryColor: '#18181B',
    accentColor: '#D97706',
    paperColor: '#FFFCF5',
    nameColor: '#09090B'
  }
];

const SAMPLE_CERT_RESULT = {
  studentName: 'Zahra Aulia Rahma',
  studentSchool: 'MAN 1 Jakarta',
  targetPTKIN: 'Universitas Indonesia',
  targetMajor: 'Ilmu Komunikasi',
  packageName: 'TRYOUT 1 UMPTKIN 2027',
  score: 840,
  isPassed: true,
  correctCount: 42,
  totalQuestions: 50,
  accuracy: 84,
  completedAt: '02/01/2027',
  certificateSerial: 'CERT-UMPTKIN27-TO1-8400',
  subtestScores: {
    'Penalaran Akademik': { correct: 9, total: 10, score: 900, percent: 90 },
    'Penalaran Matematika': { correct: 7, total: 10, score: 700, percent: 70 },
    'Literasi Membaca': { correct: 13, total: 15, score: 867, percent: 87 },
    'Literasi Ajaran Islam': { correct: 13, total: 15, score: 867, percent: 87 }
  }
};

export const AdminSettingsPage = () => {
  const {
    siteSettings,
    updateSiteSettings,
    exportConfigJSON,
    importConfigJSON,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('general'); // 'general' | 'certificate' | 'signature'
  const [isDirty, setIsDirty] = useState(false);
  const [form, setForm] = useState(() => ({
    ...siteSettings,
    certificateConfig: {
      ...DEFAULT_CERTIFICATE_CONFIG,
      ...(siteSettings.certificateConfig || {})
    }
  }));
  const [sigMode, setSigMode] = useState('upload'); // 'upload' | 'draw'
  const [logoDataUri, setLogoDataUri] = useState('');

  // Keep form synced with latest cloud settings while Admin hasn't edited locally
  useEffect(() => {
    if (!isDirty) {
      setForm({
        ...siteSettings,
        certificateConfig: {
          ...DEFAULT_CERTIFICATE_CONFIG,
          ...(siteSettings.certificateConfig || {})
        }
      });
    }
  }, [siteSettings, isDirty]);

  // Load default logo data URI for live certificate preview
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

  const updateFormField = (patch) => {
    setIsDirty(true);
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const updateCertField = (patch) => {
    setIsDirty(true);
    setForm((prev) => ({
      ...prev,
      certificateConfig: {
        ...DEFAULT_CERTIFICATE_CONFIG,
        ...(prev.certificateConfig || {}),
        ...patch
      }
    }));
  };

  // Digital Signature Pad Canvas (Revisi B.2)
  const sigCanvasRef = useRef(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    if (activeTab === 'signature' && sigMode === 'draw' && sigCanvasRef.current) {
      const ctx = sigCanvasRef.current.getContext('2d');
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = form.certificateConfig?.nameColor || '#064E3B';
    }
  }, [activeTab, sigMode, form.certificateConfig?.nameColor]);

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
    const next = { ...form, signatureDataUri: dataUri };
    setForm(next);
    setIsDirty(false);
    updateSiteSettings(next);
    showToast('Tanda tangan sertifikat berhasil diperbarui & tersimpan ke cloud!', 'success');
  };

  const handleSignatureFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const transparentPng = await processWhiteBgToTransparentPng(file, 520);
      const next = { ...form, signatureDataUri: transparentPng };
      setForm(next);
      setIsDirty(false);
      updateSiteSettings(next);
      showToast('Gambar tanda tangan berhasil diunggah (latar putih otomatis dihapus)!', 'success');
    } catch {
      showToast('Gagal memproses gambar tanda tangan.', 'error');
    }
    e.target.value = '';
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 1400, 0.84, false);
      updateFormField({ bannerTheme: 'custom', bannerImageUrl: dataUrl });
      showToast('Gambar banner berhasil dimuat! Klik Simpan untuk menerapkan ke peserta.', 'success');
    } catch {
      showToast('Gagal memproses gambar banner.', 'error');
    }
    e.target.value = '';
  };

  const handleCertImageUpload = async (e, fieldKey, mode = 'bg') => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      let dataUrl = '';
      if (mode === 'stamp') {
        dataUrl = await processWhiteBgToTransparentPng(file, 360);
      } else if (mode === 'logo') {
        dataUrl = await compressImageToDataUrl(file, 360, 0.9, true);
      } else {
        dataUrl = await compressImageToDataUrl(file, 1400, 0.82, false);
      }
      updateCertField({ [fieldKey]: dataUrl });
      showToast('Gambar sertifikat diperbarui di pratinjau! Klik Simpan agar aktif.', 'success');
    } catch {
      showToast('Gagal memproses gambar sertifikat.', 'error');
    }
    e.target.value = '';
  };

  const handleSave = (e) => {
    if (e?.preventDefault) e.preventDefault();
    setIsDirty(false);
    updateSiteSettings(form);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        importConfigJSON(reader.result);
        setIsDirty(false);
      }
    };
    reader.readAsText(file);
  };

  const certCfg = { ...DEFAULT_CERTIFICATE_CONFIG, ...(form.certificateConfig || {}) };

  return (
    <div className="p-4 sm:p-8 space-y-5 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Pengaturan Website, Banner & Desain Sertifikat
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Atur gambar banner utama, desain sertifikat secara penuh (tulisan, warna, gambar/background/logo/stempel), tanda tangan resmi, hingga WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>{isDirty ? 'Simpan Perubahan*' : 'Simpan Semua Pengaturan'}</span>
        </button>
      </div>

      {/* Responsive Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'general', label: 'Umum, Banner & WhatsApp', icon: Settings },
          { id: 'certificate', label: 'Desain Sertifikat (Tulisan, Warna, Gambar)', icon: Award },
          { id: 'signature', label: 'Tanda Tangan Sertifikat', icon: PenTool }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                active
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                  : 'bg-white hover:bg-emerald-50 text-slate-700 border-emerald-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs max-w-6xl">
        {/* ==================== TAB 1: UMUM, BANNER & WHATSAPP ==================== */}
        {activeTab === 'general' && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-100 shadow-2xs space-y-6">
            {/* Pengaturan Gambar Banner Utama Website (Revisi #7) */}
            <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50/70 border-2 border-emerald-200 space-y-4">
              <div>
                <h2 className="text-sm sm:text-base font-black text-emerald-950 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-emerald-700" />
                  <span>Gambar Banner Utama Website (Menggantikan Gambar Masjid)</span>
                </h2>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Pilih ilustrasi kampus umum/netral (cocok untuk PTN &amp; PTKIN), tema wisuda, upload foto/ilustrasi buatan sendiri, atau tanpa gambar.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'campus', label: 'Kampus Nasional' },
                  { id: 'graduation', label: 'Wisuda & Prestasi' },
                  { id: 'custom', label: 'Upload Sendiri' },
                  { id: 'none', label: 'Tanpa Gambar' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateFormField({ bannerTheme: opt.id })}
                    className={`py-2.5 px-3 rounded-xl font-extrabold border text-center cursor-pointer transition-all ${
                      (form.bannerTheme || 'campus') === opt.id
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                        : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="space-y-2.5 bg-white p-4 rounded-2xl border border-emerald-200">
                  <label className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>Upload Gambar Banner Sendiri (JPG/PNG)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerUpload}
                      className="hidden"
                    />
                  </label>

                  <div>
                    <label className="font-bold text-slate-600 block mb-1">
                      Atau Tempel Link URL Gambar Banner:
                    </label>
                    <input
                      type="url"
                      value={form.bannerImageUrl || ''}
                      onChange={(e) =>
                        updateFormField({
                          bannerImageUrl: e.target.value,
                          bannerTheme: e.target.value ? 'custom' : form.bannerTheme
                        })
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                    />
                  </div>

                  {form.bannerImageUrl && (
                    <button
                      type="button"
                      onClick={() => updateFormField({ bannerImageUrl: '', bannerTheme: 'campus' })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Gambar Custom</span>
                    </button>
                  )}
                </div>

                {/* Live Banner Preview */}
                <div className="rounded-2xl bg-gradient-to-br from-emerald-100 via-emerald-50 to-white border border-emerald-200 p-4 flex flex-col items-center justify-center min-h-[170px]">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
                    Pratinjau Banner Aktif
                  </span>
                  {(form.bannerTheme || 'campus') === 'none' ? (
                    <p className="text-slate-500 font-bold italic">Mode Tanpa Gambar</p>
                  ) : (
                    <NationalCampusIllustration
                      theme={form.bannerTheme || 'campus'}
                      customImageUrl={form.bannerImageUrl || ''}
                      variant="card"
                      className="w-full max-w-[360px] h-[165px] rounded-xl shadow-xs border border-white/80 block"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Brand & Hero Text */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">
                  Nama Website / Brand
                </label>
                <input
                  type="text"
                  value={form.brandName}
                  onChange={(e) => updateFormField({ brandName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">Slogan Footer</label>
                <input
                  type="text"
                  value={form.brandSubtitle}
                  onChange={(e) => updateFormField({ brandSubtitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">
                  Judul Sapaan Banner Utama
                </label>
                <input
                  type="text"
                  value={form.heroGreeting || ''}
                  onChange={(e) => updateFormField({ heroGreeting: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">
                  Subjudul Banner Utama
                </label>
                <input
                  type="text"
                  value={form.heroSubtitle || ''}
                  onChange={(e) => updateFormField({ heroSubtitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">
                  Nomor WhatsApp Tujuan (Format 628xxx)
                </label>
                <input
                  type="text"
                  value={form.adminWhatsApp}
                  onChange={(e) => updateFormField({ adminWhatsApp: e.target.value })}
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
                  onChange={(e) => updateFormField({ adminWhatsAppDisplay: e.target.value })}
                  placeholder="0882-4785-4631"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                />
              </div>
            </div>

            {/* Pengaturan Halaman Gratis PDF Rangkuman Materi */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
              <p className="font-extrabold text-amber-950">
                Pengaturan Modul PDF Rangkuman Materi (Halaman Gratis &amp; Notifikasi Berbayar WA)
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
                    onChange={(e) => updateFormField({ freePageLimit: Number(e.target.value) })}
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
                    onChange={(e) => updateFormField({ ebookFullPrice: e.target.value })}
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
                  onChange={(e) => updateFormField({ ebookWaMessage: e.target.value })}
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
                  onChange={(e) => updateFormField({ instagram: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">Channel YouTube</label>
                <input
                  type="text"
                  value={form.youtube}
                  onChange={(e) => updateFormField({ youtube: e.target.value })}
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
                onChange={(e) => updateFormField({ defaultFreeRequirements: e.target.value })}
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
          </div>
        )}

        {/* ==================== TAB 2: DESAIN SERTIFIKAT (REVISI #10) ==================== */}
        {activeTab === 'certificate' && (
          <div className="space-y-5">
            {/* Live WYSIWYG Certificate Preview */}
            <div className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-200 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-sm font-black text-emerald-950 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-700" />
                  <span>Pratinjau Langsung Sertifikat (Real-Time)</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      updateFormField({
                        certificateConfig: { ...DEFAULT_CERTIFICATE_CONFIG }
                      });
                      showToast('Desain sertifikat dikembalikan ke default (klik Simpan).', 'info');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Desain Default</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Desain</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md max-w-4xl mx-auto">
                <OfficialCertificateArtwork
                  result={SAMPLE_CERT_RESULT}
                  brandName={form.brandName || 'INFO UMPTKIN 2027'}
                  founderName={form.founderName || 'Lenny Agustin, S. Pd.'}
                  founderRole={form.founderRole || 'Founder INFO UMPTKIN'}
                  signatureDataUri={form.signatureDataUri || ''}
                  certConfig={certCfg}
                  rankInfo={{ rank: 1, total: 120 }}
                  rankingPublished
                  logoDataUri={logoDataUri}
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Section A: WARNA */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-4">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Palette className="w-4 h-4 text-emerald-700" />
                <span>1. Warna Sertifikat</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      updateCertField({
                        primaryColor: preset.primaryColor,
                        accentColor: preset.accentColor,
                        paperColor: preset.paperColor,
                        nameColor: preset.nameColor
                      })
                    }
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 font-bold cursor-pointer"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white shadow-xs"
                      style={{ backgroundColor: preset.primaryColor }}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-white -ml-3 shadow-xs"
                      style={{ backgroundColor: preset.accentColor }}
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'primaryColor', label: 'Warna Bingkai Utama' },
                  { key: 'accentColor', label: 'Warna Emas / Aksen' },
                  { key: 'paperColor', label: 'Warna Kertas Dasar' },
                  { key: 'nameColor', label: 'Warna Nama Peserta' }
                ].map((c) => (
                  <label
                    key={c.key}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 cursor-pointer"
                  >
                    <input
                      type="color"
                      value={certCfg[c.key] || '#065F46'}
                      onChange={(e) => updateCertField({ [c.key]: e.target.value })}
                      className="w-9 h-9 rounded-lg border border-slate-300 cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-extrabold text-slate-800 leading-tight">{c.label}</p>
                      <p className="font-mono text-[10px] text-slate-500 uppercase">
                        {certCfg[c.key]}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Section B: GAMBAR BACKGROUND, LOGO & STEMPEL */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-4">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                <span>2. Gambar Sertifikat (Template Background, Logo &amp; Stempel)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    key: 'customBackgroundUrl',
                    title: 'Template Background Sertifikat',
                    desc: 'Upload desain Canva/JPG/PNG ukuran A4 landscape untuk latar sertifikat.',
                    mode: 'bg'
                  },
                  {
                    key: 'customLogoUrl',
                    title: 'Logo Tengah Atas',
                    desc: 'Ganti logo resmi di medali tengah atas sertifikat (PNG transparan disarankan).',
                    mode: 'logo'
                  },
                  {
                    key: 'customStampUrl',
                    title: 'Gambar Stempel Resmi',
                    desc: 'Upload foto/PNG stempel — latar putih otomatis dibuat transparan!',
                    mode: 'stamp'
                  }
                ].map((item) => (
                  <div
                    key={item.key}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2.5"
                  >
                    <div>
                      <p className="font-black text-slate-900">{item.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                    </div>

                    {certCfg[item.key] && (
                      <div className="h-24 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1.5">
                        <img
                          src={certCfg[item.key]}
                          alt={item.title}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}

                    <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Gambar</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleCertImageUpload(e, item.key, item.mode)}
                        className="hidden"
                      />
                    </label>

                    <input
                      type="url"
                      value={certCfg[item.key] || ''}
                      onChange={(e) => updateCertField({ [item.key]: e.target.value })}
                      placeholder="Atau tempel URL gambar..."
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px]"
                    />

                    {certCfg[item.key] && (
                      <button
                        type="button"
                        onClick={() => updateCertField({ [item.key]: '' })}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Hapus / Pakai Default</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certCfg.showStamp !== false}
                    onChange={(e) => updateCertField({ showStamp: e.target.checked })}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span>Tampilkan Stempel Resmi</span>
                </label>
                <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certCfg.showWatermark !== false}
                    onChange={(e) => updateCertField({ showWatermark: e.target.checked })}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span>Tampilkan Watermark Geometris</span>
                </label>
              </div>
            </div>

            {/* Section C: TULISAN / TEKS SERTIFIKAT */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-2xs space-y-4">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Type className="w-4 h-4 text-emerald-700" />
                <span>3. Tulisan / Teks pada Sertifikat</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { key: 'topHeader1', label: 'Teks Pita Atas (Baris 1)' },
                  { key: 'topHeader2', label: 'Teks Pita Atas (Baris 2)' },
                  { key: 'mainTitle', label: 'Judul Utama Sertifikat' },
                  { key: 'recipientIntro', label: 'Kalimat Pembuka Nama Peserta' },
                  { key: 'campusLabel', label: 'Label Target Kampus' },
                  { key: 'majorLabel', label: 'Label Target Jurusan' },
                  { key: 'completionPrefix', label: 'Kalimat Sebelum Nama Tryout' },
                  { key: 'signIntro', label: 'Kalimat Pengesahan (Atas TTD)' },
                  { key: 'sealTopText', label: 'Medali Emas — Baris Atas' },
                  { key: 'sealMainText', label: 'Medali Emas — Teks Tengah' },
                  { key: 'sealBottomText', label: 'Medali Emas — Baris Bawah' },
                  { key: 'verificationTitle', label: 'Judul Verifikasi QR (Kiri Bawah)' },
                  { key: 'verificationLine1', label: 'Keterangan QR Baris 1' },
                  { key: 'verificationLine2', label: 'Keterangan QR Baris 2' }
                ].map((field) => (
                  <div key={field.key}>
                    <label className="font-bold text-slate-700 block mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={certCfg[field.key] ?? ''}
                      onChange={(e) => updateCertField({ [field.key]: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
                    />
                  </div>
                ))}

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Nama Penandatangan Sertifikat
                  </label>
                  <input
                    type="text"
                    value={form.founderName || ''}
                    onChange={(e) => updateFormField({ founderName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Jabatan Penandatangan Sertifikat
                  </label>
                  <input
                    type="text"
                    value={form.founderRole || ''}
                    onChange={(e) => updateFormField({ founderRole: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 font-semibold"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold shadow-sm cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Desain &amp; Tulisan Sertifikat</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: TANDA TANGAN SERTIFIKAT ==================== */}
        {activeTab === 'signature' && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-100 shadow-2xs space-y-5 max-w-4xl">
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
                    const next = { ...form, signatureDataUri: '' };
                    setForm(next);
                    setIsDirty(false);
                    updateSiteSettings(next);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset ke TTD Default</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSigMode('upload')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold cursor-pointer ${
                  sigMode === 'upload'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-emerald-50 text-slate-700 border border-emerald-200'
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
                    : 'bg-emerald-50 text-slate-700 border border-emerald-200'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Cara 2: Gambar TTD Langsung di Layar</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {sigMode === 'upload' ? (
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200 space-y-3">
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
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200 space-y-2.5">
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

              {/* Live Preview */}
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
                        stroke={certCfg.nameColor || '#064E3B'}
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
                  onChange={(e) => updateFormField({ founderName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="font-extrabold text-slate-700 block mb-1">
                  Jabatan Penandatangan Sertifikat
                </label>
                <input
                  type="text"
                  value={form.founderRole}
                  onChange={(e) => updateFormField({ founderRole: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold shadow-sm cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Pengaturan Tanda Tangan</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
