import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit3, Trash2 } from 'lucide-react';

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
    adminDeleteAnnouncement
  } = useApp();

  const [tab, setTab] = useState('wagroups'); // wagroups | testimonials | announcements

  // WA Group Modal
  const [waModal, setWaModal] = useState(false);
  const [editingWa, setEditingWa] = useState(null);
  const [waForm, setWaForm] = useState({
    name: '',
    badge: 'Komunitas Belajar',
    membersLabel: '1.500+ Anggota',
    description: '',
    joinMode: 'wa_admin',
    directGroupUrl: 'https://chat.whatsapp.com/',
    waMessage: ''
  });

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

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Kelola Grup WhatsApp, Testimoni & Pengumuman
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Atur apakah tombol Grup WA langsung membuka link undangan grup atau diarahkan ke chat WhatsApp Admin, serta kelola testimoni dan pengumuman dashboard.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'wagroups', label: `Grup WhatsApp (${waGroups.length})` },
          { id: 'testimonials', label: `Testimoni (${testimonials.length})` },
          { id: 'announcements', label: `Pengumuman Dashboard (${announcements.length})` }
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
                  waMessage: ''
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
                      setWaForm({ ...g });
                      setWaModal(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Mode / Link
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
                setAnnForm({ title: '', date: '27 Des 2026', content: '' });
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
              Cara Gabung Peserta (Bisa pilih langsung link grup atau arahkan ke WA Admin)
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
