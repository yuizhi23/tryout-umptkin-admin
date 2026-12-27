import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import { Plus, Edit3, Trash2, Search } from 'lucide-react';

const SUBTEST_OPTIONS = [
  'Penalaran Akademik',
  'Penalaran Matematika',
  'Literasi Membaca',
  'Literasi Ajaran Islam'
];

const EMPTY_Q = {
  packageId: 'TO-1',
  subtest: 'Penalaran Akademik',
  category: 'Umum',
  difficulty: 'Sedang',
  questionText: '',
  options: [
    { key: 'A', text: '' },
    { key: 'B', text: '' },
    { key: 'C', text: '' },
    { key: 'D', text: '' },
    { key: 'E', text: '' }
  ],
  correctKey: 'A',
  explanation: ''
};

export const AdminQuestionsPage = () => {
  const {
    questions,
    packages,
    adminAddQuestion,
    adminUpdateQuestion,
    adminDeleteQuestion
  } = useApp();

  const [pkgFilter, setPkgFilter] = useState('TO-1');
  const [subFilter, setSubFilter] = useState('Semua');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_Q);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (pkgFilter !== 'Semua' && (item.packageId || 'TO-1') !== pkgFilter) return false;
      if (subFilter !== 'Semua' && item.subtest !== subFilter) return false;
      if (!q) return true;
      return (
        item.questionText.toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q)
      );
    });
  }, [questions, pkgFilter, subFilter, query]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...EMPTY_Q,
      packageId: pkgFilter === 'Semua' ? 'TO-1' : pkgFilter,
      options: EMPTY_Q.options.map((o) => ({ ...o }))
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      ...item,
      packageId: item.packageId || 'TO-1',
      options: item.options.map((o) => ({ ...o }))
    });
    setModalOpen(true);
  };

  const handleOptionChange = (idx, text) => {
    const nextOpts = form.options.map((o, i) => (i === idx ? { ...o, text } : o));
    setForm({ ...form, options: nextOpts });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) adminUpdateQuestion(form);
    else adminAddQuestion(form);
    setModalOpen(false);
  };

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Kelola Bank Soal CBT ({questions.length} Soal)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tambah, edit, atau hapus soal dan pembahasan untuk Tryout 1–5 maupun Simulasi 1–2 (mendukung teks Arab RTL otomatis).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Soal Baru</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl p-4 border border-emerald-100 grid grid-cols-1 md:grid-cols-3 gap-3">
        <select
          value={pkgFilter}
          onChange={(e) => setPkgFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
        >
          <option value="Semua">Semua Paket Ujian</option>
          {packages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.id})
            </option>
          ))}
        </select>

        <select
          value={subFilter}
          onChange={(e) => setSubFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
        >
          <option value="Semua">Semua 4 Subtes</option>
          {SUBTEST_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari isi pertanyaan atau topik..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
          />
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filtered.map((q, idx) => (
          <div
            key={q.id}
            className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-2xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                  #{q.number || idx + 1}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 text-[11px] font-extrabold">
                  {q.packageId || 'TO-1'} • {q.subtest}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 text-[11px] font-extrabold">
                  Kunci: {q.correctKey}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(q)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => adminDeleteQuestion(q.id)}
                  className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-slate-800 font-medium whitespace-pre-line">
              <RichQuestionText text={q.questionText} />
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Soal (${editing.id})` : 'Tambah Soal CBT Baru'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Paket Ujian</label>
              <select
                value={form.packageId}
                onChange={(e) => setForm({ ...form, packageId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Subtes</label>
              <select
                value={form.subtest}
                onChange={(e) => setForm({ ...form, subtest: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
              >
                {SUBTEST_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kunci Jawaban Benar</label>
              <select
                value={form.correctKey}
                onChange={(e) => setForm({ ...form, correctKey: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-300 font-black text-emerald-900"
              >
                {['A', 'B', 'C', 'D', 'E'].map((k) => (
                  <option key={k} value={k}>
                    Pilihan {k}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Teks Pertanyaan (Bisa teks Indonesia, Inggris, maupun Arab berharakat)
            </label>
            <textarea
              rows={3}
              required
              value={form.questionText}
              onChange={(e) => setForm({ ...form, questionText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-slate-700 block">Pilihan Jawaban A – E</label>
            {form.options.map((opt, idx) => (
              <div key={opt.key} className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-black flex items-center justify-center shrink-0">
                  {opt.key}
                </span>
                <input
                  type="text"
                  required
                  value={opt.text}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  placeholder={`Isi opsi ${opt.key}...`}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Pembahasan Jawaban</label>
            <textarea
              rows={3}
              value={form.explanation}
              onChange={(e) => setForm({ ...form, explanation: e.target.value })}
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
              Simpan Soal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
