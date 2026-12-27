import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Download, Search } from 'lucide-react';

export const AdminStudentsResultsPage = () => {
  const { students, examHistory, transactions, exportTransactionsCSV } = useApp();
  const [tab, setTab] = useState('students'); // students | results | transactions
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  return (
    <div className="p-5 sm:p-8 space-y-6 bg-[#F0FDF4]/60 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Data Peserta, Hasil Ujian & Verifikasi Sertifikat
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pantau direktori siswa terdaftar, nilai ujian beserta kode seri sertifikat anti-penyalahgunaan, dan laporan pendaftaran.
          </p>
        </div>

        <button
          type="button"
          onClick={exportTransactionsCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer w-fit"
        >
          <Download className="w-4 h-4" />
          <span>Ekspor Laporan CSV</span>
        </button>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'students', label: `Data Peserta (${students.length})` },
            { id: 'results', label: `Hasil & Sertifikat (${examHistory.length})` },
            { id: 'transactions', label: `Pendaftaran WA (${transactions.length})` }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                tab === t.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-slate-700 border border-emerald-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama peserta..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-emerald-100 text-xs"
          />
        </div>
      </div>

      {tab === 'students' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">Nama Peserta</th>
                  <th className="py-3 px-4">Sekolah & WhatsApp</th>
                  <th className="py-3 px-4">Target Kampus & Prodi</th>
                  <th className="py-3 px-4 text-right">Rata-rata Skor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students
                  .filter((s) => !q || s.name.toLowerCase().includes(q))
                  .map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <p className="font-extrabold text-slate-900">{s.name}</p>
                        <span className="text-[11px] text-slate-400">{s.email}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        <p className="font-semibold">{s.originSchool}</p>
                        <span className="text-[11px] text-emerald-700 font-bold">{s.phone}</span>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-800">{s.targetPTKIN}</p>
                        <span className="text-[11px] text-slate-500">{s.targetMajor}</span>
                      </td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800">
                        {s.avgScore || 0}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'results' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4">Paket Ujian</th>
                  <th className="py-3 px-4">No. Seri Sertifikat</th>
                  <th className="py-3 px-4">Waktu</th>
                  <th className="py-3 px-4 text-right">Skor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examHistory
                  .filter((h) => !q || (h.studentName || '').toLowerCase().includes(q))
                  .map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <p className="font-extrabold text-slate-900">{h.studentName}</p>
                        <span className="text-[11px] text-slate-500">{h.targetPTKIN}</span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-700">{h.packageName}</td>
                      <td className="py-3 px-4 font-mono text-[11px] font-bold text-emerald-800">
                        {h.certificateSerial || '-'}
                      </td>
                      <td className="py-3 px-4 text-slate-500">{h.completedAt}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800">
                        {h.score} ({h.isPassed ? 'Lulus' : 'Belum'})
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'transactions' && (
        <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/70 text-[11px] font-extrabold uppercase text-emerald-950 border-b border-emerald-100">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Nama Peserta</th>
                  <th className="py-3 px-4">Layanan / Paket</th>
                  <th className="py-3 px-4">Jalur</th>
                  <th className="py-3 px-4 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions
                  .filter((t) => !q || t.studentName.toLowerCase().includes(q))
                  .map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono text-slate-500">{t.id}</td>
                      <td className="py-3 px-4 font-extrabold text-slate-900">{t.studentName}</td>
                      <td className="py-3 px-4 text-slate-700">{t.packageName}</td>
                      <td className="py-3 px-4 text-slate-500">{t.method}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800">
                        {t.amount === 0 ? 'Gratis' : `Rp${t.amount.toLocaleString('id-ID')}`}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
