import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit3, Trash2 } from 'lucide-react';

const DIMENSIONS = [
  'Pendidikan',
  'Syariah & Hukum',
  'Ekonomi & Bisnis',
  'Keislaman & Humaniora',
  'Komunikasi & Sosial',
  'Sains & Teknologi',
  'Kesehatan'
];

export const AdminMaterialsAndAptitudePage = () => {
  const {
    studyMaterials,
    adminAddMaterial,
    adminUpdateMaterial,
    adminDeleteMaterial,
    aptitudeQuestions,
    adminAddAptitudeQ,
    adminUpdateAptitudeQ,
    adminDeleteAptitudeQ
  } = useApp();

  const [tab, setTab] = useState('materials'); // materials | aptitude

  // Material Modal
  const [matModal, setMatModal] = useState(false);
  const [editingMat, setEditingMat] = useState(null);
  const [matForm, setMatForm] = useState({
    track: 'UMPTKIN',
    subtestName: '',
    summary: '',
    keyPointsText: '',
    exampleQuestion: '',
    pdfUrl: ''
  });

  // Aptitude Modal
  const [aptModal, setAptModal] = useState(false);
  const [editingApt, setEditingApt] = useState(null);
  const [aptForm, setAptForm] = useState({
    question: '',
    dimension: 'Pendidikan',
    weight: 10
  });

  const openMatCreate = () => {
    setEditingMat(null);
    setMatForm({
      track: 'UMPTKIN',
      subtestName: '',
      summary: '',
      keyPointsText: '',
      exampleQuestion: '',
      pdfUrl: ''
    });
    setMatModal(true);
  };

  const openMatEdit = (m) => {
    setEditingMat(m);
    setMatForm({
      ...m,
      keyPointsText: (m.keyPoints || []).join('\n')
    });
    setMatModal(true);
  };

  const saveMaterial = (e) => {
    e.preventDefault();
    const payload = {
      ...matForm,
      keyPoints: matForm.keyPointsText
    };
    if (editingMat) adminUpdateMaterial(payload);
    else adminAddMaterial(payload);
    setMatModal(false);
  };

  const openAptCreate = () => {
    setEditingApt(null);
    setAptForm({ question: '', dimension: 'Pendidikan', weight: 10 });
    setAptModal(true);
  };

  const openAptEdit = (q) => {
    setEditingApt(q);
    setAptForm({ ...q });
    setAptModal(true);
  };

  const saveApt = (e) => {
    e.preventDefault();
    if (editingApt) adminUpdateAptitudeQ(aptForm);
    else adminAddAptitudeQ(aptForm);
    setAptModal(false);
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Kelola Rangkuman Materi & Tes Bakat Minat
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Atur modul belajar UMPTKIN (4 subtes) & SNBT-UTBK (7 subtes), serta daftar pertanyaan Tes Bakat dan Minat.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('materials')}
          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
            tab === 'materials'
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-slate-700 border border-emerald-100'
          }`}
        >
          Rangkuman Materi ({studyMaterials.length} Modul)
        </button>
        <button
          type="button"
          onClick={() => setTab('aptitude')}
          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
            tab === 'aptitude'
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-slate-700 border border-emerald-100'
          }`}
        >
          Pertanyaan Tes Bakat & Minat ({aptitudeQuestions.length} Soal)
        </button>
      </div>

      {tab === 'materials' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openMatCreate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Modul Materi
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studyMaterials.map((m) => (
              <div
                key={m.id}
                className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      m.track === 'UMPTKIN'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {m.track === 'UMPTKIN' ? 'UMPTKIN' : 'SNBT - UTBK'}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-2">{m.subtestName}</h3>
                  <p className="text-xs text-slate-500 mt-1">{m.summary}</p>
                  <p className="text-[11px] text-emerald-700 font-bold mt-2">
                    {(m.keyPoints || []).length} poin rangkuman
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openMatEdit(m)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteMaterial(m.id)}
                    className="p-1.5 rounded-xl bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openAptCreate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Pertanyaan Minat
            </button>
          </div>

          <div className="space-y-2.5">
            {aptitudeQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white rounded-2xl p-4 border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">
                    #{idx + 1} • Rumpun {q.dimension}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mt-1">{q.question}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openAptEdit(q)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-extrabold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => adminDeleteAptitudeQ(q.id)}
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

      {/* Modal Material */}
      <Modal
        isOpen={matModal}
        onClose={() => setMatModal(false)}
        title={editingMat ? 'Edit Rangkuman Materi' : 'Tambah Rangkuman Materi'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={saveMaterial} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Jalur Ujian</label>
              <select
                value={matForm.track}
                onChange={(e) => setMatForm({ ...matForm, track: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
              >
                <option value="UMPTKIN">A. UMPTKIN</option>
                <option value="SNBT">B. SNBT - UTBK</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nama Subtes</label>
              <input
                type="text"
                required
                value={matForm.subtestName}
                onChange={(e) => setMatForm({ ...matForm, subtestName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Deskripsi Singkat</label>
            <textarea
              rows={2}
              value={matForm.summary}
              onChange={(e) => setMatForm({ ...matForm, summary: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Poin Kunci / Rumus (1 baris = 1 poin)
            </label>
            <textarea
              rows={5}
              value={matForm.keyPointsText}
              onChange={(e) => setMatForm({ ...matForm, keyPointsText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Contoh Soal Singkat</label>
            <textarea
              rows={2}
              value={matForm.exampleQuestion}
              onChange={(e) => setMatForm({ ...matForm, exampleQuestion: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Link PDF / Google Drive Modul (Opsional)
            </label>
            <input
              type="text"
              value={matForm.pdfUrl || ''}
              onChange={(e) => setMatForm({ ...matForm, pdfUrl: e.target.value })}
              placeholder="https://drive.google.com/..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setMatModal(false)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Simpan Materi
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Aptitude */}
      <Modal
        isOpen={aptModal}
        onClose={() => setAptModal(false)}
        title={editingApt ? 'Edit Pertanyaan Minat' : 'Tambah Pertanyaan Tes Bakat & Minat'}
      >
        <form onSubmit={saveApt} className="space-y-3.5 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Pernyataan Kuesioner</label>
            <textarea
              rows={3}
              required
              value={aptForm.question}
              onChange={(e) => setAptForm({ ...aptForm, question: e.target.value })}
              placeholder="Contoh: Saya senang mempelajari hukum ekonomi Islam..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">Dimensi Rumpun Jurusan</label>
            <select
              value={aptForm.dimension}
              onChange={(e) => setAptForm({ ...aptForm, dimension: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            >
              {DIMENSIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAptModal(false)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
            >
              Simpan Pertanyaan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
