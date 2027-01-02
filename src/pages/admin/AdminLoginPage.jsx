import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { Shield, Lock, User, ExternalLink, KeyRound, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';

export const AdminLoginPage = () => {
  const { loginAdmin, participantSiteUrl, siteSettings } = useApp();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await loginAdmin(username, password);
    setSubmitting(false);
    if (res && !res.success) setError(res.message);
  };

  const handleQuickLogin = async () => {
    setError('');
    setSubmitting(true);
    const res = await loginAdmin('admin', 'admin123');
    setSubmitting(false);
    if (res && !res.success) setError(res.message);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-900 via-emerald-950 to-slate-950 flex flex-col justify-center py-12 px-4 sm:px-6 text-white">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="mb-5">
          <a
            href={participantSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Website Peserta ↗</span>
          </a>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl mb-4">
            <Logo size="lg" />
          </div>
          <div className="flex items-center justify-center gap-1.5 mb-1.5">
            <Shield className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-extrabold tracking-widest uppercase text-amber-300">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">Login Panel Administrator</h2>
          <p className="mt-1 text-xs text-emerald-200/80">
            Terhubung langsung dengan Cloud Database — pantau data peserta, buka akses tryout, kelola banner, poster grup WA, dan desain sertifikat
          </p>
        </div>
      </div>

      <div className="mt-7 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-emerald-900/60 border border-emerald-700/70 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-400/40 flex items-center gap-2 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-emerald-100 mb-1.5">
                Username / Email Admin
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-emerald-950/80 border border-emerald-700 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100 mb-1.5">
                Password Admin
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-emerald-950/80 border border-emerald-700 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-400"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-extrabold text-white bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 shadow-lg transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menghubungkan Cloud Admin...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Dashboard Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-emerald-800">
            <div className="bg-emerald-950/70 border border-emerald-800 rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div className="text-[11px] text-emerald-200">
                <p className="font-bold flex items-center gap-1.5 text-white">
                  <KeyRound className="w-3.5 h-3.5 text-amber-300" />
                  Kredensial Admin:
                </p>
                <p className="font-mono mt-0.5">admin / admin123</p>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={handleQuickLogin}
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-emerald-950 text-xs font-black cursor-pointer"
              >
                Masuk 1-Klik
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
