import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MASTER_PRODI_TEMPLATES } from '../../data/ptkinDirectory';
import { Logo } from '../../components/common/Logo';
import { ArrowLeft } from 'lucide-react';

export const RegisterPage = () => {
  const { register, campuses, navigateTo, siteSettings } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [originSchool, setOriginSchool] = useState('');
  const [targetPTKIN, setTargetPTKIN] = useState(campuses[0]?.name || '');
  const [targetMajor, setTargetMajor] = useState(MASTER_PRODI_TEMPLATES[0]?.name || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    register({ name, email, phone, originSchool, targetPTKIN, targetMajor });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D1FAE5] via-[#ECFDF5] to-[#A7F3D0]/50 flex flex-col justify-center items-center p-4 py-8">
      <div className="w-full max-w-lg">
        <button
          type="button"
          onClick={() => navigateTo('login')}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 hover:text-emerald-700 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Login</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-emerald-200 p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-2">
              <Logo size="md" />
            </div>
            <h1 className="text-xl font-black text-emerald-950">
              Daftar Peserta {siteSettings.brandName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Lengkapi data diri dan kampus PTKIN impianmu
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap sesuai ijazah"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nomor WhatsApp</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Asal Sekolah / MA / SMA</label>
                <input
                  type="text"
                  required
                  value={originSchool}
                  onChange={(e) => setOriginSchool(e.target.value)}
                  placeholder="MAN 1 ..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Target Kampus PTKIN (59 PTKIN)</label>
              <select
                value={targetPTKIN}
                onChange={(e) => setTargetPTKIN(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold focus:outline-none focus:border-emerald-500"
              >
                {campuses.map((c) => (
                  <option key={c.code} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Target Program Studi</label>
              <select
                value={targetMajor}
                onChange={(e) => setTargetMajor(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold focus:outline-none focus:border-emerald-500"
              >
                {MASTER_PRODI_TEMPLATES.map((m, idx) => (
                  <option key={idx} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold shadow-md cursor-pointer mt-2"
            >
              Daftar & Masuk ke Dashboard Peserta →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
