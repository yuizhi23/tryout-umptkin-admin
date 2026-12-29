import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  Plus,
  Edit3,
  Trash2,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Upload,
  X
} from 'lucide-react';

const EMPTY_FORM = {
  id: '',
  category: 'tryout',
  name: '',
  description: '',
  questionCount: 50,
  durationMinutes: 100,
  passingScore: 700,
  isLocked: false,
  hasFreeOption: true,
  requirementPosterUrl: '',
  freeRequirements:
    'Follow IG @info.umptkin, share poster ke 3 grup belajar WA, lalu kirim bukti ke WA Admin.',
  freeWaMessage: '',
  hasPaidOption: true,
  paidPrice: 10000,
  paidWaMessage: '',
  accessCode: 'UMPTKIN2027',
  allowDirectDemo: false,
  discussionPublished: false,
  rankingPublished: false,
  certificateEnabled: true
};

const readPosterImage = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1080 / Math.max(1, img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const AdminPackagesPage = () => {
  const {
    packages,
    adminAddPackage,
    adminUpdatePackage,
    adminDeletePackage,
    adminTogglePackageLock,
    adminToggleDiscussion,
    adminToggleRanking,
    showToast
  } = useApp();

  const [tab, setTab] = useState('all'); // all | tryout | simulasi
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const visible = packages.filter((p) => (tab === 'all' ? true : p.category === tab));

  const openCreate = (defaultCat = 'tryout') => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category: defaultCat });
    setModalOpen(true);
  };

  const openEdit = (pkg) => {
    setEditing(pkg);
    setForm({ ...EMPTY_FORM, ...pkg });
    setModalOpen(true);
  };

  const handlePosterUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUri = await readPosterImage(file);
      setForm((prev) => ({ ...prev, requirementPosterUrl: dataUri }));
      showToast('Poster syarat berhasil diunggah!', 'success');
    } catch {
      showToast('Gagal membaca file poster.', 'error');
    }
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      adminUpdatePackage(form);
    } else {
      adminAddPackage(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Kelola Paket Tryout (1–5) & Simulasi (1–2)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Skala nilai resmi 0–1.000. Atur status Kunci/Coming Soon, upload Poster Syarat jalur Gratis WA, harga jalur Berbayar WA, Kode Akses, Pembahasan, dan Ranking.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCreate(tab === 'simulasi' ? 'simulasi' : 'tryout')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Paket Baru</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `Semua Paket (${packages.length})` },
          { id: 'tryout', label: 'Paket Tryout' },
          { id: 'simulasi', label: 'Paket Simulasi' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === t.id
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100 hover:bg-emerald-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {visible.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-extrabold uppercase">
                  {pkg.category} • ID: {pkg.id}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  Kode Akses: <b className="text-emerald-800">{pkg.accessCode}</b>
                </span>
              </div>

              <h3 className="text-lg font-black text-slate-900">{pkg.name.toUpperCase()}</h3>
              <p className="text-xs text-slate-500 mt-1">{pkg.description}</p>

              <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-slate-600">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100">
                  {pkg.questionCount} Soal • {pkg.durationMinutes} Menit
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800">
                  Skor Lulus: {pkg.passingScore} / 1.000
                </span>
                {pkg.hasPaidOption && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800">
                    Berbayar: Rp{Number(pkg.paidPrice || 10000).toLocaleString('id-ID')}
                  </span>
                )}
              </div>

              {/* Quick Switches */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => adminTogglePackageLock(pkg.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                    pkg.isLocked
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {pkg.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  <span>{pkg.isLocked ? 'Coming Soon (Kunci)' : 'Aktif (Dibuka)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => adminToggleDiscussion(pkg.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                    pkg.discussionPublished
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {pkg.discussionPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Pembahasan: {pkg.discussionPublished ? 'Publik' : 'Dikunci'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => adminToggleRanking(pkg.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                    pkg.rankingPublished
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {pkg.rankingPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Ranking: {pkg.rankingPublished ? 'Tampil' : 'Sembunyi'}</span>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => openEdit(pkg)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Lengkap & Poster Syarat</span>
              </button>
              <button
                type="button"
                onClick={() => adminDeletePackage(pkg.id)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.name}` : 'Tambah Paket Tryout / Simulasi Baru'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kategori Menu</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              >
                <option value="tryout">Paket Tryout</option>
                <option value="simulasi">Paket Simulasi</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nama Paket</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Contoh: TRYOUT 6 UMPTKIN 2027"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Deskripsi Paket</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Jumlah Soal</label>
              <input
                type="number"
                value={form.questionCount}
                onChange={(e) => setForm({ ...form, questionCount: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Durasi (Menit)</label>
              <input
                type="number"
                value={form.durationMinutes}
                onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Skor Lulus (0–1.000)</label>
              <input
                type="number"
                min={0}
                max={1000}
                value={form.passingScore}
                onChange={(e) => setForm({ ...form, passingScore: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kode Akses Ujian</label>
              <input
                type="text"
                value={form.accessCode}
                onChange={(e) => setForm({ ...form, accessCode: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-mono"
              />
            </div>
          </div>

          {/* WA Free & Poster Syarat (Revisi A.1) */}
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
            <label className="flex items-center gap-2 font-extrabold text-emerald-900">
              <input
                type="checkbox"
                checked={form.hasFreeOption}
                onChange={(e) => setForm({ ...form, hasFreeOption: e.target.checked })}
              />
              <span>Aktifkan Jalur Gratis via WhatsApp (Langsung Muncul Poster Syarat)</span>
            </label>
            {form.hasFreeOption && (
              <>
                <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700">
                      Gambar Poster Syarat Khusus (Opsional — jika kosong otomatis tampil Poster Resmi)
                    </span>
                    {form.requirementPosterUrl && (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, requirementPosterUrl: '' })}
                        className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Hapus Poster
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Gambar Poster Syarat</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePosterUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      value={
                        form.requirementPosterUrl?.startsWith('data:')
                          ? ''
                          : form.requirementPosterUrl || ''
                      }
                      onChange={(e) =>
                        setForm({ ...form, requirementPosterUrl: e.target.value })
                      }
                      placeholder="Atau tempel URL gambar poster..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"
                    />
                  </div>
                  {form.requirementPosterUrl && (
                    <img
                      src={form.requirementPosterUrl}
                      alt="Poster Syarat"
                      className="max-h-36 rounded-lg object-contain mx-auto border border-slate-100"
                    />
                  )}
                </div>

                <textarea
                  rows={2}
                  value={form.freeRequirements}
                  onChange={(e) => setForm({ ...form, freeRequirements: e.target.value })}
                  placeholder="Tulis rincian syarat pendaftaran gratis..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-200"
                />
                <input
                  type="text"
                  value={form.freeWaMessage}
                  onChange={(e) => setForm({ ...form, freeWaMessage: e.target.value })}
                  placeholder="Pesan otomatis WhatsApp jalur Gratis..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-200"
                />
              </>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2.5">
            <label className="flex items-center gap-2 font-extrabold text-amber-950">
              <input
                type="checkbox"
                checked={form.hasPaidOption}
                onChange={(e) => setForm({ ...form, hasPaidOption: e.target.checked })}
              />
              <span>Aktifkan Jalur Berbayar via WhatsApp (Tanpa Syarat)</span>
            </label>
            {form.hasPaidOption && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="number"
                  value={form.paidPrice}
                  onChange={(e) => setForm({ ...form, paidPrice: Number(e.target.value) })}
                  placeholder="Harga (mis. 10000)"
                  className="px-3 py-2 rounded-xl bg-white border border-amber-200 font-bold"
                />
                <input
                  type="text"
                  value={form.paidWaMessage}
                  onChange={(e) => setForm({ ...form, paidWaMessage: e.target.value })}
                  placeholder="Pesan otomatis WhatsApp jalur Berbayar..."
                  className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-amber-200"
                />
              </div>
            )}
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold">
              <input
                type="checkbox"
                checked={form.isLocked}
                onChange={(e) => setForm({ ...form, isLocked: e.target.checked })}
              />
              <span>Kunci Paket (Coming Soon)</span>
            </label>
            <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold">
              <input
                type="checkbox"
                checked={form.allowDirectDemo}
                onChange={(e) => setForm({ ...form, allowDirectDemo: e.target.checked })}
              />
              <span>Izinkan Mulai Langsung Tanpa Kode</span>
            </label>
            <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold">
              <input
                type="checkbox"
                checked={form.discussionPublished}
                onChange={(e) => setForm({ ...form, discussionPublished: e.target.checked })}
              />
              <span>Publikasikan Pembahasan</span>
            </label>
            <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold">
              <input
                type="checkbox"
                checked={form.rankingPublished}
                onChange={(e) => setForm({ ...form, rankingPublished: e.target.checked })}
              />
              <span>Tampilkan Ranking Nasional</span>
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer"
            >
              Simpan Paket
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
