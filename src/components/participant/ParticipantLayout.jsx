import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../common/Logo';
import { Modal } from '../common/Modal';
import { MosqueSkylineOrnament } from '../common/GrandMosqueIllustration';
import { AVATAR_HIJAB_EMERALD } from '../../data/islamicAvatars';
import {
  LayoutDashboard,
  ClipboardList,
  GraduationCap,
  MonitorPlay,
  BookOpenCheck,
  BarChart3,
  Trophy,
  BookMarked,
  Brain,
  Briefcase,
  Building2,
  Award,
  MessageSquareQuote,
  MessageCircle,
  Images,
  UserCircle,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  ChevronDown,
  Globe,
  CheckCheck
} from 'lucide-react';

export const ParticipantLayout = ({ children }) => {
  const {
    currentPage,
    navigateTo,
    currentUser,
    logout,
    siteSettings,
    announcements,
    readAnnouncementIds,
    unreadAnnouncementCount,
    markAnnouncementRead,
    markAllAnnouncementsRead
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedAnn, setSelectedAnn] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Menu Peserta sesuai revisi terbaru klien:
  // - Daftar Kampus di atas Daftar Jurusan (#6, #7, #10)
  // - Galeri Bimbel di bawah Grup WhatsApp (#19)
  const menuItems = useMemo(() => {
    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'paket-tryout', label: 'Paket Tryout', icon: ClipboardList },
      { id: 'paket-bimbel', label: 'Paket Bimbel', icon: GraduationCap },
      { id: 'paket-simulasi', label: 'Paket Simulasi', icon: MonitorPlay },
      { id: 'pembahasan', label: 'Pembahasan', icon: BookOpenCheck },
      { id: 'hasil-analisis', label: 'Hasil dan Analisis', icon: BarChart3 },
      { id: 'ranking', label: 'Ranking Nasional', icon: Trophy },
      { id: 'rangkuman-materi', label: 'Rangkuman Materi', icon: BookMarked },
      { id: 'tes-bakat-minat', label: 'Tes Bakat dan Minat', icon: Brain },
      { id: 'daftar-kampus', label: 'Daftar Kampus', icon: Building2 },
      ...(siteSettings.enableMajorsMenu !== false
        ? [{ id: 'daftar-jurusan', label: 'Daftar Jurusan', icon: Briefcase }]
        : []),
      { id: 'sertifikat', label: 'Sertifikat', icon: Award },
      { id: 'testimoni', label: 'Testimoni', icon: MessageSquareQuote },
      { id: 'grup-whatsapp', label: 'Grup WhatsApp', icon: MessageCircle },
      { id: 'galeri-bimbel', label: 'Galeri Bimbel', icon: Images },
      { id: 'profile', label: 'Profil Saya', icon: UserCircle }
    ];
  }, [siteSettings.enableMajorsMenu]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return menuItems.filter((m) => m.label.toLowerCase().includes(q));
  }, [searchQuery, menuItems]);

  const handleSelectMenu = (id) => {
    navigateTo(id);
    setMobileOpen(false);
    setSearchQuery('');
  };

  const handleOpenAnnouncement = (ann) => {
    markAnnouncementRead(ann.id);
    setSelectedAnn(ann);
    setNotifOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-gradient-to-b from-emerald-800 via-emerald-800 to-emerald-950 text-white select-none relative overflow-hidden">
      <MosqueSkylineOrnament className="absolute bottom-0 left-0 w-full text-emerald-950/60 pointer-events-none" />

      {/* Brand Header */}
      <div
        onClick={() => handleSelectMenu('dashboard')}
        className="px-5 pt-5 pb-4 border-b border-emerald-700/60 flex items-center gap-3 cursor-pointer relative z-10"
      >
        <div className="p-1.5 rounded-2xl bg-white/95 shadow-md">
          <Logo size="md" rounded="rounded-xl" />
        </div>
        <div>
          <h1 className="font-extrabold text-sm tracking-wide text-white leading-tight">
            {siteSettings.brandName || 'INFO UMPTKIN 2027'}
          </h1>
          <p className="text-[10px] text-emerald-200/90 font-medium mt-0.5">
            Portal Belajar Peserta
          </p>
        </div>
      </div>

      {/* Navigation Menus */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 relative z-10 custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectMenu(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-500/95 text-white shadow-md shadow-emerald-950/30 font-bold'
                  : 'text-emerald-100/85 hover:bg-emerald-700/60 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-200'}`} />
              <span className="truncate text-left">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Log Out */}
      <div className="p-3.5 border-t border-emerald-700/60 relative z-10 bg-emerald-950/40 backdrop-blur-xs">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            logout();
          }}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-900/90 hover:bg-rose-600 text-emerald-100 hover:text-white border border-emerald-700/70 hover:border-rose-500 text-xs font-bold transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#ECFDF5]/60 text-slate-800 antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 xl:w-64 shrink-0 sticky top-0 h-screen shadow-xl z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-68 max-w-[82vw] h-full shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 z-20 p-1.5 rounded-lg bg-emerald-900/80 text-emerald-100"
            >
              <X className="w-4 h-4" />
            </button>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-emerald-100 px-4 sm:px-6 h-16 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              aria-label="Buka Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari menu, materi, kampus, atau jurusan..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-slate-100/90 border border-transparent focus:bg-white focus:border-emerald-400 focus:outline-none text-xs text-slate-700 placeholder-slate-400 transition-all"
              />
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-emerald-100 py-1.5 z-50">
                  {searchResults.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectMenu(item.id)}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 cursor-pointer"
                      >
                        <Icon className="w-4 h-4 text-emerald-600" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Halaman Depan</span>
            </button>

            {/* Notification Bell with Unread Tracking & Clickable Items (Revisi #14) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-full hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer"
                aria-label="Pengumuman"
              >
                <Bell className="w-5 h-5" />
                {unreadAnnouncementCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-extrabold flex items-center justify-center">
                    {Math.min(9, unreadAnnouncementCount)}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-92 bg-white rounded-2xl shadow-2xl border border-emerald-100 p-3.5 z-50">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 block">
                        Pengumuman Terbaru
                      </span>
                      <span className="text-[10px] text-slate-400">
                        Klik pengumuman untuk membaca isi lengkap
                      </span>
                    </div>
                    {unreadAnnouncementCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllAnnouncementsRead}
                        className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 hover:text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-full cursor-pointer"
                      >
                        <CheckCheck className="w-3 h-3" />
                        <span>Tandai Dibaca</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {announcements.map((a) => {
                      const isUnread = !readAnnouncementIds.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => handleOpenAnnouncement(a)}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                            isUnread
                              ? 'bg-emerald-50/90 border-emerald-300 shadow-2xs'
                              : 'bg-slate-50/70 border-slate-100 hover:bg-emerald-50/40'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-extrabold text-slate-900 leading-snug">
                              {a.title}
                            </p>
                            {isUnread && (
                              <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[9px] font-black shrink-0">
                                BARU
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                            {a.content}
                          </p>
                          <span className="text-[10px] text-emerald-700 font-semibold mt-1.5 block">
                            {a.date} • Klik untuk detail →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-emerald-50 border border-slate-200/80 transition-colors cursor-pointer"
              >
                <img
                  src={currentUser?.avatar || AVATAR_HIJAB_EMERALD}
                  alt={currentUser?.name || 'Peserta'}
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-500/30"
                />
                <span className="hidden sm:block text-xs font-bold text-slate-800 max-w-[120px] truncate">
                  {currentUser?.name || 'Peserta'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileOpen && (
                <div
                  onMouseLeave={() => setProfileOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-emerald-100 py-1.5 z-50"
                >
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-800 truncate">{currentUser?.name}</p>
                    <p className="text-[10px] text-emerald-700 font-semibold truncate mt-0.5">
                      {currentUser?.targetPTKIN}
                    </p>
                  </div>
                  <div className="p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigateTo('profile');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl cursor-pointer"
                    >
                      <UserCircle className="w-4 h-4 text-emerald-600" />
                      <span>Profil Saya</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigateTo('sertifikat');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 rounded-xl cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-emerald-600" />
                      <span>Sertifikat Saya</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">{children}</main>

        <footer className="px-6 py-3.5 bg-white/80 border-t border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Logo size="xs" />
            <span className="font-extrabold text-emerald-900">
              {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">
              {siteSettings.brandSubtitle || 'Belajar, Berlatih, dan Raih Masa Depan'}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-emerald-800">
            <span>IG: {siteSettings.instagram}</span>
            <span>•</span>
            <span>YT: {siteSettings.youtube}</span>
            <span>•</span>
            <span>WA: {siteSettings.adminWhatsAppDisplay}</span>
          </div>
        </footer>
      </div>

      {/* Modal Detail Pengumuman saat Diklik (Revisi #14) */}
      <Modal
        isOpen={Boolean(selectedAnn)}
        onClose={() => setSelectedAnn(null)}
        title={selectedAnn?.title || 'Detail Pengumuman'}
      >
        {selectedAnn && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">
                {selectedAnn.category || 'Info Resmi'}
              </span>
              <span className="text-slate-400 font-semibold">{selectedAnn.date}</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedAnn.content}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedAnn(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
              >
                Tutup Pengumuman
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
