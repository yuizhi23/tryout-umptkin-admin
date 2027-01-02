import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { CampusSkylineOrnament } from '../../components/common/NationalCampusIllustration';
import { Mail, Lock, ArrowLeft, UserPlus, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';

export const LoginPage = () => {
  const { login, navigateTo, siteSettings } = useApp();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    const res = await login(identifier, password);
    setSubmitting(false);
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white border border-emerald-200 text-xs font-extrabold text-emerald-900 mb-4 shadow-2xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-emerald-200 overflow-hidden relative">
          <div className="px-6 sm:px-7 pt-8 pb-7 text-center space-y-5 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
              <Logo size="lg" />
            </div>

            <div>
              <h1 className="text-xl font-black text-emerald-950 tracking-tight">
                {siteSettings.brandName || 'INFO UMPTKIN 2027'}
              </h1>
              <p className="text-sm font-bold text-emerald-700 mt-0.5">Login Akun Peserta</p>
              <p className="text-[11px] text-slate-500 mt-1">
                Akun tersinkronisasi otomatis di semua HP & Laptop. Masukkan Email/No. WhatsApp dan Password Anda.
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
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? 'Memverifikasi Akun...' : 'Masuk ke Portal Peserta'}</span>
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

          <CampusSkylineOrnament className="w-full h-14 text-emerald-700/20 block" />
        </div>
      </div>
    </div>
  );
};
