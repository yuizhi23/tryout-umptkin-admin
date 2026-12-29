import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ISLAMIC_AVATAR_PRESETS } from '../../data/islamicAvatars';
import { SearchableSelect } from '../../components/common/SearchableSelect';
import { Modal } from '../../components/common/Modal';
import {
  UserCircle,
  Camera,
  Save,
  Building2,
  GraduationCap,
  School,
  Phone,
  ZoomIn,
  ZoomOut,
  Move,
  RotateCcw,
  Lock
} from 'lucide-react';

const PRESET_AVATARS = ISLAMIC_AVATAR_PRESETS;
const CROP_VIEW_SIZE = 240;
const CROP_EXPORT_SIZE = 480;

export const ProfilePage = () => {
  const {
    currentUser,
    updateUserProfile,
    allCampusOptions,
    allMajorOptions,
    showToast
  } = useApp();

  const [name, setName] = useState(currentUser?.name || '');
  const [originSchool, setOriginSchool] = useState(currentUser?.originSchool || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [targetPTKIN, setTargetPTKIN] = useState(
    currentUser?.targetPTKIN || allCampusOptions[0]?.value || ''
  );
  const [targetMajor, setTargetMajor] = useState(
    currentUser?.targetMajor || allMajorOptions[0]?.value || ''
  );
  const [newPassword, setNewPassword] = useState('');
  const [avatar, setAvatar] = useState(currentUser?.avatar || PRESET_AVATARS[0]);

  // Interactive Photo Cropper State (Revisi A.13: No 2MB limit + Zoom & Drag Position)
  const [rawImageSrc, setRawImageSrc] = useState(null);
  const [imgNatural, setImgNatural] = useState({ w: 1, h: 1 });
  const [zoom, setZoom] = useState(1.1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const previewCanvasRef = useRef(null);
  const loadedImageRef = useRef(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Revisi A.13: Tidak dibatasi 2MB! Foto resolusi tinggi dari kamera HP langsung bisa diolah & diatur ukuran/posisinya.
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const img = new Image();
        img.onload = () => {
          loadedImageRef.current = img;
          setImgNatural({ w: img.naturalWidth || 400, h: img.naturalHeight || 400 });
          setZoom(1.05);
          setOffset({ x: 0, y: 0 });
          setRawImageSrc(reader.result);
        };
        img.onerror = () => {
          showToast('Format file gambar tidak dapat dibaca.', 'error');
        };
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Draw interactive live crop preview whenever zoom or offset changes
  useEffect(() => {
    if (!rawImageSrc || !previewCanvasRef.current || !loadedImageRef.current) return;
    const canvas = previewCanvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = loadedImageRef.current;

    ctx.clearRect(0, 0, CROP_VIEW_SIZE, CROP_VIEW_SIZE);
    ctx.fillStyle = '#ECFDF5';
    ctx.fillRect(0, 0, CROP_VIEW_SIZE, CROP_VIEW_SIZE);

    const baseScale = Math.max(
      CROP_VIEW_SIZE / Math.max(1, img.naturalWidth),
      CROP_VIEW_SIZE / Math.max(1, img.naturalHeight)
    );
    const drawW = img.naturalWidth * baseScale * zoom;
    const drawH = img.naturalHeight * baseScale * zoom;
    const dx = (CROP_VIEW_SIZE - drawW) / 2 + offset.x;
    const dy = (CROP_VIEW_SIZE - drawH) / 2 + offset.y;

    ctx.drawImage(img, dx, dy, drawW, drawH);
  }, [rawImageSrc, zoom, offset, imgNatural]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      origX: offset.x,
      origY: offset.y
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setOffset({
      x: dragRef.current.origX + (clientX - dragRef.current.startX),
      y: dragRef.current.origY + (clientY - dragRef.current.startY)
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleApplyCroppedPhoto = () => {
    if (!loadedImageRef.current) return;
    const img = loadedImageRef.current;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = CROP_EXPORT_SIZE;
    outCanvas.height = CROP_EXPORT_SIZE;
    const ctx = outCanvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CROP_EXPORT_SIZE, CROP_EXPORT_SIZE);

    const ratio = CROP_EXPORT_SIZE / CROP_VIEW_SIZE;
    const baseScale = Math.max(
      CROP_EXPORT_SIZE / Math.max(1, img.naturalWidth),
      CROP_EXPORT_SIZE / Math.max(1, img.naturalHeight)
    );
    const drawW = img.naturalWidth * baseScale * zoom;
    const drawH = img.naturalHeight * baseScale * zoom;
    const dx = (CROP_EXPORT_SIZE - drawW) / 2 + offset.x * ratio;
    const dy = (CROP_EXPORT_SIZE - drawH) / 2 + offset.y * ratio;

    ctx.drawImage(img, dx, dy, drawW, drawH);
    const dataUrl = outCanvas.toDataURL('image/jpeg', 0.9);
    setAvatar(dataUrl);
    setRawImageSrc(null);
    showToast('Foto profil berhasil diatur! Klik Simpan Perubahan Profil untuk menyimpan.', 'success');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim() || currentUser?.name,
      originSchool: originSchool.trim(),
      phone: phone.trim(),
      targetPTKIN,
      targetMajor,
      avatar
    };
    if (newPassword.trim()) {
      if (newPassword.trim().length < 4) {
        showToast('Password baru minimal 4 karakter.', 'error');
        return;
      }
      payload.password = newPassword.trim();
    }
    updateUserProfile(payload);
    setNewPassword('');
  };

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <UserCircle className="w-3.5 h-3.5 text-emerald-600" />
          Menu 16 • Pengaturan Akun & Foto Profil Peserta
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">Profil Saya</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Ubah foto profil (bebas ukuran file, bisa diatur besar-kecil & digeser posisinya), nama lengkap, password, serta pencarian cepat Target Kampus & Jurusan.
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-6"
      >
        {/* Photo & Avatar Picker */}
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-100">
          <div className="relative">
            <img
              src={avatar}
              alt={name}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-emerald-500/25 bg-emerald-50"
            />
            <label
              title="Unggah & Atur Posisi Foto"
              className="absolute bottom-0 right-0 p-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-md cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="text-center sm:text-left space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <p className="text-sm font-black text-slate-900">Foto Profil Peserta</p>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold">
                Bebas Ukuran File • Bisa Zoom & Geser Posisi
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Klik tombol <b>Unggah Foto & Atur Posisi</b> untuk memilih foto dari kamera/galeri HP (tanpa batas 2MB), atau pilih avatar muslim/muslimah di bawah:
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer shadow-2xs">
                <Camera className="w-3.5 h-3.5" />
                <span>Unggah Foto & Atur Posisi</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              {PRESET_AVATARS.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAvatar(url)}
                  className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                    avatar === url ? 'border-emerald-600 scale-110' : 'border-transparent opacity-75'
                  }`}
                >
                  <img src={url} alt={`Avatar ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              Nama Lengkap (Tercetak di Sertifikat & Hasil)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <School className="w-3.5 h-3.5 text-emerald-600" /> Asal Sekolah / Madrasah
              </span>
            </label>
            <input
              type="text"
              value={originSchool}
              onChange={(e) => setOriginSchool(e.target.value)}
              placeholder="Contoh: MAN 1 Jakarta"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-600" /> Nomor WhatsApp Aktif
              </span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08xxxxxxxxxx"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" /> Ubah Password Login (Opsional)
              </span>
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Kosongkan jika tidak ingin mengganti password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* SearchableSelect Target Kampus & Target Jurusan (Revisi A.15) */}
          <div className="sm:col-span-2">
            <SearchableSelect
              label="Target Kampus Impian (125 PTN & 59 PTKIN — Ketik untuk Mencari)"
              icon={Building2}
              value={targetPTKIN}
              onChange={setTargetPTKIN}
              options={allCampusOptions}
              placeholder="Ketik nama PTN atau UIN / IAIN / STAIN..."
            />
          </div>

          <div className="sm:col-span-2">
            <SearchableSelect
              label="Target Jurusan / Program Studi (Ketik untuk Mencari)"
              icon={GraduationCap}
              value={targetMajor}
              onChange={setTargetMajor}
              options={allMajorOptions}
              placeholder="Ketik nama jurusan (misal: Pendidikan Agama Islam, Kedokteran, Hukum)..."
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan Profil</span>
          </button>
        </div>
      </form>

      {/* Interactive Photo Zoom & Drag Position Modal (Revisi A.13) */}
      <Modal
        isOpen={Boolean(rawImageSrc)}
        onClose={() => setRawImageSrc(null)}
        title="Atur Besar-Kecil & Posisi Foto Profil"
      >
        {rawImageSrc && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 text-center">
              <b>Geser foto langsung dengan jari / mouse</b> untuk mengatur posisi wajah, dan gunakan penggeser di bawah untuk memperbesar atau memperkecil.
            </p>

            {/* Circular Interactive Canvas */}
            <div className="flex flex-col items-center justify-center">
              <div
                onMouseDown={handlePointerDown}
                onMouseMove={handlePointerMove}
                onMouseUp={handlePointerUp}
                onMouseLeave={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchMove={handlePointerMove}
                onTouchEnd={handlePointerUp}
                className="relative w-[240px] h-[240px] rounded-full overflow-hidden ring-4 ring-emerald-600 shadow-lg cursor-move touch-none select-none bg-emerald-50"
              >
                <canvas
                  ref={previewCanvasRef}
                  width={CROP_VIEW_SIZE}
                  height={CROP_VIEW_SIZE}
                  className="w-full h-full block"
                />
                <span className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/70 text-white text-[10px] font-bold">
                  <Move className="w-3 h-3" />
                  <span>Geser Foto</span>
                </span>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Ukuran Foto (Zoom Besar / Kecil)</span>
                <span className="text-emerald-700">{Math.round(zoom * 100)}%</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
                  className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-emerald-50 text-slate-700 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min="0.6"
                  max="3.5"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="flex-1 accent-emerald-700 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3.5, Number((z + 0.15).toFixed(2))))}
                  className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-emerald-50 text-slate-700 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1.05);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-emerald-700 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Posisi Tengah</span>
                </button>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleApplyCroppedPhoto}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm cursor-pointer"
              >
                Terapkan Foto Profil
              </button>
              <button
                type="button"
                onClick={() => setRawImageSrc(null)}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
