import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { Mail, Lock, ArrowLeft, UserPlus, Sparkles } from 'lucide-react';

export const LoginPage = () => {
  const { login, navigateTo, siteSettings } = useApp();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(identifier || 'aisyah.putri@siswa.id', password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D1FAE5] via-[#ECFDF5] to-[#A7F3D0]/50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => navigateTo('landing')}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 hover:text-emerald-700 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {/* Islamic Arch Card (Matches Image 5 Top-Center) */}
        <div className="bg-white rounded-t-[3.5rem] rounded-b-3xl shadow-xl border border-emerald-200 overflow-hidden relative">
          <div className="px-7 pt-9 pb-8 text-center space-y-5 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
              <Logo size="lg" />
            </div>

            <div>
              <h1 className="text-xl font-black text-emerald-950 tracking-tight">
                {siteSettings.brandName || 'INFO UMPTKIN 2027'}
              </h1>
              <p className="text-sm font-bold text-emerald-700 mt-0.5">Login Peserta</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Email atau Nomor HP WhatsApp"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md transition-all cursor-pointer"
              >
                Masuk ke Portal Peserta
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <button
                type="button"
                onClick={() => login('Siti Aisyah Putri', 'demo')}
                className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Masuk Cepat (Akun Demo Peserta)</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('register')}
                className="w-full py-2 text-xs font-bold text-slate-600 hover:text-emerald-800 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Belum punya akun? Daftar Akun Baru</span>
              </button>
            </div>
          </div>

          {/* Mosque Silhouette Footer */}
          <svg
            viewBox="0 0 360 55"
            className="w-full h-12 text-emerald-700/20 block"
            fill="currentColor"
          >
            <path d="M0,55 L0,38 L30,38 L30,18 L36,10 L42,18 L42,38 L80,38 C85,18 115,18 120,38 L155,38 C162,8 198,8 205,38 L240,38 C245,20 275,20 280,38 L315,38 L315,16 L321,8 L327,16 L327,38 L360,38 L360,55 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
