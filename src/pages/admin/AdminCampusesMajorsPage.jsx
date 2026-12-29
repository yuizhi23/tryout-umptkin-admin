import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit3, Trash2, Search, Eye, EyeOff } from 'lucide-react';

export const AdminCampusesMajorsPage = () => {
  const {
    campuses,
    ptnCampuses,
    ptnMajors,
    ptkinMajors,
    siteSettings,
    updateSiteSettings,
    adminAddCampus,
    adminUpdateCampus,
    adminDeleteCampus,
    adminAddMajor,
    adminDeleteMajor
  } = useApp();

  const [tab, setTab] = useState('ptn-campuses'); // ptn-campuses | ptkin-campuses | ptn-majors | ptkin-majors
  const [search, setSearch] = useState('');

  // Campus modal (PTKIN custom management)
  const [cModal, setCModal] = useState(false);
  const [editingC, setEditingC] = useState(null);
  const [cForm, setCForm] = useState({
    code: '',
    name: '',
    type: 'UIN',
    city: '',
    province: '',
    region: 'Jawa',
    accreditation: 'Unggul',
    prodiCount: 25,
    website: ''
  });

  // Major modal
  const [mModal, setMModal] = useState(false);
  const [mForm, setMForm] = useState({
    name: '',
    campusName: campuses[0]?.name || '',
    faculty: 'Tarbiyah & Ilmu Keguruan',
    cluster: 'Pendidikan',
    accreditation: 'Unggul',
    quota: 80
  });

  const q = search.trim().toLowerCase();
  const activeCampusesList = tab === 'ptn-campuses' ? ptnCampuses : campuses;
  const activeMajorsList = tab === 'ptn-majors' ? ptnMajors : ptkinMajors;

  const filteredCampuses = activeCampusesList.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.province.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q)
  );
  const filteredMajors = activeMajorsList
    .filter(
      (m) => !q || m.name.toLowerCase().includes(q) || m.campusName.toLowerCase().includes(q)
    )
    .slice(0, 60);

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Daftar Kampus ({ptnCampuses.length} PTN & {campuses.length} PTKIN) & Daftar Jurusan ({ptnMajors.length.toLocaleString('id-ID')} PTN & {ptkinMajors.length.toLocaleString('id-ID')} PTKIN)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Direktori resmi lengkap sesuai pembagian 2 kategori: PTN Umum dan PTKIN (UIN, IAIN, & STAIN).
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            updateSiteSettings({ enableMajorsMenu: siteSettings.enableMajorsMenu === false })
          }
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer w-fit ${
            siteSettings.enableMajorsMenu !== false
              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              : 'bg-slate-200 text-slate-700'
          }`}
        >
          {siteSettings.enableMajorsMenu !== false ? (
            <>
              <Eye className="w-4 h-4" />
              <span>Menu Daftar Jurusan: AKTIF</span>
            </>
          ) : (
            <>
              <EyeOff className="w-4 h-4" />
              <span>Menu Daftar Jurusan: DISEMBUNYIKAN</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('ptn-campuses')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === 'ptn-campuses'
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100'
            }`}
          >
            1. Kampus PTN ({ptnCampuses.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('ptkin-campuses')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === 'ptkin-campuses'
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100'
            }`}
          >
            2. Kampus PTKIN ({campuses.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('ptn-majors')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === 'ptn-majors'
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100'
            }`}
          >
            1. Jurusan PTN ({ptnMajors.length.toLocaleString('id-ID')})
          </button>
          <button
            type="button"
            onClick={() => setTab('ptkin-majors')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              tab === 'ptkin-majors'
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-emerald-100'
            }`}
          >
            2. Jurusan PTKIN ({ptkinMajors.length.toLocaleString('id-ID')})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kampus atau jurusan..."
              className="pl-9 pr-3 py-2 rounded-xl bg-white border border-emerald-100 text-xs"
            />
          </div>
          {tab === 'ptkin-campuses' && (
            <button
              type="button"
              onClick={() => {
                setEditingC(null);
                setCForm({
                  code: `PTK-${campuses.length + 1}`,
                  name: '',
                  type: 'UIN',
                  city: '',
                  province: '',
                  region: 'Jawa',
                  accreditation: 'Unggul',
                  prodiCount: 20,
                  website: ''
                });
                setCModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> PTKIN
            </button>
          )}
          {tab === 'ptkin-majors' && (
            <button
              type="button"
              onClick={() => setMModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Jurusan
            </button>
          )}
        </div>
      </div>

      {tab === 'ptn-campuses' || tab === 'ptkin-campuses' ? (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">Nama Kampus</th>
                  <th className="py-3 px-4">Jenis</th>
                  <th className="py-3 px-4">Kota / Provinsi</th>
                  <th className="py-3 px-4">Akreditasi</th>
                  <th className="py-3 px-4">Jml Prodi</th>
                  {tab === 'ptkin-campuses' && <th className="py-3 px-4 text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCampuses.map((c) => (
                  <tr key={c.code} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-extrabold text-slate-900">{c.name}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">{c.type}</td>
                    <td className="py-3 px-4 text-slate-600">
                      {c.city}, {c.province}
                    </td>
                    <td className="py-3 px-4 font-bold text-emerald-800">{c.accreditation}</td>
                    <td className="py-3 px-4">{c.prodiCount}</td>
                    {tab === 'ptkin-campuses' && (
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingC(c);
                            setCForm({ ...c });
                            setCModal(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 font-bold cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 inline" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adminDeleteCampus(c.code)}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
          <p className="px-4 py-2.5 text-[11px] text-slate-400 border-b border-slate-100">
            Menampilkan 60 hasil teratas dari{' '}
            <b>{activeMajorsList.length.toLocaleString('id-ID')}</b> program studi (gunakan kotak pencarian untuk memfilter).
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">Program Studi</th>
                  <th className="py-3 px-4">Kampus</th>
                  <th className="py-3 px-4">Rumpun</th>
                  <th className="py-3 px-4">Akreditasi</th>
                  {tab === 'ptkin-majors' && <th className="py-3 px-4 text-right">Hapus</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMajors.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-extrabold text-slate-900">{m.name}</td>
                    <td className="py-3 px-4 text-slate-600">{m.campusName}</td>
                    <td className="py-3 px-4 text-emerald-800 font-semibold">{m.cluster}</td>
                    <td className="py-3 px-4">{m.accreditation}</td>
                    {tab === 'ptkin-majors' && (
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => adminDeleteMajor(m.id)}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Campus */}
      <Modal
        isOpen={cModal}
        onClose={() => setCModal(false)}
        title={editingC ? 'Edit Kampus PTKIN' : 'Tambah Kampus PTKIN'}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingC) adminUpdateCampus(cForm);
            else adminAddCampus(cForm);
            setCModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Nama Kampus PTKIN"
            value={cForm.name}
            onChange={(e) => setCForm({ ...cForm, name: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={cForm.type}
              onChange={(e) => setCForm({ ...cForm, type: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            >
              <option value="UIN">UIN</option>
              <option value="IAIN">IAIN</option>
              <option value="STAIN">STAIN</option>
            </select>
            <input
              type="text"
              placeholder="Akreditasi (Unggul / Baik Sekali)"
              value={cForm.accreditation}
              onChange={(e) => setCForm({ ...cForm, accreditation: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Kota"
              value={cForm.city}
              onChange={(e) => setCForm({ ...cForm, city: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
            <input
              type="text"
              placeholder="Provinsi"
              value={cForm.province}
              onChange={(e) => setCForm({ ...cForm, province: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Jumlah Prodi"
              value={cForm.prodiCount}
              onChange={(e) => setCForm({ ...cForm, prodiCount: Number(e.target.value) })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
            <input
              type="text"
              placeholder="Website (mis. uinjkt.ac.id)"
              value={cForm.website}
              onChange={(e) => setCForm({ ...cForm, website: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCModal(false)}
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

      {/* Modal Major */}
      <Modal
        isOpen={mModal}
        onClose={() => setMModal(false)}
        title="Tambah Program Studi PTKIN Baru"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            adminAddMajor(mForm);
            setMModal(false);
          }}
          className="space-y-3 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Nama Program Studi"
            value={mForm.name}
            onChange={(e) => setMForm({ ...mForm, name: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
          />
          <select
            value={mForm.campusName}
            onChange={(e) => setMForm({ ...mForm, campusName: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
          >
            {campuses.map((c) => (
              <option key={c.code} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Rumpun (Pendidikan / Syariah & Hukum)"
              value={mForm.cluster}
              onChange={(e) => setMForm({ ...mForm, cluster: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
            <input
              type="text"
              placeholder="Akreditasi"
              value={mForm.accreditation}
              onChange={(e) => setMForm({ ...mForm, accreditation: e.target.value })}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Tambah Prodi
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
