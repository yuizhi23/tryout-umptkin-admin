import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { RichQuestionText } from '../../components/common/RichQuestionText';
import {
  Plus,
  Edit3,
  Trash2,
  Search,
  Image as ImageIcon,
  Volume2,
  Upload,
  X
} from 'lucide-react';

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
  questionImage: '',
  questionAudio: '',
  options: [
    { key: 'A', text: '' },
    { key: 'B', text: '' },
    { key: 'C', text: '' },
    { key: 'D', text: '' },
    { key: 'E', text: '' }
  ],
  correctKey: 'A',
  explanation: '',
  explanationImage: '',
  explanationAudio: ''
};

// Optimize uploaded question/explanation image via Canvas so resolution stays sharp & storage stays fast
const compressImageFileToDataUri = (file, maxWidth = 1200) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(1, img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const readAudioFileToDataUri = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const AdminQuestionsPage = () => {
  const {
    questions,
    packages,
    adminAddQuestion,
    adminUpdateQuestion,
    adminDeleteQuestion,
    showToast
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
      ...EMPTY_Q,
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

  const handleImageUpload = async (e, fieldName) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uri = await compressImageFileToDataUri(file);
      setForm((prev) => ({ ...prev, [fieldName]: uri }));
      showToast('Gambar berhasil dilampirkan!', 'success');
    } catch {
      showToast('Gagal membaca file gambar.', 'error');
    }
    e.target.value = '';
  };

  const handleAudioUpload = async (e, fieldName) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      showToast('Untuk upload file audio langsung maksimal 4 MB, atau gunakan tempel Link URL MP3/Drive.', 'info');
      e.target.value = '';
      return;
    }
    try {
      const uri = await readAudioFileToDataUri(file);
      setForm((prev) => ({ ...prev, [fieldName]: uri }));
      showToast('Audio berhasil dilampirkan!', 'success');
    } catch {
      showToast('Gagal membaca file audio.', 'error');
    }
    e.target.value = '';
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
            Kelola Bank Soal CBT — Teks, Gambar & Audio ({questions.length} Soal)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Mendukung soal maupun pembahasan berbentuk <b>Teks (Indonesia/Inggris/Arab RTL)</b>, <b>Gambar (Grafik/Tabel/Rumus)</b>, serta <b>Audio Listening (MP3/WAV/URL)</b>.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-xs cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Soal (Teks / Gambar / Audio)</span>
        </button>
      </div>

      {/* Quick Guide Banner for Image & Audio Questions (Revisi B.1) */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
        <div>
          <b>Panduan Input Gambar & Audio:</b> Klik <b>Tambah Soal</b> atau <b>Edit</b> pada soal mana pun → di bagian <b>Media Soal</b> & <b>Media Pembahasan</b> Anda bisa langsung <b>Upload Gambar (JPG/PNG)</b> dan <b>Upload Audio (MP3/M4A/WAV)</b> atau menempelkan link URL media.
        </div>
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                  #{q.number || idx + 1}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 text-[11px] font-extrabold">
                  {q.packageId || 'TO-1'} • {q.subtest}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 text-[11px] font-extrabold">
                  Kunci: {q.correctKey}
                </span>
                {q.questionImage && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 text-[10px] font-bold">
                    <ImageIcon className="w-3 h-3" /> Gambar Soal
                  </span>
                )}
                {q.questionAudio && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 text-[10px] font-bold">
                    <Volume2 className="w-3 h-3" /> Audio Soal
                  </span>
                )}
                {q.explanationImage && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 text-[10px] font-bold">
                    <ImageIcon className="w-3 h-3" /> Gambar Pembahasan
                  </span>
                )}
                {q.explanationAudio && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 text-[10px] font-bold">
                    <Volume2 className="w-3 h-3" /> Audio Pembahasan
                  </span>
                )}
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

            {q.questionImage && (
              <img
                src={q.questionImage}
                alt="Gambar Soal"
                className="max-h-40 rounded-xl border border-slate-200 object-contain"
              />
            )}

            {q.questionAudio && (
              <audio controls src={q.questionAudio} className="h-9 w-full max-w-md" />
            )}

            <div className="text-xs sm:text-sm text-slate-800 font-medium whitespace-pre-line">
              <RichQuestionText text={q.questionText} />
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal with Full Image & Audio Support (Revisi B.1) */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Soal & Media (${editing.id})` : 'Tambah Soal CBT Baru (Teks / Gambar / Audio)'}
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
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

          {/* 1. PERTANYAAN + GAMBAR SOAL + AUDIO SOAL */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <p className="font-extrabold text-emerald-900">
              1. Konten Pertanyaan (Teks, Gambar Soal, & Audio Soal)
            </p>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Teks Pertanyaan (Bisa teks Indonesia, Inggris, maupun Arab berharakat)
              </label>
              <textarea
                rows={3}
                required
                value={form.questionText}
                onChange={(e) => setForm({ ...form, questionText: e.target.value })}
                placeholder="Tulis teks soal atau petunjuk gambar/audio di sini..."
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Gambar Soal */}
              <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-700 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <span>Gambar Soal (Opsional)</span>
                  </span>
                  {form.questionImage && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, questionImage: '' })}
                      className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Hapus
                    </button>
                  )}
                </div>

                <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File Gambar Soal</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'questionImage')}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  value={form.questionImage?.startsWith('data:') ? '' : form.questionImage || ''}
                  onChange={(e) => setForm({ ...form, questionImage: e.target.value })}
                  placeholder="Atau tempel URL gambar (https://...)"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                />

                {form.questionImage && (
                  <img
                    src={form.questionImage}
                    alt="Preview Gambar Soal"
                    className="max-h-32 mx-auto object-contain rounded-lg border border-slate-100"
                  />
                )}
              </div>

              {/* Audio Soal */}
              <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-700 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                    <span>Audio Soal / Listening (Opsional)</span>
                  </span>
                  {form.questionAudio && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, questionAudio: '' })}
                      className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Hapus
                    </button>
                  )}
                </div>

                <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File Audio (MP3/WAV/M4A)</span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleAudioUpload(e, 'questionAudio')}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  value={form.questionAudio?.startsWith('data:') ? '' : form.questionAudio || ''}
                  onChange={(e) => setForm({ ...form, questionAudio: e.target.value })}
                  placeholder="Atau tempel URL file audio MP3..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                />

                {form.questionAudio && (
                  <audio controls src={form.questionAudio} className="w-full h-9" />
                )}
              </div>
            </div>
          </div>

          {/* 2. PILIHAN JAWABAN */}
          <div className="space-y-2">
            <label className="font-extrabold text-slate-700 block">2. Pilihan Jawaban A – E</label>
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

          {/* 3. PEMBAHASAN + GAMBAR PEMBAHASAN + AUDIO PEMBAHASAN */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
            <p className="font-extrabold text-emerald-950">
              3. Pembahasan Jawaban (Teks, Gambar Pembahasan, & Audio Penjelasan)
            </p>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Teks Pembahasan</label>
              <textarea
                rows={3}
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                placeholder="Tulis penjelasan jawaban benar di sini..."
                className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Gambar Pembahasan */}
              <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-700 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <span>Gambar Pembahasan (Opsional)</span>
                  </span>
                  {form.explanationImage && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, explanationImage: '' })}
                      className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Hapus
                    </button>
                  )}
                </div>

                <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Gambar Pembahasan</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'explanationImage')}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  value={
                    form.explanationImage?.startsWith('data:') ? '' : form.explanationImage || ''
                  }
                  onChange={(e) => setForm({ ...form, explanationImage: e.target.value })}
                  placeholder="Atau tempel URL gambar pembahasan..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                />

                {form.explanationImage && (
                  <img
                    src={form.explanationImage}
                    alt="Preview Gambar Pembahasan"
                    className="max-h-32 mx-auto object-contain rounded-lg border border-slate-100"
                  />
                )}
              </div>

              {/* Audio Pembahasan */}
              <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-700 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                    <span>Audio Pembahasan Mentor (Opsional)</span>
                  </span>
                  {form.explanationAudio && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, explanationAudio: '' })}
                      className="text-rose-600 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Hapus
                    </button>
                  )}
                </div>

                <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Audio Pembahasan</span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleAudioUpload(e, 'explanationAudio')}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  value={
                    form.explanationAudio?.startsWith('data:') ? '' : form.explanationAudio || ''
                  }
                  onChange={(e) => setForm({ ...form, explanationAudio: e.target.value })}
                  placeholder="Atau tempel URL audio pembahasan..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                />

                {form.explanationAudio && (
                  <audio controls src={form.explanationAudio} className="w-full h-9" />
                )}
              </div>
            </div>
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
              Simpan Soal & Media
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
