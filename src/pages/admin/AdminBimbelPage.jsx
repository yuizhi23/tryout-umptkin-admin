import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit3, Trash2, CalendarDays, Upload, X } from 'lucide-react';

const EMPTY_BIMBEL = {
  title: '',
  dateLabel: '',
  timeLabel: '19.30 WIB – Selesai (Live Zoom)',
  type: 'gratis',
  price: 0,
  badge: '',
  status: 'Aktif',
  mentor: 'Kak Lenny Agustin, S. Pd. & Tim Mentor PTKIN',
  topic: '',
  hasRequirement: true,
  requirementPosterUrl: '',
  requirements:
    'Follow IG @info.umptkin, share poster ke 3 grup WA belajar, lalu kirim bukti ke WA Admin.',
  waMessage: ''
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

export const AdminBimbelPage = () => {
  const { bimbelPackages, adminAddBimbel, adminUpdateBimbel, adminDeleteBimbel, showToast } =
    useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_BIMBEL);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_BIMBEL);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...EMPTY_BIMBEL, ...item });
    setModalOpen(true);
  };

  const handlePosterUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uri = await readPosterImage(file);
      setForm((prev) => ({ ...prev, requirementPosterUrl: uri }));
      showToast('Poster syarat bimbel berhasil diunggah!', 'success');
    } catch {
      showToast('Gagal membaca file gambar poster.', 'error');
    }
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) adminUpdateBimbel(form);
    else adminAddBimbel(form);
    setModalOpen(false);
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Kelola Jadwal Paket Bimbel</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tambahkan jadwal Bimbel Gratis (lengkap dengan Poster Syarat yang langsung tampil) maupun Berbayar 10K secara bertahap.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Jadwal Bimbel Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {bimbelPackages.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    b.type === 'gratis'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {b.type === 'gratis'
                    ? 'Gratis'
                    : `Berbayar Rp${Number(b.price).toLocaleString('id-ID')}`}
                </span>
                <span className="text-[11px] font-bold text-slate-500">{b.status}</span>
              </div>

              <h3 className="text-base font-black text-slate-900">{b.title}</h3>
              <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 mt-1.5">
                <CalendarDays className="w-3.5 h-3.5" />
                <span>{b.dateLabel}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">{b.topic}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => openEdit(b)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit & Poster
              </button>
              <button
                type="button"
                onClick={() => adminDeleteBimbel(b.id)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Jadwal Bimbel & Poster Syarat' : 'Tambah Jadwal Bimbel Baru'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Judul Sesi / Paket Bimbel</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Bimbel Gratis UMPTKIN — 1 Februari"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Tanggal Pelaksanaan</label>
              <input
                type="text"
                required
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="Contoh: 1 Februari 2027"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Jam / Media</label>
              <input
                type="text"
                value={form.timeLabel}
                onChange={(e) => setForm({ ...form, timeLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Tipe Bimbel</label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({
                    ...form,
                    type: e.target.value,
                    price: e.target.value === 'gratis' ? 0 : form.price || 10000,
                    hasRequirement: e.target.value === 'gratis'
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              >
                <option value="gratis">Gratis</option>
                <option value="berbayar">Berbayar</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Harga (Rp)</label>
              <input
                type="number"
                disabled={form.type === 'gratis'}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
              >
                <option value="Aktif">Aktif (Bisa Daftar)</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Topik / Materi Pembahasan</label>
            <input
              type="text"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="Contoh: Bedah Soal Bahasa Arab & Penalaran Matematika"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <label className="flex items-center gap-2 font-bold text-slate-700">
            <input
              type="checkbox"
              checked={form.hasRequirement}
              onChange={(e) => setForm({ ...form, hasRequirement: e.target.checked })}
            />
            <span>Langsung Tampilkan Poster Syarat pada Kartu Bimbel</span>
          </label>

          {form.hasRequirement && (
            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-900">
                  Gambar Poster Syarat Khusus (Opsional)
                </span>
                {form.requirementPosterUrl && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, requirementPosterUrl: '' })}
                    className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Hapus
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Poster Syarat</span>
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
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-emerald-200"
                />
              </div>
              {form.requirementPosterUrl && (
                <img
                  src={form.requirementPosterUrl}
                  alt="Preview Poster"
                  className="max-h-32 mx-auto object-contain rounded-lg"
                />
              )}

              <div>
                <label className="font-bold text-slate-700 block mb-1">Isi Syarat Pendaftaran</label>
                <textarea
                  rows={2}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-200"
                />
              </div>
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">Teks Pesan WhatsApp Otomatis</label>
            <input
              type="text"
              value={form.waMessage}
              onChange={(e) => setForm({ ...form, waMessage: e.target.value })}
              placeholder="Assalamu’alaikum Kak Lenny, saya ingin daftar..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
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
              Simpan Jadwal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
