import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit3, Trash2, Upload, Image as ImageIcon, Video } from 'lucide-react';

const compressPhotoToDataUri = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1280 / Math.max(1, img.naturalWidth));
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

export const AdminCommunityPage = () => {
  const {
    waGroups,
    adminAddWaGroup,
    adminUpdateWaGroup,
    adminDeleteWaGroup,
    testimonials,
    adminAddTestimonial,
    adminUpdateTestimonial,
    adminDeleteTestimonial,
    announcements,
    adminAddAnnouncement,
    adminUpdateAnnouncement,
    adminDeleteAnnouncement,
    galleryItems,
    adminAddGalleryItem,
    adminUpdateGalleryItem,
    adminDeleteGalleryItem,
    showToast
  } = useApp();

  const [tab, setTab] = useState('gallery'); // gallery | wagroups | testimonials | announcements

  // Gallery Modal (Revisi A.19: Foto & Video Galeri Bimbel)
  const [galModal, setGalModal] = useState(false);
  const [editingGal, setEditingGal] = useState(null);
  const [galForm, setGalForm] = useState({
    type: 'photo',
    title: '',
    category: 'Live Class Zoom',
    date: 'Januari 2027',
    mediaUrl: '',
    description: ''
  });

  // WA Group Modal (Revisi #9: Mendukung Upload/Edit Gambar Poster Grup WA)
  const [waModal, setWaModal] = useState(false);
  const [editingWa, setEditingWa] = useState(null);
  const [waForm, setWaForm] = useState({
    name: '',
    badge: 'Komunitas Belajar',
    membersLabel: '1.500+ Anggota',
    description: '',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage: '',
    posterUrl: ''
  });

  const handleWaPosterUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uri = await compressPhotoToDataUri(file);
      setWaForm((prev) => ({ ...prev, posterUrl: uri }));
      showToast('Poster grup WA berhasil diunggah!', 'success');
    } catch {
      showToast('Gagal membaca file gambar poster.', 'error');
    }
    e.target.value = '';
  };

  // Testimonial Modal
  const [tstModal, setTstModal] = useState(false);
  const [editingTst, setEditingTst] = useState(null);
  const [tstForm, setTstForm] = useState({
    name: '',
    school: '',
    acceptedAt: '',
    rating: 5,
    quote: ''
  });

  // Announcement Modal
  const [annModal, setAnnModal] = useState(false);
  const [editingAnn, setEditingAnn] = useState(null);
  const [annForm, setAnnForm] = useState({
    title: '',
    date: '',
    content: ''
  });

  const handleGalleryPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uri = await compressPhotoToDataUri(file);
      setGalForm((prev) => ({ ...prev, mediaUrl: uri }));
      showToast('Foto galeri berhasil diunggah!', 'success');
    } catch {
      showToast('Gagal membaca file foto.', 'error');
    }
    e.target.value = '';
  };

  const handleGalleryVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) {
      showToast('Untuk video berdurasi panjang (>4.5 MB), silakan tempel Link YouTube / Google Drive / MP4 di kolom URL Video.', 'info');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGalForm((prev) => ({ ...prev, mediaUrl: reader.result }));
        showToast('Klip video berhasil dilampirkan!', 'success');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Kelola Galeri Bimbel (Foto & Video), Grup WA, Testimoni & Pengumuman
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Tambahkan foto maupun video dokumentasi pada menu Galeri Bimbel, atur Grup WhatsApp, testimoni alumni, serta pengumuman aktif.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'gallery', label: `Galeri Bimbel — Foto & Video (${galleryItems.length})` },
          { id: 'wagroups', label: `Grup WhatsApp (${waGroups.length})` },
          { id: 'testimonials', label: `Testimoni (${testimonials.length})` },
          { id: 'announcements', label: `Pengumuman (${announcements.length})` }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === t.id
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 0: GALERI BIMBEL (FOTO & VIDEO) - Revisi A.19 */}
      {tab === 'gallery' && (
        <div className="space-y-4">
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditingGal(null);
                setGalForm({
                  type: 'photo',
                  title: '',
                  category: 'Live Class Zoom',
                  date: 'Januari 2027',
                  mediaUrl: '',
                  description: ''
                });
                setGalModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Foto / Video Galeri Bimbel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryItems.map((g) => (
              <div
                key={g.id}
                className="bg-white rounded-3xl p-4 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        g.type === 'video'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {g.type === 'video' ? (
                        <>
                          <Video className="w-3 h-3" /> Video
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-3 h-3" /> Foto
                        </>
                      )}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">{g.date}</span>
                  </div>

                  {g.type === 'photo' && g.mediaUrl && (
                    <img
                      src={g.mediaUrl}
                      alt={g.title}
                      className="w-full h-44 object-contain bg-slate-50 rounded-2xl border border-slate-100"
                    />
                  )}

                  <h3 className="text-sm font-black text-slate-900">{g.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{g.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGal(g);
                      setGalForm({ ...g });
                      setGalModal(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteGalleryItem(g.id)}
                    className="p-1.5 rounded-xl bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 1: WA GROUPS */}
      {tab === 'wagroups' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setEditingWa(null);
                setWaForm({
                  name: '',
                  badge: 'Komunitas Belajar',
                  membersLabel: 'Aktif',
                  description: '',
                  joinMode: 'wa_admin',
                  directGroupUrl: 'https://chat.whatsapp.com/',
                  waMessage: '',
                  posterUrl: ''
                });
                setWaModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Grup WA
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {waGroups.map((g) => (
              <div
                key={g.id}
                className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  {g.posterUrl && (
                    <img
                      src={g.posterUrl}
                      alt={`Poster ${g.name}`}
                      className="w-full max-h-44 object-contain bg-slate-50 rounded-2xl border border-slate-100 mb-3"
                    />
                  )}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      g.joinMode === 'direct_link'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    Mode: {g.joinMode === 'direct_link' ? 'Langsung Link Grup WA' : 'Arahkan ke Chat WA Admin'}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-2">{g.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{g.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingWa(g);
                      setWaForm({ posterUrl: '', ...g });
                      setWaModal(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Poster / Link
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteWaGroup(g.id)}
                    className="p-1.5 rounded-xl bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TESTIMONIALS */}
      {tab === 'testimonials' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setEditingTst(null);
                setTstForm({ name: '', school: '', acceptedAt: '', rating: 5, quote: '' });
                setTstModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Testimoni
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <p className="text-xs italic text-slate-700">“{t.quote}”</p>
                  <p className="text-xs font-black text-slate-900 mt-2">{t.name}</p>
                  <p className="text-[11px] text-emerald-700 font-bold">{t.acceptedAt}</p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTst(t);
                      setTstForm({ ...t });
                      setTstModal(true);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteTestimonial(t.id)}
                    className="p-1.5 rounded-xl bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ANNOUNCEMENTS */}
      {tab === 'announcements' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setEditingAnn(null);
                setAnnForm({ title: '', date: '29 Des 2026', content: '' });
                setAnnModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Pengumuman
            </button>
          </div>

          <div className="space-y-3">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl p-5 border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-emerald-700">{a.date}</span>
                  <h3 className="text-sm font-black text-slate-900">{a.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{a.content}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAnn(a);
                      setAnnForm({ ...a });
                      setAnnModal(true);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteAnnouncement(a.id)}
                    className="p-1.5 rounded-xl bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal Galeri Bimbel (Foto & Video) */}
      <Modal
        isOpen={galModal}
        onClose={() => setGalModal(false)}
        title={editingGal ? 'Edit Konten Galeri Bimbel' : 'Tambah Foto / Video Galeri Bimbel'}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingGal) adminUpdateGalleryItem(galForm);
            else adminAddGalleryItem(galForm);
            setGalModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Jenis Media</label>
              <select
                value={galForm.type}
                onChange={(e) => setGalForm({ ...galForm, type: e.target.value, mediaUrl: '' })}
                className="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-300 font-extrabold text-emerald-900"
              >
                <option value="photo">Foto Dokumentasi</option>
                <option value="video">Video Dokumentasi</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kategori / Label</label>
              <input
                type="text"
                value={galForm.category}
                onChange={(e) => setGalForm({ ...galForm, category: e.target.value })}
                placeholder="Live Class Zoom"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Judul Foto / Video</label>
            <input
              type="text"
              required
              value={galForm.title}
              onChange={(e) => setGalForm({ ...galForm, title: e.target.value })}
              placeholder="Contoh: Sesi Live Zoom Bedah Soal UMPTKIN Batch 1"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          {galForm.type === 'photo' ? (
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Foto dari Perangkat</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleGalleryPhotoUpload}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={galForm.mediaUrl?.startsWith('data:') ? '' : galForm.mediaUrl || ''}
                onChange={(e) => setGalForm({ ...galForm, mediaUrl: e.target.value })}
                placeholder="Atau tempel URL foto (https://...)"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200"
              />
              {galForm.mediaUrl && (
                <img
                  src={galForm.mediaUrl}
                  alt="Preview"
                  className="max-h-36 mx-auto object-contain rounded-xl"
                />
              )}
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="font-bold text-slate-700 block">
                Link Video YouTube / MP4 (Disarankan) atau Upload Klip Pendek
              </label>
              <input
                type="text"
                value={galForm.mediaUrl?.startsWith('data:') ? '' : galForm.mediaUrl || ''}
                onChange={(e) => setGalForm({ ...galForm, mediaUrl: e.target.value })}
                placeholder="Contoh: https://www.youtube.com/watch?v=... atau link .mp4"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200"
              />
              <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Atau Upload File Video MP4 Pendek (&lt;4.5 MB)</span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleGalleryVideoUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">Tanggal / Periode</label>
            <input
              type="text"
              value={galForm.date}
              onChange={(e) => setGalForm({ ...galForm, date: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Deskripsi Singkat</label>
            <textarea
              rows={2}
              value={galForm.description}
              onChange={(e) => setGalForm({ ...galForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setGalModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Simpan ke Galeri Bimbel
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal WA Group */}
      <Modal
        isOpen={waModal}
        onClose={() => setWaModal(false)}
        title={editingWa ? 'Edit Pengaturan Grup WhatsApp' : 'Tambah Grup WhatsApp'}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingWa) adminUpdateWaGroup(waForm);
            else adminAddWaGroup(waForm);
            setWaModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <div>
            <label className="font-bold text-slate-700 block mb-1">Nama Grup WhatsApp</label>
            <input
              type="text"
              required
              value={waForm.name}
              onChange={(e) => setWaForm({ ...waForm, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Cara Gabung Peserta
            </label>
            <select
              value={waForm.joinMode}
              onChange={(e) => setWaForm({ ...waForm, joinMode: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-300 font-extrabold text-emerald-900"
            >
              <option value="wa_admin">Arahkan Chat ke Nomor WhatsApp Admin</option>
              <option value="direct_link">Langsung Buka Link Undangan Grup WA (chat.whatsapp.com)</option>
            </select>
          </div>

          {waForm.joinMode === 'direct_link' ? (
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Link Undangan Grup WhatsApp
              </label>
              <input
                type="url"
                value={waForm.directGroupUrl}
                onChange={(e) => setWaForm({ ...waForm, directGroupUrl: e.target.value })}
                placeholder="https://chat.whatsapp.com/..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          ) : (
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Pesan Otomatis ke WhatsApp Admin
              </label>
              <input
                type="text"
                value={waForm.waMessage}
                onChange={(e) => setWaForm({ ...waForm, waMessage: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">Deskripsi Grup</label>
            <textarea
              rows={2}
              value={waForm.description}
              onChange={(e) => setWaForm({ ...waForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          {/* Editor Gambar Poster Grup WhatsApp (Revisi #9) */}
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                <span>Gambar Poster Grup WhatsApp</span>
              </label>
              {waForm.posterUrl && (
                <button
                  type="button"
                  onClick={() => setWaForm((prev) => ({ ...prev, posterUrl: '' }))}
                  className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Reset ke Poster Default
                </button>
              )}
            </div>

            <label className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Gambar Poster Baru (JPG / PNG)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleWaPosterUpload}
                className="hidden"
              />
            </label>

            <input
              type="text"
              value={waForm.posterUrl?.startsWith('data:') ? '' : waForm.posterUrl || ''}
              onChange={(e) => setWaForm((prev) => ({ ...prev, posterUrl: e.target.value }))}
              placeholder="Atau tempel URL gambar poster (https://...)"
              className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-200"
            />

            {waForm.posterUrl && (
              <div className="bg-white rounded-xl p-2 border border-emerald-200 text-center">
                <img
                  src={waForm.posterUrl}
                  alt="Preview Poster Grup WA"
                  className="max-h-44 mx-auto object-contain rounded-lg"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setWaModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Simpan Grup
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Testimonial */}
      <Modal
        isOpen={tstModal}
        onClose={() => setTstModal(false)}
        title={editingTst ? 'Edit Testimoni' : 'Tambah Testimoni'}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingTst) adminUpdateTestimonial(tstForm);
            else adminAddTestimonial(tstForm);
            setTstModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Nama Siswa / Alumni"
            value={tstForm.name}
            onChange={(e) => setTstForm({ ...tstForm, name: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <input
            type="text"
            placeholder="Asal Sekolah"
            value={tstForm.school}
            onChange={(e) => setTstForm({ ...tstForm, school: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <input
            type="text"
            placeholder="Kampus & Jurusan Diterima"
            value={tstForm.acceptedAt}
            onChange={(e) => setTstForm({ ...tstForm, acceptedAt: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <textarea
            rows={3}
            required
            placeholder="Isi kutipan testimoni..."
            value={tstForm.quote}
            onChange={(e) => setTstForm({ ...tstForm, quote: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setTstModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Simpan
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Announcement */}
      <Modal
        isOpen={annModal}
        onClose={() => setAnnModal(false)}
        title={editingAnn ? 'Edit Pengumuman' : 'Tambah Pengumuman Dashboard'}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingAnn) adminUpdateAnnouncement(annForm);
            else adminAddAnnouncement(annForm);
            setAnnModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Judul Pengumuman"
            value={annForm.title}
            onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <input
            type="text"
            placeholder="Tanggal (mis. 4 Jan 2027)"
            value={annForm.date}
            onChange={(e) => setAnnForm({ ...annForm, date: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <textarea
            rows={3}
            required
            placeholder="Isi pengumuman..."
            value={annForm.content}
            onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAnnModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Publikasikan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
