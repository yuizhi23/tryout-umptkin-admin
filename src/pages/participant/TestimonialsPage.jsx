import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  MessageSquareQuote,
  Star,
  Send,
  Sparkles,
  GraduationCap,
  ZoomIn,
  Pencil,
  Check
} from 'lucide-react';
import testimoniLolosImg from '../../assets/testimoni-lolos.jpg';
import testimoniChatImg from '../../assets/testimoni-chat.jpg';
import bimbel1000Img from '../../assets/bimbel-1000-murid.jpg';

const POSTER_GALLERY = [
  { img: bimbel1000Img, caption: 'Dipercaya 1.000+ Murid Se-Indonesia' },
  { img: testimoniLolosImg, caption: 'Bukti Kelulusan Alumni PTKIN' },
  { img: testimoniChatImg, caption: 'Kesan Pesan Peserta Bimbel & Tryout' }
];

export const TestimonialsPage = () => {
  const { testimonials, submitTestimonial, updateOwnTestimonial, currentUser } = useApp();

  const [quote, setQuote] = useState('');
  const [school, setSchool] = useState(currentUser?.originSchool || '');
  const [rating, setRating] = useState(5);

  const [zoomPoster, setZoomPoster] = useState(null);
  const [editingItem, setEditingItem] = useState(null); // { id, quote, school, rating }

  const approvedList = testimonials.filter((t) => t.approved !== false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quote.trim()) return;
    submitTestimonial({
      name: currentUser?.name || 'Peserta INFO UMPTKIN',
      school: school || currentUser?.originSchool || 'MAN / SMA',
      acceptedAt: `${currentUser?.targetPTKIN || 'PTKIN'} — ${currentUser?.targetMajor || ''}`,
      rating,
      quote: quote.trim()
    });
    setQuote('');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem || !editingItem.quote.trim()) return;
    updateOwnTestimonial(editingItem.id, {
      quote: editingItem.quote.trim(),
      school: editingItem.school.trim(),
      rating: Number(editingItem.rating || 5)
    });
    setEditingItem(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-600" />
          Menu 13 • Cerita Sukses Alumni & Pejuang Kampus Impian
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Testimoni Peserta & Alumni INFO UMPTKIN
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Ribuan siswa dari berbagai daerah telah terbantu meraih kampus impian bersama bimbingan Kak Lenny Agustin, S. Pd. Klik poster untuk memperbesar resolusi penuh.
        </p>
      </div>

      {/* Visual Proof Posters — Full Uncropped & High Clarity (Revisi A.12) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
        {POSTER_GALLERY.map((item, i) => (
          <div
            key={i}
            onClick={() => setZoomPoster(item)}
            className="group bg-white rounded-3xl p-3.5 border border-emerald-100 shadow-sm hover:shadow-md transition-all cursor-zoom-in flex flex-col"
          >
            <div className="relative rounded-2xl overflow-hidden bg-emerald-950/5 border border-slate-100 flex items-center justify-center">
              <img
                src={item.img}
                alt={item.caption}
                loading="eager"
                decoding="sync"
                className="w-full h-auto object-contain block rounded-2xl"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-bold backdrop-blur-xs">
                <ZoomIn className="w-3 h-3" />
                <span>Lihat Penuh HD</span>
              </span>
            </div>
            <p className="text-xs font-extrabold text-emerald-900 text-center mt-3 pb-0.5">
              {item.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Submit Testimonial Form (placed right above cards or clearly accessible) */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-800">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-black">Tulis Kesan & Testimoni Belajar Anda</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-semibold">
            Langsung tampil & dapat Anda Edit kapan saja
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="Asal Sekolah / Madrasah..."
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            <option value={5}>⭐⭐⭐⭐⭐ Sangat Membantu (5/5)</option>
            <option value={4}>⭐⭐⭐⭐ Membantu (4/5)</option>
          </select>
        </div>

        <textarea
          rows={3}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Ceritakan pengalamanmu mengikuti tryout atau bimbel di INFO UMPTKIN 2027..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
          required
        />

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Kirim Testimoni</span>
        </button>
      </form>

      {/* Cards Grid (with Edit button for user's own submitted testimonials - Revisi A.17) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {approvedList.map((t) => {
          const isMine = Boolean(currentUser && t.authorId && t.authorId === currentUser.id);
          return (
            <div
              key={t.id}
              className={`bg-white rounded-3xl p-6 border shadow-2xs flex flex-col justify-between space-y-4 ${
                isMine ? 'border-emerald-400 ring-2 ring-emerald-500/15' : 'border-emerald-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: Number(t.rating || 5) }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {isMine && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingItem({
                          id: t.id,
                          quote: t.quote || '',
                          school: t.school || '',
                          rating: Number(t.rating || 5)
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white border border-emerald-200 text-[11px] font-extrabold transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Edit Testimoni</span>
                    </button>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-black text-slate-900">{t.name}</p>
                    {isMine && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold">
                        Testimoni Anda
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">{t.school}</p>
                  {t.acceptedAt && (
                    <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.acceptedAt}</span>
                    </p>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold shrink-0">
                  {t.year || 'Peserta 2027'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Uncropped Poster Lightbox Modal */}
      <Modal
        isOpen={Boolean(zoomPoster)}
        onClose={() => setZoomPoster(null)}
        title={zoomPoster?.caption || 'Poster Testimoni Penuh'}
        maxWidth="max-w-3xl"
      >
        {zoomPoster && (
          <div className="text-center">
            <img
              src={zoomPoster.img}
              alt={zoomPoster.caption}
              className="max-h-[78vh] w-auto mx-auto object-contain rounded-2xl"
            />
          </div>
        )}
      </Modal>

      {/* Edit Own Testimonial Modal (Revisi A.17) */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Edit Testimoni Saya"
      >
        {editingItem && (
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Asal Sekolah / Madrasah
              </label>
              <input
                type="text"
                value={editingItem.school}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, school: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Rating Kepuasan
              </label>
              <select
                value={editingItem.rating}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, rating: Number(e.target.value) }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value={5}>⭐⭐⭐⭐⭐ Sangat Membantu (5/5)</option>
                <option value={4}>⭐⭐⭐⭐ Membantu (4/5)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Isi Testimoni Anda
              </label>
              <textarea
                rows={4}
                value={editingItem.quote}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, quote: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Perubahan</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
