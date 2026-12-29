import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Images, Video, Image as ImageIcon, Maximize2 } from 'lucide-react';

import bimbelZoomImg from '../../assets/bimbel-zoom.jpg';
import bimbel1000Img from '../../assets/bimbel-1000-murid.jpg';
import bimbelDapatApaImg from '../../assets/bimbel-dapat-apa.jpg';
import bimbelMateriImg from '../../assets/bimbel-materi.jpg';
import bimbelAlumniImg from '../../assets/bimbel-hero-alumni.jpg';

const ASSET_MAP = {
  'bimbel-zoom': bimbelZoomImg,
  'bimbel-1000-murid': bimbel1000Img,
  'bimbel-dapat-apa': bimbelDapatApaImg,
  'bimbel-materi': bimbelMateriImg,
  'bimbel-hero-alumni': bimbelAlumniImg
};

const toYoutubeEmbedUrl = (url = '') => {
  if (!url) return '';
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
};

export const GaleriBimbelPage = () => {
  const { galleryItems } = useApp();
  const [filter, setFilter] = useState('all'); // all | photo | video
  const [zoomItem, setZoomItem] = useState(null);

  const visible = galleryItems.filter((g) => (filter === 'all' ? true : g.type === filter));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200/70 mb-2">
            <Images className="w-3.5 h-3.5 text-emerald-600" />
            Galeri Dokumentasi Resmi Bimbel
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Galeri Foto & Video Bimbel INFO UMPTKIN
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dokumentasi kegiatan belajar Live Zoom, cuplikan video bimbingan, fasilitas kelas, dan keseruan peserta bimbel.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {[
            { id: 'all', label: 'Semua Media' },
            { id: 'photo', label: 'Foto' },
            { id: 'video', label: 'Video' }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                filter === t.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50/70 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid — Full Uncropped Images & Embedded Videos */}
      {visible.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-emerald-100 text-center text-xs text-slate-400">
          Belum ada dokumentasi pada kategori ini. Admin dapat menambahkan foto & video melalui Panel Admin.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((item) => {
            const imgSrc = item.mediaUrl || ASSET_MAP[item.assetKey] || bimbelZoomImg;
            const ytEmbed = item.type === 'video' ? toYoutubeEmbedUrl(item.mediaUrl) : '';

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 border border-emerald-100 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  {item.type === 'video' ? (
                    <div className="rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center">
                      {ytEmbed ? (
                        <iframe
                          src={ytEmbed}
                          title={item.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : item.mediaUrl ? (
                        <video
                          src={item.mediaUrl}
                          controls
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-slate-400 text-xs p-4">
                          <Video className="w-8 h-8 mx-auto mb-1 text-emerald-500" />
                          <span>Video belum dilampirkan</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      onClick={() => setZoomItem({ ...item, resolvedSrc: imgSrc })}
                      className="relative group rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 cursor-pointer"
                    >
                      {/* object-contain menjaga poster tampil 100% UTUH tanpa terpotong! */}
                      <img
                        src={imgSrc}
                        alt={item.title}
                        className="w-full max-h-96 object-contain mx-auto block"
                      />
                      <div className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-slate-900/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>
                  )}

                  <div className="pt-3 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold">
                        {item.type === 'video' ? (
                          <>
                            <Video className="w-3 h-3" /> Video
                          </>
                        ) : (
                          <>
                            <ImageIcon className="w-3 h-3" /> Foto
                          </>
                        )}
                      </span>
                      {item.date && (
                        <span className="text-[10px] text-slate-400 font-semibold">
                          • {item.date}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-black text-slate-900 leading-snug">{item.title}</h3>
                    {item.caption && (
                      <p className="text-xs text-slate-500 leading-relaxed">{item.caption}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Full Poster Modal */}
      <Modal
        isOpen={Boolean(zoomItem)}
        onClose={() => setZoomItem(null)}
        title={zoomItem?.title || 'Detail Foto Galeri'}
        maxWidth="max-w-3xl"
      >
        {zoomItem && (
          <div className="space-y-3 text-center">
            <img
              src={zoomItem.resolvedSrc}
              alt={zoomItem.title}
              className="max-h-[75vh] w-auto mx-auto rounded-2xl object-contain"
            />
            {zoomItem.caption && (
              <p className="text-xs text-slate-600">{zoomItem.caption}</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
