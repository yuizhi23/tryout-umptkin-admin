import React from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../common/Logo';
import {
  LayoutDashboard,
  ClipboardList,
  GraduationCap,
  FileQuestion,
  BookMarked,
  Building2,
  MessageCircle,
  Users,
  Settings,
  RotateCcw,
  ExternalLink,
  LogOut
} from 'lucide-react';

export const AdminSidebar = ({ onNavigate }) => {
  const {
    currentPage,
    navigateTo,
    participantSiteUrl,
    resetDemoData,
    logoutAdmin,
    adminUser,
    siteSettings
  } = useApp();

  const navItems = [
    { id: 'admin-dashboard', label: 'Dashboard Admin', icon: LayoutDashboard },
    { id: 'admin-packages', label: 'Tryout & Simulasi', icon: ClipboardList },
    { id: 'admin-bimbel', label: 'Jadwal Paket Bimbel', icon: GraduationCap },
    { id: 'admin-questions', label: 'Bank Soal (Gambar/Audio)', icon: FileQuestion },
    { id: 'admin-materials', label: 'Materi PDF & Tes Minat', icon: BookMarked },
    { id: 'admin-campuses', label: 'Daftar Kampus & Jurusan', icon: Building2 },
    { id: 'admin-community', label: 'Grup, Testimoni & Galeri', icon: MessageCircle },
    { id: 'admin-students', label: 'Peserta, Hasil & CSV', icon: Users },
    { id: 'admin-settings', label: 'Pengaturan & Tanda Tangan', icon: Settings }
  ];

  const handleClick = (id) => {
    navigateTo(id);
    if (onNavigate) onNavigate();
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-emerald-900 via-emerald-900 to-emerald-950 text-emerald-100 min-h-screen flex flex-col justify-between shrink-0 border-r border-emerald-800 select-none">
      <div>
        <div className="p-5 border-b border-emerald-800/80 flex items-center gap-3">
          <div className="p-1.5 rounded-2xl bg-white/95 shadow-md">
            <Logo size="md" rounded="rounded-xl" />
          </div>
          <div className="min-w-0">
            <h2 className="font-black text-sm text-white tracking-tight truncate">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </h2>
            <p className="text-[10px] text-amber-300 font-bold">Panel Kontrol Admin</p>
          </div>
        </div>

        <div className="p-3 space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300/70 px-3 py-1 block">
            Manajemen Fitur Lengkap
          </span>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-950/30'
                    : 'text-emerald-100/80 hover:text-white hover:bg-emerald-800/70'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-300'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-emerald-800/80 space-y-2.5 bg-emerald-950/50">
        <div className="flex items-center gap-2.5 px-1">
          <img
            src={adminUser?.avatar}
            alt={adminUser?.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-400/40"
          />
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-white truncate">
              {siteSettings.founderName || adminUser?.name}
            </p>
            <p className="text-[10px] text-emerald-300 truncate">Administrator Utama</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <a
            href={participantSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold transition-colors border border-emerald-700"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Website Peserta</span>
          </a>

          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 text-[11px] font-semibold border border-emerald-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset ke Data Awal</span>
          </button>

          <button
            type="button"
            onClick={logoutAdmin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white text-xs font-bold transition-colors border border-rose-500/30 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out Admin</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
