import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Download, Upload } from 'lucide-react';

export const AdminSettingsPage = () => {
  const { siteSettings, updateSiteSettings, exportConfigJSON, importConfigJSON } = useApp();
  const [form, setForm] = useState({ ...siteSettings });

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
          Pengaturan Website, WhatsApp & Sertifikat
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Ubah identitas brand, nomor WhatsApp tujuan pendaftaran, nama penandatangan sertifikat, serta cadangkan seluruh pengaturan.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-2xs space-y-4 max-w-3xl text-xs"
      >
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-extrabold text-slate-700 block mb-1">
              Nama Penandatangan Sertifikat
            </label>
            <input
              type="text"
              value={form.founderName}
              onChange={(e) => setForm({ ...form, founderName: e.target.value })}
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
              onChange={(e) => setForm({ ...form, founderRole: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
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
