import React, { useState } from 'react';
import { useApp } from './context/AppContext';

// Common & Layouts
import { ToastContainer } from './components/common/ToastContainer';
import { ParticipantLayout } from './components/participant/ParticipantLayout';
import { AdminSidebar } from './components/admin/AdminSidebar';

// Public & CBT Fullscreen Pages
import { LandingPage } from './pages/participant/LandingPage';
import { LoginPage } from './pages/participant/LoginPage';
import { RegisterPage } from './pages/participant/RegisterPage';
import { ExamPage } from './pages/participant/ExamPage';

// Authenticated Student Portal Menu Pages (16 Menus + Log Out)
import { DashboardPage } from './pages/participant/DashboardPage';
import { ExamPackagesPage } from './pages/participant/ExamPackagesPage';
import { BimbelPackagesPage } from './pages/participant/BimbelPackagesPage';
import { DiscussionPage } from './pages/participant/DiscussionPage';
import { ResultsAnalysisPage } from './pages/participant/ResultsAnalysisPage';
import { RankingPage } from './pages/participant/RankingPage';
import { StudyMaterialsPage } from './pages/participant/StudyMaterialsPage';
import { AptitudeTestPage } from './pages/participant/AptitudeTestPage';
import { CampusesDirectoryPage } from './pages/participant/CampusesDirectoryPage';
import { MajorsDirectoryPage } from './pages/participant/MajorsDirectoryPage';
import { CertificatePage } from './pages/participant/CertificatePage';
import { TestimonialsPage } from './pages/participant/TestimonialsPage';
import { WaGroupsPage } from './pages/participant/WaGroupsPage';
import { GaleriBimbelPage } from './pages/participant/GaleriBimbelPage';
import { ProfilePage } from './pages/participant/ProfilePage';

// Comprehensive Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminPackagesPage } from './pages/admin/AdminPackagesPage';
import { AdminBimbelPage } from './pages/admin/AdminBimbelPage';
import { AdminQuestionsPage } from './pages/admin/AdminQuestionsPage';
import { AdminMaterialsAndAptitudePage } from './pages/admin/AdminMaterialsAndAptitudePage';
import { AdminCampusesMajorsPage } from './pages/admin/AdminCampusesMajorsPage';
import { AdminCommunityPage } from './pages/admin/AdminCommunityPage';
import { AdminStudentsResultsPage } from './pages/admin/AdminStudentsResultsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

import { Menu, X, ArrowLeft, RefreshCw, Loader2 } from 'lucide-react';

