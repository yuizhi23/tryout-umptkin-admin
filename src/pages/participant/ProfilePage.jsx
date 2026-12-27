import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MASTER_PRODI_TEMPLATES } from '../../data/ptkinDirectory';
import { UserCircle, Camera, Save, Building2, GraduationCap, School, Phone } from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
];

export const ProfilePage = () => {
  const { currentUser, updateUserProfile, campuses, showToast } = useApp();

  const [name, setName] = useState(currentUser?.name || '');
  const [originSchool, setOriginSchool] = useState(currentUser?.originSchool || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [targetPTKIN, setTargetPTKIN] = useState(
    currentUser?.targetPTKIN || campuses[0]?.name || ''
  );
  const [targetMajor, setTargetMajor] = useState(
    currentUser?.targetMajor || MASTER_PRODI_TEMPLATES[0]?.name || ''
  );
  const [avatar, setAvatar] = useState(currentUser?.avatar || PRESET_AVATARS[0]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 2 MB agar penyimpanan tetap ringan.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim() || currentUser?.name,
      originSchool: originSchool.trim(),
      phone: phone.trim(),
      targetPTKIN,
      targetMajor,
      avatar
    });
  };

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <UserCircle className="w-3.5 h-3.5 text-emerald-600" />
          Menu 15 • Pengaturan Akun Peserta
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">Profil Saya</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Ubah nama lengkap, foto profil, asal sekolah, serta target kampus PTKIN dan program studi yang akan tercetak otomatis pada Sertifikat & Ranking Nasional.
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
              className="w-24 h-24 rounded-full object-cover ring-4 ring-emerald-500/25"
            />
            <label className="absolute bottom-0 right-0 p-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-md cursor-pointer">
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="text-center sm:text-left space-y-2">
            <p className="text-sm font-black text-slate-900">Foto Profil Peserta</p>
            <p className="text-xs text-slate-500">
              Klik ikon kamera untuk unggah foto dari perangkat Anda, atau pilih avatar di bawah:
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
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
              Nama Lengkap (Tercetak di Sertifikat)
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
                <Building2 className="w-3.5 h-3.5 text-emerald-600" /> Target Kampus PTKIN (59 PTKIN)
              </span>
            </label>
            <select
              value={targetPTKIN}
              onChange={(e) => setTargetPTKIN(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
            >
              {campuses.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-600" /> Target Jurusan / Program Studi
              </span>
            </label>
            <input
              type="text"
              list="prodi-suggestions"
              value={targetMajor}
              onChange={(e) => setTargetMajor(e.target.value)}
              placeholder="Ketik atau pilih program studi tujuan..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
              required
            />
            <datalist id="prodi-suggestions">
              {MASTER_PRODI_TEMPLATES.map((tpl, i) => (
                <option key={i} value={tpl.name} />
              ))}
            </datalist>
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
    </div>
  );
};
