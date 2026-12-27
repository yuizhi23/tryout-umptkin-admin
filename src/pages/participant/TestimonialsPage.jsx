import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquareQuote, Star, Send, Sparkles, GraduationCap } from 'lucide-react';
import testimoniLolosImg from '../../assets/testimoni-lolos.jpg';
import testimoniChatImg from '../../assets/testimoni-chat.jpg';
import bimbel1000Img from '../../assets/bimbel-1000-murid.jpg';

export const TestimonialsPage = () => {
  const { testimonials, submitTestimonial, currentUser } = useApp();

  const [quote, setQuote] = useState('');
  const [school, setSchool] = useState(currentUser?.originSchool || '');
  const [rating, setRating] = useState(5);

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

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
          <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-600" />
          Menu 13 • Cerita Sukses Alumni & Pejuang PTKIN
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Testimoni Peserta & Alumni INFO UMPTKIN
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Ribuan siswa dari berbagai daerah telah terbantu meraih kampus PTKIN impian bersama bimbingan Kak Lenny Agustin, S. Pd.
        </p>
      </div>

      {/* Visual Proof Posters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { img: bimbel1000Img, caption: 'Dipercaya 1.000+ Murid Se-Indonesia' },
          { img: testimoniLolosImg, caption: 'Bukti Kelulusan Alumni PTKIN' },
          { img: testimoniChatImg, caption: 'Kesan Pesan Peserta Bimbel & Tryout' }
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-3 border border-emerald-100 shadow-2xs overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.caption}
              className="w-full h-56 object-cover rounded-2xl"
            />
            <p className="text-xs font-extrabold text-emerald-900 text-center mt-2.5 pb-1">
              {item.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {approvedList.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-2.5">
                {Array.from({ length: Number(t.rating || 5) }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                “{t.quote}”
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-black text-slate-900">{t.name}</p>
                <p className="text-[11px] text-slate-500">{t.school}</p>
                {t.acceptedAt && (
                  <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.acceptedAt}</span>
                  </p>
                )}
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold shrink-0">
                {t.year || 'Alumni'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Testimonial Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs space-y-4"
      >
        <div className="flex items-center gap-2 text-emerald-800">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <h3 className="text-sm font-black">Tulis Kesan & Testimoni Belajar Anda</h3>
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
    </div>
  );
};