export const App = () => {
  const {
    mode,
    isAuthLoading,
    currentPage,
    currentUser,
    participantSiteUrl,
    isAdminAuthenticated,
    siteSettings,
    goBack,
    refreshCloudData
  } = useApp();
  const [isAdminMobileOpen, setIsAdminMobileOpen] = useState(false);

  // Loading state while Supabase Auth restores session (prevents login/landing flash)
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#ECFDF5] to-[#D1FAE5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-lg mb-3">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <p className="text-sm font-black text-emerald-950">
          {siteSettings.brandName || 'INFO UMPTKIN 2027'}
        </p>
        <p className="text-xs font-semibold text-emerald-800/80 mt-1">
          Memuat Portal & Sinkronisasi Cloud...
        </p>
      </div>
    );
  }

  // ================= 1. ADMIN PORTAL BUILD =================
  if (mode === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <div className="min-h-screen bg-emerald-950">
          <AdminLoginPage />
          <ToastContainer />
        </div>
      );
    }

    const renderAdminPage = () => {
      switch (currentPage) {
        case 'admin-dashboard':
          return <AdminDashboardPage />;
        case 'admin-packages':
          return <AdminPackagesPage />;
        case 'admin-bimbel':
          return <AdminBimbelPage />;
        case 'admin-questions':
          return <AdminQuestionsPage />;
        case 'admin-materials':
          return <AdminMaterialsAndAptitudePage />;
        case 'admin-campuses':
          return <AdminCampusesMajorsPage />;
        case 'admin-community':
          return <AdminCommunityPage />;
        case 'admin-students':
          return <AdminStudentsResultsPage />;
        case 'admin-settings':
          return <AdminSettingsPage />;
        default:
          return <AdminDashboardPage />;
      }
    };

    return (
      <div className="min-h-screen bg-[#F0FDF4]/60 flex flex-col lg:flex-row antialiased">
        <div className="hidden lg:block shrink-0 sticky top-0 h-screen">
          <AdminSidebar />
        </div>

        {/* Mobile Admin Header */}
        <div className="lg:hidden bg-emerald-900 text-white p-4 flex items-center justify-between border-b border-emerald-800 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <span className="font-black text-sm tracking-tight">
              Admin {siteSettings.brandName || 'INFO UMPTKIN 2027'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={participantSiteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-emerald-100 bg-emerald-800 px-2.5 py-1.5 rounded-lg border border-emerald-700 font-bold"
            >
              Web Peserta ↗
            </a>
            <button
              type="button"
              onClick={() => setIsAdminMobileOpen(!isAdminMobileOpen)}
              className="p-1.5 rounded-lg bg-emerald-800 text-emerald-100"
            >
              {isAdminMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isAdminMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-emerald-950/65 backdrop-blur-sm"
              onClick={() => setIsAdminMobileOpen(false)}
            />
            <div className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto shadow-2xl">
              <AdminSidebar onNavigate={() => setIsAdminMobileOpen(false)} />
            </div>
          </div>
        )}

        <main className="flex-1 min-w-0 overflow-y-auto">
          {/* Top Action Strip: Back button on subpages + Sync Cloud Data button */}
          <div className="px-4 sm:px-8 pt-4 flex flex-wrap items-center justify-between gap-2">
            {currentPage !== 'admin-dashboard' ? (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold shadow-2xs transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-emerald-700" />
                <span>Kembali</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Terhubung ke Supabase Cloud</span>
              </span>
            )}

            <button
              type="button"
              onClick={refreshCloudData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold shadow-2xs transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-emerald-700" />
              <span>Sinkronkan Data Cloud</span>
            </button>
          </div>
          {renderAdminPage()}
        </main>
        <ToastContainer />
      </div>
    );
  }

  // ================= 2. PARTICIPANT PORTAL BUILD =================
  if (currentPage === 'landing') {
    return (
      <>
        <LandingPage />
        <ToastContainer />
      </>
    );
  }

  if (currentPage === 'login') {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  if (currentPage === 'register') {
    return (
      <>
        <RegisterPage />
        <ToastContainer />
      </>
    );
  }

  if (currentPage === 'exam') {
    return (
      <>
        <ExamPage />
        <ToastContainer />
      </>
    );
  }

  // Protected routes: unauthenticated visitors accessing internal pages are directed to LoginPage
  if (!currentUser) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  const renderStudentPortalPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'paket-tryout':
        return <ExamPackagesPage category="tryout" />;
      case 'paket-bimbel':
        return <BimbelPackagesPage />;
      case 'paket-simulasi':
        return <ExamPackagesPage category="simulasi" />;
      case 'pembahasan':
        return <DiscussionPage />;
      case 'hasil-analisis':
        return <ResultsAnalysisPage />;
      case 'ranking':
        return <RankingPage />;
      case 'rangkuman-materi':
        return <StudyMaterialsPage />;
      case 'tes-bakat-minat':
        return <AptitudeTestPage />;
      case 'daftar-kampus':
      case 'rekomendasi-kampus':
        return <CampusesDirectoryPage />;
      case 'daftar-jurusan':
      case 'rekomendasi-jurusan':
        return siteSettings.enableMajorsMenu !== false ? <MajorsDirectoryPage /> : <DashboardPage />;
      case 'sertifikat':
        return <CertificatePage />;
      case 'testimoni':
        return <TestimonialsPage />;
      case 'grup-whatsapp':
        return <WaGroupsPage />;
      case 'galeri-bimbel':
        return <GaleriBimbelPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <>
      <ParticipantLayout>{renderStudentPortalPage()}</ParticipantLayout>
      <ToastContainer />
    </>
  );
};
