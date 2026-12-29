import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { MosqueSkylineOrnament } from '../../components/common/GrandMosqueIllustration';
import { Mail, Lock, ArrowLeft, UserPlus, Eye, EyeOff, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const { login, navigateTo, siteSettings } = useApp();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = login(identifier, password);
    if (res && !res.success) {
      setErrorMsg(res.message);
    }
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

        {/* Islamic Arch Card — Tanpa Tombol Masuk Cepat Demo (Revisi #20 & #21) */}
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
              <p className="text-[11px] text-slate-500 mt-1">
                Masukkan Email/No. WhatsApp dan Password yang Anda buat saat pendaftaran akun.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2 text-left">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Email atau Nomor WhatsApp
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Contoh: zahra@gmail.com atau 0812xxxx"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Password Akun
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password akun Anda"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-700 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-md transition-all cursor-pointer"
              >
                Masuk ke Portal Peserta
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigateTo('register')}
                className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-emerald-700" />
                <span>Belum Punya Akun? Daftar Akun Baru</span>
              </button>
            </div>
          </div>

          <MosqueSkylineOrnament className="w-full h-16 text-emerald-700/25 block" />
        </div>
      </div>
    </div>
  );
};
