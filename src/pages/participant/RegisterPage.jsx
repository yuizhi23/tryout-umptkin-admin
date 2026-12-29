import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { SearchableSelect } from '../../components/common/SearchableSelect';
import { ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react';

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
    allCampusOptions[0]?.value || 'UIN Syarif Hidayatullah Jakarta'
  );
  const [targetMajor, setTargetMajor] = useState(
    allMajorOptions[0]?.value || 'Pendidikan Agama Islam (PAI)'
  );
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (password.length < 4) {
      setErrorMsg('Password minimal terdiri dari 4 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi password belum sama dengan password yang dibuat.');
      return;
    }
    const res = register({
      name,
      email,
      phone,
      originSchool,
      password,
      targetPTKIN,
      targetMajor
    });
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
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 hover:text-emerald-700 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sudah punya akun? Kembali ke Login</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-emerald-200 p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-2">
              <Logo size="md" />
            </div>
            <h1 className="text-xl font-black text-emerald-950">
              Buat Akun Peserta {siteSettings.brandName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Buat password akun Anda serta pilih target kampus (125 PTN / 59 PTKIN) & jurusan dengan fitur pencarian cepat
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
                  placeholder="nama@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Asal Sekolah / MA / SMA</label>
                <input
                  type="text"
                  required
                  value={originSchool}
                  onChange={(e) => setOriginSchool(e.target.value)}
                  placeholder="Contoh: MAN 1 Jakarta"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
            </div>

            {/* Password & Konfirmasi Password (Revisi #20) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Buat Password Login
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 4 karakter"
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
                <label className="font-bold text-slate-700 block mb-1">
                  Ulangi Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
            </div>

            {/* Searchable Target Kampus & Target Jurusan (Revisi #15) */}
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Target Kampus Impian (Ketik Cari dari 125 PTN & 59 PTKIN)
              </label>
              <SearchableSelect
                options={allCampusOptions}
                value={targetPTKIN}
                onChange={setTargetPTKIN}
                placeholder="Pilih atau ketik cari nama kampus..."
                searchPlaceholder="Ketik nama UIN, IAIN, STAIN, UI, UGM, ITB, Unpad..."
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
                searchPlaceholder="Ketik nama jurusan (mis. Pendidikan Agama Islam, Psikologi, Kedokteran)..."
                allowCustom
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold shadow-md cursor-pointer mt-2"
            >
              Daftar Akun & Masuk ke Portal →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
