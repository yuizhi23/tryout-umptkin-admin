import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { SearchableSelect } from '../../components/common/SearchableSelect';
import { ArrowLeft, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';

export const RegisterPage = () => {
  const { register, allCampusOptions, allMajorOptions, navigateTo, siteSettings } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [originSchool, setOriginSchool] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [targetPTKIN, setTargetPTKIN] = useState(
    allCampusOptions[0]?.value || 'Universitas Indonesia'
  );
  const [targetMajor, setTargetMajor] = useState(
    allMajorOptions[0]?.value || 'Ilmu Hukum'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (password.length < 6) {
      setErrorMsg('Password minimal terdiri dari 6 karakter (contoh: zahra123).');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi password belum sama dengan password yang dibuat.');
      return;
    }
    setSubmitting(true);
    const res = await register({
      name,
      email,
      phone,
      originSchool,
      password,
      targetPTKIN,
      targetMajor
    });
    setSubmitting(false);
    if (res && !res.success) {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D1FAE5] via-[#ECFDF5] to-[#A7F3D0]/50 flex flex-col justify-center items-center p-4 py-8">
      <div className="w-full max-w-lg">
        <button
          type="button"
          onClick={() => navigateTo('login')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 hover:bg-white border border-emerald-200 text-xs font-extrabold text-emerald-900 mb-4 shadow-2xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Login</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-emerald-200 p-5 sm:p-8 space-y-5">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-2">
              <Logo size="md" />
            </div>
            <h1 className="text-xl font-black text-emerald-950">
              Buat Akun Peserta {siteSettings.brandName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Akun langsung tersimpan di Cloud Server sehingga dapat digunakan login di HP maupun Laptop.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Zahra Aulia"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Email Aktif</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Asal Sekolah (SMA / SMK / MA)</label>
                <input
                  type="text"
                  required
                  value={originSchool}
                  onChange={(e) => setOriginSchool(e.target.value)}
                  placeholder="Contoh: SMAN 1 / MAN 1"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Buat Password Login (Min. 6 Karakter)
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Contoh: zahra123"
                    className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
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
              <div>
                <label className="font-bold text-slate-700 block mb-1">Ulangi Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Target Kampus Impian (Ketik Cari dari 125 PTN & 59 PTKIN)
              </label>
              <SearchableSelect
                options={allCampusOptions}
                value={targetPTKIN}
                onChange={setTargetPTKIN}
                placeholder="Pilih atau ketik cari nama kampus..."
                searchPlaceholder="Ketik UI, UGM, ITB, Unpad, UIN, IAIN, STAIN..."
                allowCustom
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Target Jurusan / Program Studi (Ketik Cari Cepat)
              </label>
              <SearchableSelect
                options={allMajorOptions}
                value={targetMajor}
                onChange={setTargetMajor}
                placeholder="Pilih atau ketik cari nama jurusan..."
                searchPlaceholder="Ketik Kedokteran, Psikologi, Hukum, Informatika, PAI..."
                allowCustom
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{submitting ? 'Mendaftarkan Akun ke Cloud...' : 'Daftar Akun & Masuk ke Portal →'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
