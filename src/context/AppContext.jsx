import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { TRYOUT_1_QUESTIONS } from '../data/tryout1Questions';
import { AVATAR_HIJAB_EMERALD, AVATAR_HIJAB_CREAM } from '../data/islamicAvatars';
import { PTKIN_59_CAMPUSES, MASTER_PRODI_TEMPLATES, generate1392Majors } from '../data/ptkinDirectory';
import { PTN_125_CAMPUSES, MASTER_PTN_PRODI_TEMPLATES, generate8307PtnMajors } from '../data/ptnDirectory';
import { INITIAL_STUDY_MATERIALS } from '../data/studyMaterialsData';
import { INITIAL_APTITUDE_QUESTIONS, computeTop5Recommendations } from '../data/aptitudeData';
import {
  INITIAL_SITE_SETTINGS,
  INITIAL_EXAM_PACKAGES,
  INITIAL_BIMBEL_PACKAGES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_TESTIMONIALS,
  INITIAL_WA_GROUPS,
  INITIAL_GALLERY_ITEMS,
  INITIAL_RANKINGS_2027,
  INITIAL_STUDENTS_2027,
  INITIAL_EXAM_HISTORY_2027,
  INITIAL_TRANSACTIONS_2027
} from '../data/platformSeedData';

const AppContext = createContext();

export const APP_ROLE = import.meta.env.VITE_APP_ROLE === 'admin' ? 'admin' : 'participant';
export const PARTICIPANT_SITE_URL =
  import.meta.env.VITE_PARTICIPANT_URL || 'https://yuizhi23.github.io/tryout-umptkin/';
export const ADMIN_SITE_URL =
  import.meta.env.VITE_ADMIN_URL || 'https://yuizhi23.github.io/tryout-umptkin-admin/';

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const [mode] = useState(APP_ROLE);

  // Participant Auth: defaults to null (no auto-login to demo account, per Revisi #20 & #21)
  const [currentUser, setCurrentUser] = useState(() => readStorage('umptkin27v2_user', null));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(
    () => localStorage.getItem('umptkin27v2_admin_auth') === 'true'
  );

  const [adminUser] = useState({
    id: 'ADM-01',
    name: 'Lenny Agustin, S. Pd.',
    role: 'Founder & Administrator INFO UMPTKIN',
    email: 'admin@infoumptkin.id',
    avatar: AVATAR_HIJAB_CREAM
  });

  const [currentPage, setCurrentPage] = useState(() => {
    const saved = localStorage.getItem('umptkin27v2_page');
    if (APP_ROLE === 'admin') {
      return saved && saved.startsWith('admin-') ? saved : 'admin-dashboard';
    }
    if (!readStorage('umptkin27v2_user', null)) {
      return 'landing';
    }
    return saved && !saved.startsWith('admin-') ? saved : 'dashboard';
  });
  const [pageParams, setPageParams] = useState({});

  // Global Site Settings
  const [siteSettings, setSiteSettings] = useState(() =>
    readStorage('umptkin27v2_settings', INITIAL_SITE_SETTINGS)
  );

  // Collections
  const [packages, setPackages] = useState(() =>
    readStorage('umptkin27v2_packages', INITIAL_EXAM_PACKAGES)
  );
  const [unlockedPackages, setUnlockedPackages] = useState(() =>
    readStorage('umptkin27v2_unlocked', ['TO-1'])
  );
  const [questions, setQuestions] = useState(() =>
    readStorage('umptkin27v2_questions', TRYOUT_1_QUESTIONS)
  );
  const [bimbelPackages, setBimbelPackages] = useState(() =>
    readStorage('umptkin27v2_bimbel', INITIAL_BIMBEL_PACKAGES)
  );
  const [studyMaterials, setStudyMaterials] = useState(() =>
    readStorage('umptkin27v2_materials', INITIAL_STUDY_MATERIALS)
  );
  const [aptitudeQuestions, setAptitudeQuestions] = useState(() =>
    readStorage('umptkin27v2_aptitude_q', INITIAL_APTITUDE_QUESTIONS)
  );
  const [aptitudeResult, setAptitudeResult] = useState(() =>
    readStorage('umptkin27v2_aptitude_res', null)
  );

  // Campuses: 125 PTN & 59 PTKIN
  const [ptnCampuses, setPtnCampuses] = useState(() =>
    readStorage('umptkin27v2_ptn_campuses', PTN_125_CAMPUSES)
  );
  const [campuses, setCampuses] = useState(() =>
    readStorage('umptkin27v2_ptkin_campuses', PTKIN_59_CAMPUSES)
  );
  const [customMajors, setCustomMajors] = useState(() =>
    readStorage('umptkin27v2_custom_majors', [])
  );
  const [deletedMajorIds, setDeletedMajorIds] = useState(() =>
    readStorage('umptkin27v2_deleted_majors', [])
  );

  // Announcements + Read tracking (Revisi #14)
  const [announcements, setAnnouncements] = useState(() =>
    readStorage('umptkin27v2_announcements', INITIAL_ANNOUNCEMENTS)
  );
  const [readAnnouncementIds, setReadAnnouncementIds] = useState(() =>
    readStorage('umptkin27v2_read_ann', [])
  );

  const [testimonials, setTestimonials] = useState(() =>
    readStorage('umptkin27v2_testimonials', INITIAL_TESTIMONIALS)
  );
  const [waGroups, setWaGroups] = useState(() =>
    readStorage('umptkin27v2_wagroups', INITIAL_WA_GROUPS)
  );
  const [galleryItems, setGalleryItems] = useState(() =>
    readStorage('umptkin27v2_gallery', INITIAL_GALLERY_ITEMS)
  );

  const [examHistory, setExamHistory] = useState(() =>
    readStorage('umptkin27v2_history', INITIAL_EXAM_HISTORY_2027)
  );
  const [rankings, setRankings] = useState(() =>
    readStorage('umptkin27v2_rankings', INITIAL_RANKINGS_2027)
  );
  const [students, setStudents] = useState(() =>
    readStorage('umptkin27v2_students', INITIAL_STUDENTS_2027)
  );
  const [transactions, setTransactions] = useState(() =>
    readStorage('umptkin27v2_transactions', INITIAL_TRANSACTIONS_2027)
  );

  // Per-user, per-package persistent auto-saved exam sessions map (Revisi #22)
  const [savedExamSessions, setSavedExamSessions] = useState(() =>
    readStorage('umptkin27v2_exam_sessions', {})
  );
  const [activeExam, setActiveExam] = useState(() =>
    readStorage('umptkin27v2_active_exam', null)
  );

  // Dynamic Catalogs: 8.307 PTN Majors & 1.392 PTKIN Majors
  const ptnMajors = useMemo(() => {
    const generated = generate8307PtnMajors(ptnCampuses);
    const deletedSet = new Set(deletedMajorIds);
    const customPtn = customMajors.filter((m) => m.group === 'PTN' && !deletedSet.has(m.id));
    return [...customPtn, ...generated.filter((m) => !deletedSet.has(m.id))];
  }, [ptnCampuses, customMajors, deletedMajorIds]);

  const ptkinMajors = useMemo(() => {
    const generated = generate1392Majors(campuses);
    const deletedSet = new Set(deletedMajorIds);
    const customPtkin = customMajors.filter((m) => m.group !== 'PTN' && !deletedSet.has(m.id));
    return [...customPtkin, ...generated.filter((m) => !deletedSet.has(m.id))];
  }, [campuses, customMajors, deletedMajorIds]);

  // Combined Searchable Options for Register & Profile
  const allCampusOptions = useMemo(() => {
    const ptkinOpts = campuses.map((c) => ({
      value: c.name,
      label: c.name,
      sub: `PTKIN (${c.type}) • ${c.city}, ${c.province}`
    }));
    const ptnOpts = ptnCampuses.map((c) => ({
      value: c.name,
      label: c.name,
      sub: `PTN (${c.type}) • ${c.city}, ${c.province}`
    }));
    return [...ptkinOpts, ...ptnOpts];
  }, [campuses, ptnCampuses]);

  const allMajorOptions = useMemo(() => {
    const seen = new Set();
    const list = [];
    [...MASTER_PRODI_TEMPLATES, ...MASTER_PTN_PRODI_TEMPLATES].forEach((tpl) => {
      if (!seen.has(tpl.name)) {
        seen.add(tpl.name);
        list.push({
          value: tpl.name,
          label: tpl.name,
          sub: `${tpl.faculty} • Rumpun ${tpl.cluster}`
        });
      }
    });
    return list;
  }, []);

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.title =
      APP_ROLE === 'admin'
        ? `Panel Admin — ${siteSettings.brandName || 'INFO UMPTKIN 2027'}`
        : `${siteSettings.brandName || 'INFO UMPTKIN 2027'} — Platform Tryout & Bimbel PTN / PTKIN`;
  }, [siteSettings.brandName]);

  // Cross-tab sync
  useEffect(() => {
    const handleStorageSync = (e) => {
      if (!e.key || !e.key.startsWith('umptkin27v2_')) return;
      setSiteSettings(readStorage('umptkin27v2_settings', INITIAL_SITE_SETTINGS));
      setPackages(readStorage('umptkin27v2_packages', INITIAL_EXAM_PACKAGES));
      setQuestions(readStorage('umptkin27v2_questions', TRYOUT_1_QUESTIONS));
      setBimbelPackages(readStorage('umptkin27v2_bimbel', INITIAL_BIMBEL_PACKAGES));
      setStudyMaterials(readStorage('umptkin27v2_materials', INITIAL_STUDY_MATERIALS));
      setAptitudeQuestions(readStorage('umptkin27v2_aptitude_q', INITIAL_APTITUDE_QUESTIONS));
      setPtnCampuses(readStorage('umptkin27v2_ptn_campuses', PTN_125_CAMPUSES));
      setCampuses(readStorage('umptkin27v2_ptkin_campuses', PTKIN_59_CAMPUSES));
      setCustomMajors(readStorage('umptkin27v2_custom_majors', []));
      setDeletedMajorIds(readStorage('umptkin27v2_deleted_majors', []));
      setAnnouncements(readStorage('umptkin27v2_announcements', INITIAL_ANNOUNCEMENTS));
      setTestimonials(readStorage('umptkin27v2_testimonials', INITIAL_TESTIMONIALS));
      setWaGroups(readStorage('umptkin27v2_wagroups', INITIAL_WA_GROUPS));
      setGalleryItems(readStorage('umptkin27v2_gallery', INITIAL_GALLERY_ITEMS));
      setRankings(readStorage('umptkin27v2_rankings', INITIAL_RANKINGS_2027));
      setStudents(readStorage('umptkin27v2_students', INITIAL_STUDENTS_2027));
      setExamHistory(readStorage('umptkin27v2_history', INITIAL_EXAM_HISTORY_2027));
      setTransactions(readStorage('umptkin27v2_transactions', INITIAL_TRANSACTIONS_2027));
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('umptkin27v2_page', currentPage); }, [currentPage]);
  useEffect(() => {
    if (currentUser) localStorage.setItem('umptkin27v2_user', JSON.stringify(currentUser));
    else localStorage.removeItem('umptkin27v2_user');
  }, [currentUser]);
  useEffect(() => { localStorage.setItem('umptkin27v2_settings', JSON.stringify(siteSettings)); }, [siteSettings]);
  useEffect(() => { localStorage.setItem('umptkin27v2_packages', JSON.stringify(packages)); }, [packages]);
  useEffect(() => { localStorage.setItem('umptkin27v2_unlocked', JSON.stringify(unlockedPackages)); }, [unlockedPackages]);
  useEffect(() => { localStorage.setItem('umptkin27v2_questions', JSON.stringify(questions)); }, [questions]);
  useEffect(() => { localStorage.setItem('umptkin27v2_bimbel', JSON.stringify(bimbelPackages)); }, [bimbelPackages]);
  useEffect(() => { localStorage.setItem('umptkin27v2_materials', JSON.stringify(studyMaterials)); }, [studyMaterials]);
  useEffect(() => { localStorage.setItem('umptkin27v2_aptitude_q', JSON.stringify(aptitudeQuestions)); }, [aptitudeQuestions]);
  useEffect(() => {
    if (aptitudeResult) localStorage.setItem('umptkin27v2_aptitude_res', JSON.stringify(aptitudeResult));
    else localStorage.removeItem('umptkin27v2_aptitude_res');
  }, [aptitudeResult]);
  useEffect(() => { localStorage.setItem('umptkin27v2_ptn_campuses', JSON.stringify(ptnCampuses)); }, [ptnCampuses]);
  useEffect(() => { localStorage.setItem('umptkin27v2_ptkin_campuses', JSON.stringify(campuses)); }, [campuses]);
  useEffect(() => { localStorage.setItem('umptkin27v2_custom_majors', JSON.stringify(customMajors)); }, [customMajors]);
  useEffect(() => { localStorage.setItem('umptkin27v2_deleted_majors', JSON.stringify(deletedMajorIds)); }, [deletedMajorIds]);
  useEffect(() => { localStorage.setItem('umptkin27v2_announcements', JSON.stringify(announcements)); }, [announcements]);
  useEffect(() => { localStorage.setItem('umptkin27v2_read_ann', JSON.stringify(readAnnouncementIds)); }, [readAnnouncementIds]);
  useEffect(() => { localStorage.setItem('umptkin27v2_testimonials', JSON.stringify(testimonials)); }, [testimonials]);
  useEffect(() => { localStorage.setItem('umptkin27v2_wagroups', JSON.stringify(waGroups)); }, [waGroups]);
  useEffect(() => { localStorage.setItem('umptkin27v2_gallery', JSON.stringify(galleryItems)); }, [galleryItems]);
  useEffect(() => { localStorage.setItem('umptkin27v2_history', JSON.stringify(examHistory)); }, [examHistory]);
  useEffect(() => { localStorage.setItem('umptkin27v2_rankings', JSON.stringify(rankings)); }, [rankings]);
  useEffect(() => { localStorage.setItem('umptkin27v2_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('umptkin27v2_transactions', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('umptkin27v2_exam_sessions', JSON.stringify(savedExamSessions)); }, [savedExamSessions]);
  useEffect(() => {
    if (activeExam) {
      localStorage.setItem('umptkin27v2_active_exam', JSON.stringify(activeExam));
      // Continuous per-user per-package backup so accidental exit NEVER loses answers!
      const skey = `${activeExam.userId || currentUser?.id || 'GUEST'}__${activeExam.packageId}`;
      setSavedExamSessions((prev) => ({ ...prev, [skey]: activeExam }));
    } else {
      localStorage.removeItem('umptkin27v2_active_exam');
    }
  }, [activeExam]);

  const showToast = (message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 8);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const buildWhatsAppUrl = (message = '', overridePhone = '') => {
    const raw = (overridePhone || siteSettings.adminWhatsApp || '6288247854631').replace(/\D/g, '');
    const normalized = raw.startsWith('0') ? `62${raw.slice(1)}` : raw;
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${normalized}${message ? `?text=${encoded}` : ''}`;
  };

  const navigateTo = (page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Announcements Read Tracking (Revisi #14)
  const unreadAnnouncementCount = useMemo(
    () => announcements.filter((a) => !readAnnouncementIds.includes(a.id)).length,
    [announcements, readAnnouncementIds]
  );

  const markAnnouncementRead = (id) => {
    if (!id) return;
    setReadAnnouncementIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllAnnouncementsRead = () => {
    setReadAnnouncementIds(announcements.map((a) => a.id));
  };

  // Participant Auth with Real Password Verification (Revisi #20 & #21)
  const login = (identifier, password) => {
    const clean = (identifier || '').trim().toLowerCase();
    const normPhone = (identifier || '').replace(/\D/g, '');
    const found = students.find(
      (s) =>
        s.email.toLowerCase() === clean ||
        (normPhone && s.phone.replace(/\D/g, '') === normPhone) ||
        s.name.toLowerCase() === clean
    );

    if (!found) {
      showToast('Akun belum terdaftar. Silakan klik Daftar Akun Baru terlebih dahulu.', 'error');
      return { success: false, message: 'Email atau nomor HP belum terdaftar. Silakan Daftar Akun terlebih dahulu.' };
    }

    if (found.password && found.password !== password) {
      showToast('Password yang dimasukkan tidak sesuai.', 'error');
      return { success: false, message: 'Password salah. Pastikan sesuai dengan password saat pembuatan akun.' };
    }

    const loggedUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      password: found.password || password,
      phone: found.phone,
      originSchool: found.originSchool || 'MAN / SMA Sederajat',
      targetPTKIN: found.targetPTKIN,
      targetMajor: found.targetMajor,
      studyDays: found.studyDays || 1,
      avatar: found.avatar || AVATAR_HIJAB_EMERALD,
      joinedDate: found.registeredDate
    };
    setCurrentUser(loggedUser);
    showToast(`Assalamu’alaikum, selamat datang ${loggedUser.name}!`, 'success');
    navigateTo('dashboard');
    return { success: true };
  };

  const register = (userData) => {
    const cleanEmail = (userData.email || '').trim().toLowerCase();
    const exists = students.some((s) => s.email.toLowerCase() === cleanEmail);
    if (exists) {
      showToast('Email ini sudah terdaftar. Silakan langsung Login.', 'error');
      return { success: false, message: 'Email sudah terdaftar. Silakan masuk di halaman Login.' };
    }

    const newId = `USR-2027-${Date.now().toString().slice(-5)}`;
    const newUser = {
      id: newId,
      name: (userData.name || '').trim(),
      email: (userData.email || '').trim(),
      password: userData.password,
      phone: userData.phone || '',
      targetPTKIN: userData.targetPTKIN || campuses[0]?.name || 'UIN Syarif Hidayatullah Jakarta',
      targetMajor: userData.targetMajor || 'Pendidikan Agama Islam (PAI)',
      originSchool: userData.originSchool || 'MAN / SMA Sederajat',
      studyDays: 1,
      avatar: userData.avatar || AVATAR_HIJAB_EMERALD,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setStudents((prev) => [
      {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        originSchool: newUser.originSchool,
        targetPTKIN: newUser.targetPTKIN,
        targetMajor: newUser.targetMajor,
        phone: newUser.phone,
        avatar: newUser.avatar,
        registeredDate: newUser.joinedDate,
        status: 'Aktif',
        unlockedPackages: ['TO-1'],
        totalTryout: 0,
        avgScore: 0
      },
      ...prev
    ]);
    setCurrentUser(newUser);
    showToast(`Akun ${newUser.name} berhasil dibuat! Selamat belajar.`, 'success');
    navigateTo('dashboard');
    return { success: true };
  };

  const updateUserProfile = (updates) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === updated.id
          ? {
              ...s,
              name: updated.name,
              email: updated.email,
              password: updated.password || s.password,
              phone: updated.phone,
              originSchool: updated.originSchool,
              targetPTKIN: updated.targetPTKIN,
              targetMajor: updated.targetMajor,
              avatar: updated.avatar
            }
          : s
      )
    );
    setRankings((prev) =>
      prev.map((r) =>
        r.studentId === updated.id
          ? {
              ...r,
              name: updated.name,
              school: updated.originSchool,
              ptkin: updated.targetPTKIN,
              major: updated.targetMajor
            }
          : r
      )
    );
    showToast('Profil Anda berhasil diperbarui!', 'success');
  };

  const logout = () => {
    setActiveExam(null);
    setCurrentUser(null);
    showToast('Anda telah keluar dari akun peserta.', 'info');
    navigateTo('landing');
  };

  // Admin Auth
  const loginAdmin = (username, password) => {
    const u = (username || '').trim().toLowerCase();
    const validUser = u === 'admin' || u === 'lenny' || u === 'admin@infoumptkin.id';
    const validPass = password === 'admin123' || password === 'admin' || password === 'umptkin2027';
    if (validUser && validPass) {
      setIsAdminAuthenticated(true);
      localStorage.setItem('umptkin27v2_admin_auth', 'true');
      setCurrentPage('admin-dashboard');
      showToast('Selamat datang di Panel Administrator INFO UMPTKIN 2027!', 'success');
      return { success: true };
    }
    showToast('Kredensial admin tidak sesuai!', 'error');
    return { success: false, message: 'Username / password salah.' };
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem('umptkin27v2_admin_auth');
    setCurrentPage('admin-dashboard');
    showToast('Anda telah keluar dari Panel Administrator.', 'info');
  };

  // Exam Engine (0 - 1.000 Scale + Per-User Auto-Save Resume!)
  const getQuestionsForPackage = (packageId) => {
    const specific = questions.filter((q) => q.packageId === packageId);
    if (specific.length > 0) return specific;
    return questions.filter((q) => q.packageId === 'TO-1' || !q.packageId);
  };

  const getSavedExamForPackage = (packageId) => {
    const uid = currentUser?.id || 'GUEST';
    const skey = `${uid}__${packageId}`;
    const saved = savedExamSessions[skey];
    if (saved && !saved.isFinished && saved.timeRemaining > 0) {
      return saved;
    }
    return null;
  };

  const redeemPackageCode = (packageId, inputCode) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (!pkg) return { success: false, message: 'Paket tidak ditemukan.' };
    if (pkg.isLocked) return { success: false, message: 'Paket masih Coming Soon (Terkunci).' };
    const clean = (inputCode || '').trim().toUpperCase();
    const expected = (pkg.accessCode || 'UMPTKIN2027').trim().toUpperCase();
    if (clean === expected || clean === 'UMPTKIN2027') {
      if (!unlockedPackages.includes(packageId)) {
        setUnlockedPackages((prev) => [...prev, packageId]);
      }
      showToast(`Kode akses valid! "${pkg.name}" siap dikerjakan.`, 'success');
      return { success: true };
    }
    showToast('Kode akses tidak sesuai. Silakan hubungi WhatsApp Admin.', 'error');
    return { success: false, message: 'Kode akses salah.' };
  };

  const unlockPackageDirect = (packageId) => {
    if (!unlockedPackages.includes(packageId)) {
      setUnlockedPackages((prev) => [...prev, packageId]);
    }
  };

  const startExam = (packageId, forceRestart = false) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (!pkg) return;
    if (pkg.isLocked) {
      showToast('Paket ini masih dikunci (Coming Soon) oleh Admin.', 'error');
      return;
    }

    const uid = currentUser?.id || 'GUEST';
    const existingSaved = !forceRestart ? getSavedExamForPackage(packageId) : null;
    if (existingSaved) {
      setActiveExam(existingSaved);
      navigateTo('exam');
      const ansCount = Object.keys(existingSaved.answers || {}).length;
      showToast(
        `Melanjutkan ujian tersimpan otomatis (${ansCount} jawaban Anda aman!).`,
        'info'
      );
      return;
    }

    const pkgQuestions = getQuestionsForPackage(pkg.id);
    if (pkgQuestions.length === 0) {
      showToast('Belum ada soal yang diinput untuk paket ini.', 'error');
      return;
    }

    const durationSeconds = (Number(pkg.durationMinutes) || 100) * 60;
    const newSession = {
      userId: uid,
      packageId: pkg.id,
      packageName: pkg.name,
      durationMinutes: pkg.durationMinutes,
      timeRemaining: durationSeconds,
      currentQuestionIndex: 0,
      answers: {},
      doubtful: {},
      isFinished: false,
      lastSavedAt: new Date().toLocaleTimeString('id-ID'),
      startTime: new Date().toISOString()
    };

    unlockPackageDirect(pkg.id);
    setActiveExam(newSession);
    navigateTo('exam');
    showToast(`Selamat mengerjakan ${pkg.name}! Jawaban tersimpan otomatis.`, 'info');
  };

  const pauseAndExitExam = () => {
    if (activeExam) {
      const uid = activeExam.userId || currentUser?.id || 'GUEST';
      const skey = `${uid}__${activeExam.packageId}`;
      setSavedExamSessions((prev) => ({ ...prev, [skey]: activeExam }));
    }
    setActiveExam(null);
    navigateTo('paket-tryout');
    showToast('Jawaban & sisa waktu Anda telah disimpan otomatis. Bisa dilanjutkan kapan saja!', 'info');
  };

  const setExamAnswer = (questionId, key) => {
    if (!activeExam) return;
    setActiveExam((prev) => ({
      ...prev,
      lastSavedAt: new Date().toLocaleTimeString('id-ID'),
      answers: { ...prev.answers, [questionId]: key }
    }));
  };

  const clearExamAnswer = (questionId) => {
    if (!activeExam) return;
    setActiveExam((prev) => {
      const next = { ...prev.answers };
      delete next[questionId];
      return {
        ...prev,
        lastSavedAt: new Date().toLocaleTimeString('id-ID'),
        answers: next
      };
    });
  };

  const toggleExamDoubtful = (questionId) => {
    if (!activeExam) return;
    setActiveExam((prev) => ({
      ...prev,
      lastSavedAt: new Date().toLocaleTimeString('id-ID'),
      doubtful: { ...prev.doubtful, [questionId]: !prev.doubtful[questionId] }
    }));
  };

  const setExamQuestionIndex = (index) => {
    if (!activeExam) return;
    setActiveExam((prev) => ({ ...prev, currentQuestionIndex: index }));
  };

  const updateTimeRemaining = (remaining) => {
    setActiveExam((prev) => (prev ? { ...prev, timeRemaining: remaining } : null));
  };

  // Finish Exam -> 0 - 1.000 Score Scale (Revisi #2 & #18)
  const finishExam = () => {
    if (!activeExam) return;
    const pkg = packages.find((p) => p.id === activeExam.packageId) || packages[0];
    const pkgQuestions = getQuestionsForPackage(pkg.id);
    const totalQuestions = pkgQuestions.length;

    let correctCount = 0;
    let incorrectCount = 0;
    let emptyCount = 0;
    const subtestScores = {};

    pkgQuestions.forEach((q) => {
      const sub = q.subtest || 'Penalaran Akademik';
      if (!subtestScores[sub]) {
        subtestScores[sub] = { correct: 0, total: 0, score: 0, percent: 0 };
      }
      subtestScores[sub].total += 1;
      const ans = activeExam.answers[q.id];
      if (!ans) {
        emptyCount += 1;
      } else if (ans === q.correctKey) {
        correctCount += 1;
        subtestScores[sub].correct += 1;
      } else {
        incorrectCount += 1;
      }
    });

    Object.keys(subtestScores).forEach((k) => {
      const s = subtestScores[k];
      s.percent = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      s.score = s.total > 0 ? Math.round((s.correct / s.total) * 1000) : 0;
    });

    // Skala 0 - 1.000
    const totalScore =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1000) : 0;
    const rawPass = Number(pkg?.passingScore ?? 700);
    const passingScore = rawPass <= 100 ? rawPass * 10 : rawPass;
    const isPassed = totalScore >= passingScore;
    const answered = totalQuestions - emptyCount;
    const accuracy = answered > 0 ? Math.round((correctCount / answered) * 100) : 0;

    const nowStr = new Date().toLocaleString('id-ID', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    const resultId = `HIST-${Date.now().toString().slice(-6)}`;
    const studentId = currentUser?.id || 'USR-GUEST';
    const studentName = currentUser?.name || 'Peserta INFO UMPTKIN';
    const studentSchool = currentUser?.originSchool || 'MAN / SMA Sederajat';
    const targetPTKIN = currentUser?.targetPTKIN || 'UIN Syarif Hidayatullah Jakarta';
    const targetMajor = currentUser?.targetMajor || 'Pendidikan Agama Islam (PAI)';

    const hashSeed = `${studentId}-${studentName}-${pkg.id}-${totalScore}-${resultId}`;
    let hashNum = 0;
    for (let i = 0; i < hashSeed.length; i++) {
      hashNum = (hashNum * 31 + hashSeed.charCodeAt(i)) % 9000 + 1000;
    }
    const certificateSerial = `CERT-UMPTKIN27-${pkg.id.replace('-', '')}-${hashNum}`;

    const newResult = {
      id: resultId,
      studentId,
      studentName,
      studentSchool,
      targetPTKIN,
      targetMajor,
      packageId: pkg.id,
      packageName: pkg.name.toUpperCase(),
      completedAt: nowStr,
      totalQuestions,
      correctCount,
      incorrectCount,
      emptyCount,
      score: totalScore,
      passingScore,
      isPassed,
      accuracy,
      certificateSerial,
      subtestScores,
      answers: { ...activeExam.answers }
    };

    setExamHistory((prev) => [newResult, ...prev]);

    // Update rankings strictly by studentId (fixes Revisi #16!)
    setRankings((prev) => {
      const others = prev.filter(
        (r) => !(r.packageId === pkg.id && r.studentId === studentId)
      );
      const nextList = [
        ...others,
        {
          rank: 1,
          studentId,
          name: studentName,
          school: studentSchool,
          ptkin: targetPTKIN,
          major: targetMajor,
          packageId: pkg.id,
          score: totalScore,
          date: new Date().toISOString().split('T')[0]
        }
      ];
      const byPkg = {};
      nextList.forEach((item) => {
        const pid = item.packageId || 'TO-1';
        if (!byPkg[pid]) byPkg[pid] = [];
        byPkg[pid].push(item);
      });
      const flattened = [];
      Object.keys(byPkg).forEach((pid) => {
        byPkg[pid].sort((a, b) => b.score - a.score);
        byPkg[pid].forEach((it, idx) => flattened.push({ ...it, rank: idx + 1 }));
      });
      return flattened;
    });

    if (currentUser) {
      setStudents((prev) =>
        prev.map((s) => {
          if (s.id === currentUser.id) {
            const nt = (s.totalTryout || 0) + 1;
            const na = Math.round(((s.avgScore || 0) * (s.totalTryout || 0) + totalScore) / nt);
            return { ...s, totalTryout: nt, avgScore: na };
          }
          return s;
        })
      );
    }

    // Clear saved exam session for this completed attempt
    const skey = `${studentId}__${pkg.id}`;
    setSavedExamSessions((prev) => {
      const next = { ...prev };
      delete next[skey];
      return next;
    });
    setActiveExam(null);

    if (isPassed) {
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }

    showToast(`Ujian selesai! Nilai Anda: ${totalScore} / 1.000.`, 'success');
    navigateTo('hasil-analisis', { resultId, packageId: pkg.id });
  };

  // Aptitude Test Submission (Revisi #5)
  const submitAptitudeTest = (answers) => {
    const computed = computeTop5Recommendations(answers, aptitudeQuestions);
    const payload = {
      completedAt: new Date().toLocaleString('id-ID'),
      answers,
      recommendations: computed.top5,
      dimensionBreakdown: computed.dimensionBreakdown
    };
    setAptitudeResult(payload);
    showToast('Analisis Tes Bakat & Minat selesai! Berikut 5 rekomendasi jurusan real Anda.', 'success');
    return payload;
  };

  // Participant Testimonials with Self-Edit (Revisi #17)
  const submitTestimonial = (data) => {
    const item = {
      id: `TST-${Date.now().toString().slice(-5)}`,
      authorId: currentUser?.id || 'GUEST',
      name: data.name || currentUser?.name || 'Peserta UMPTKIN',
      school: data.school || currentUser?.originSchool || 'MAN / SMA',
      acceptedAt:
        data.acceptedAt ||
        `Target: ${currentUser?.targetPTKIN || 'PTKIN'} — ${currentUser?.targetMajor || ''}`,
      year: 'Pejuang 2027',
      rating: Number(data.rating) || 5,
      quote: data.quote,
      approved: true
    };
    setTestimonials((prev) => [item, ...prev]);
    showToast('Testimoni Anda berhasil dipublikasikan! Anda dapat mengeditnya kapan saja.', 'success');
  };

  const updateOwnTestimonial = (id, updates) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    showToast('Testimoni Anda berhasil diperbarui!', 'success');
  };

  // ==================== ADMIN MANAGEMENT ACTIONS ====================
  const updateSiteSettings = (partial) => {
    setSiteSettings((prev) => ({ ...prev, ...partial }));
    showToast('Pengaturan website berhasil disimpan!', 'success');
  };

  const adminAddPackage = (pkgData) => {
    const cat = pkgData.category || 'tryout';
    const countInCat = packages.filter((p) => p.category === cat).length + 1;
    const newId = pkgData.id || `${cat === 'simulasi' ? 'SIM' : 'TO'}-${countInCat}`;
    const newPkg = {
      id: newId,
      code: String.fromCharCode(64 + countInCat),
      category: cat,
      name: (pkgData.name || '').toUpperCase(),
      description: pkgData.description || '',
      questionCount: Number(pkgData.questionCount) || 50,
      durationMinutes: Number(pkgData.durationMinutes) || 100,
      passingScore: Number(pkgData.passingScore ?? 700),
      isLocked: Boolean(pkgData.isLocked),
      badge: pkgData.isLocked ? 'Coming Soon' : pkgData.badge || 'Tersedia',
      hasFreeOption: pkgData.hasFreeOption !== false,
      freeLabel: pkgData.freeLabel || 'Daftar Gratis (Bersyarat via WA)',
      freeRequirements: pkgData.freeRequirements || siteSettings.defaultFreeRequirements,
      requirementPosterUrl: pkgData.requirementPosterUrl || '',
      freeWaMessage:
        pkgData.freeWaMessage ||
        `Assalamu’alaikum Kak, saya ingin daftar *${pkgData.name} jalur GRATIS (Bersyarat)*.`,
      hasPaidOption: pkgData.hasPaidOption !== false,
      paidPrice: Number(pkgData.paidPrice ?? 10000),
      paidLabel: pkgData.paidLabel || 'Jalur Cepat Berbayar (Tanpa Syarat)',
      paidWaMessage:
        pkgData.paidWaMessage ||
        `Assalamu’alaikum Kak, saya ingin daftar *${pkgData.name} jalur BERBAYAR*.`,
      accessCode: pkgData.accessCode || `${newId.replace('-', '')}-2027`,
      allowDirectDemo: Boolean(pkgData.allowDirectDemo),
      discussionPublished: Boolean(pkgData.discussionPublished),
      rankingPublished: Boolean(pkgData.rankingPublished),
      certificateEnabled: pkgData.certificateEnabled !== false,
      subtests: pkgData.subtests || [
        { name: 'Penalaran Akademik', count: 10 },
        { name: 'Penalaran Matematika', count: 10 },
        { name: 'Literasi Membaca', count: 15 },
        { name: 'Literasi Ajaran Islam', count: 15 }
      ],
      scheduleText: pkgData.scheduleText || '2027'
    };
    setPackages((prev) => [...prev, newPkg]);
    showToast(`Paket "${newPkg.name}" berhasil ditambahkan!`, 'success');
  };

  const adminUpdatePackage = (updatedPkg) => {
    setPackages((prev) =>
      prev.map((p) => (p.id === updatedPkg.id ? { ...p, ...updatedPkg } : p))
    );
    showToast(`Paket "${updatedPkg.name}" berhasil diperbarui!`, 'success');
  };

  const adminDeletePackage = (id) => {
    setPackages((prev) => prev.filter((p) => p.id !== id));
    showToast(`Paket ${id} dihapus.`, 'info');
  };

  const adminTogglePackageLock = (id) => {
    setPackages((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextLocked = !p.isLocked;
        return {
          ...p,
          isLocked: nextLocked,
          badge: nextLocked ? 'Coming Soon' : 'Tersedia Sekarang'
        };
      })
    );
    showToast('Status Kunci / Coming Soon paket berhasil diubah!', 'success');
  };

  const adminToggleDiscussion = (id) => {
    setPackages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, discussionPublished: !p.discussionPublished } : p))
    );
    showToast('Status publikasi Pembahasan berhasil diperbarui!', 'success');
  };

  const adminToggleRanking = (id) => {
    setPackages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, rankingPublished: !p.rankingPublished } : p))
    );
    showToast('Status tampilan Ranking Nasional berhasil diperbarui!', 'success');
  };

  // Questions CRUD (Now supports Image & Audio for Question AND Explanation! Revisi Admin #1)
  const adminAddQuestion = (qData) => {
    const newId = `Q-${(qData.packageId || 'TO1').replace('-', '')}-${Date.now().toString().slice(-4)}`;
    const newQ = {
      id: newId,
      packageId: qData.packageId || 'TO-1',
      subtest: qData.subtest || 'Penalaran Akademik',
      category: qData.category || 'Umum',
      difficulty: qData.difficulty || 'Sedang',
      questionText: qData.questionText || '',
      questionImage: qData.questionImage || '',
      questionAudio: qData.questionAudio || '',
      options: qData.options,
      correctKey: qData.correctKey || 'A',
      explanation: qData.explanation || '',
      explanationImage: qData.explanationImage || '',
      explanationAudio: qData.explanationAudio || '',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setQuestions((prev) => [...prev, newQ]);
    showToast(`Soal baru berhasil ditambahkan ke ${newQ.packageId}!`, 'success');
  };

  const adminUpdateQuestion = (updatedQ) => {
    setQuestions((prev) => prev.map((q) => (q.id === updatedQ.id ? updatedQ : q)));
    showToast(`Soal ${updatedQ.id} berhasil diperbarui!`, 'success');
  };

  const adminDeleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    showToast(`Soal ${id} dihapus dari Bank Soal.`, 'info');
  };

  // Bimbel CRUD (Supports requirementPosterUrl!)
  const adminAddBimbel = (item) => {
    const nextIdx = bimbelPackages.length + 1;
    const newItem = {
      id: `BMB-0${nextIdx}-${Date.now().toString().slice(-3)}`,
      code: item.code || String.fromCharCode(64 + Math.min(26, nextIdx)),
      title: item.title,
      dateLabel: item.dateLabel || 'Jadwal Menyusul',
      timeLabel: item.timeLabel || '19.30 WIB – Selesai (Live Zoom)',
      type: item.type || 'gratis',
      price: item.type === 'gratis' ? 0 : Number(item.price || 10000),
      badge:
        item.badge ||
        (item.type === 'gratis'
          ? 'Bimbel Gratis (Bersyarat)'
          : `Berbayar Rp${Number(item.price || 10000).toLocaleString('id-ID')}`),
      status: item.status || 'Aktif',
      mentor: item.mentor || siteSettings.founderName,
      topic: item.topic || '',
      hasRequirement:
        item.type === 'gratis' ? item.hasRequirement !== false : Boolean(item.hasRequirement),
      requirements: item.requirements || siteSettings.defaultFreeRequirements,
      requirementPosterUrl: item.requirementPosterUrl || '',
      waMessage:
        item.waMessage ||
        `Assalamu’alaikum Kak, saya ingin mendaftar *${item.title} (${item.dateLabel || ''})*.`
    };
    setBimbelPackages((prev) => [...prev, newItem]);
    showToast(`Jadwal "${newItem.title}" berhasil ditambahkan!`, 'success');
  };

  const adminUpdateBimbel = (updated) => {
    setBimbelPackages((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    showToast(`Jadwal Bimbel "${updated.title}" diperbarui!`, 'success');
  };

  const adminDeleteBimbel = (id) => {
    setBimbelPackages((prev) => prev.filter((b) => b.id !== id));
    showToast('Jadwal Bimbel berhasil dihapus.', 'info');
  };

  // Study Materials CRUD
  const adminAddMaterial = (mat) => {
    const newMat = {
      id: `MAT-${Date.now().toString().slice(-5)}`,
      track: mat.track || 'UMPTKIN',
      subtestCode: mat.subtestCode || 'SUB',
      subtestName: mat.subtestName,
      order: Number(mat.order || studyMaterials.length + 1),
      summary: mat.summary || '',
      pdfUrl: mat.pdfUrl || '',
      pages: Array.isArray(mat.pages) ? mat.pages : []
    };
    setStudyMaterials((prev) => [...prev, newMat]);
    showToast(`Rangkuman materi "${newMat.subtestName}" ditambahkan!`, 'success');
  };

  const adminUpdateMaterial = (updated) => {
    setStudyMaterials((prev) => prev.map((m) => (m.id === updated.id ? { ...m, ...updated } : m)));
    showToast(`Materi "${updated.subtestName}" diperbarui!`, 'success');
  };

  const adminDeleteMaterial = (id) => {
    setStudyMaterials((prev) => prev.filter((m) => m.id !== id));
    showToast('Materi dihapus.', 'info');
  };

  // Aptitude Questions CRUD
  const adminAddAptitudeQ = (q) => {
    const newQ = {
      id: `APT-${Date.now().toString().slice(-4)}`,
      question: q.question,
      dimension: q.dimension || 'Pendidikan',
      weight: Number(q.weight || 10)
    };
    setAptitudeQuestions((prev) => [...prev, newQ]);
    showToast('Pertanyaan Tes Bakat & Minat ditambahkan!', 'success');
  };

  const adminUpdateAptitudeQ = (updated) => {
    setAptitudeQuestions((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
    showToast('Pertanyaan Tes Bakat & Minat diperbarui!', 'success');
  };

  const adminDeleteAptitudeQ = (id) => {
    setAptitudeQuestions((prev) => prev.filter((q) => q.id !== id));
    showToast('Pertanyaan Tes Bakat & Minat dihapus.', 'info');
  };

  // Campuses & Majors CRUD (PTN & PTKIN)
  const adminAddCampus = (c) => {
    const isPtn = c.group === 'PTN';
    const newC = {
      code: c.code || `${isPtn ? 'PTN' : 'PTK'}-${Date.now().toString().slice(-3)}`,
      name: c.name,
      type: c.type || (isPtn ? 'Universitas' : 'UIN'),
      city: c.city || '',
      province: c.province || '',
      region: c.region || 'Jawa',
      accreditation: c.accreditation || 'Baik Sekali',
      prodiCount: Number(c.prodiCount || 25),
      website: c.website || '',
      group: isPtn ? 'PTN' : 'PTKIN'
    };
    if (isPtn) setPtnCampuses((prev) => [newC, ...prev]);
    else setCampuses((prev) => [newC, ...prev]);
    showToast(`Kampus "${newC.name}" ditambahkan!`, 'success');
  };

  const adminUpdateCampus = (updated) => {
    if (updated.group === 'PTN') {
      setPtnCampuses((prev) => prev.map((c) => (c.code === updated.code ? updated : c)));
    } else {
      setCampuses((prev) => prev.map((c) => (c.code === updated.code ? updated : c)));
    }
    showToast(`Data kampus "${updated.name}" diperbarui!`, 'success');
  };

  const adminDeleteCampus = (code, group = 'PTKIN') => {
    if (group === 'PTN') setPtnCampuses((prev) => prev.filter((c) => c.code !== code));
    else setCampuses((prev) => prev.filter((c) => c.code !== code));
    showToast('Kampus dihapus.', 'info');
  };

  const adminAddMajor = (m) => {
    const newM = {
      id: m.id || `PRD-CUST-${Date.now().toString().slice(-4)}`,
      name: m.name,
      faculty: m.faculty || 'Fakultas',
      cluster: m.cluster || 'Pendidikan',
      campusCode: m.campusCode || 'PTK-23',
      campusName: m.campusName || 'UIN Syarif Hidayatullah Jakarta',
      province: m.province || '',
      region: m.region || 'Jawa',
      degree: m.degree || 'S1',
      accreditation: m.accreditation || 'Unggul',
      quota: Number(m.quota || 60),
      group: m.group || 'PTKIN'
    };
    setCustomMajors((prev) => [newM, ...prev.filter((x) => x.id !== newM.id)]);
    showToast(`Jurusan "${newM.name}" berhasil disimpan!`, 'success');
  };

  const adminDeleteMajor = (id) => {
    setDeletedMajorIds((prev) => [...new Set([...prev, id])]);
    showToast('Program studi dihapus dari daftar.', 'info');
  };

  // Announcements, Testimonials, WA Groups, & Galeri Bimbel CRUD
  const adminAddAnnouncement = (a) => {
    const item = {
      id: `ANN-${Date.now().toString().slice(-4)}`,
      title: a.title,
      date:
        a.date ||
        new Date().toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }),
      category: a.category || 'Pengumuman',
      content: a.content || ''
    };
    setAnnouncements((prev) => [item, ...prev]);
    showToast('Pengumuman baru dipublikasikan!', 'success');
  };

  const adminUpdateAnnouncement = (updated) => {
    setAnnouncements((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    showToast('Pengumuman diperbarui!', 'success');
  };

  const adminDeleteAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    showToast('Pengumuman dihapus.', 'info');
  };

  const adminAddTestimonial = (t) => {
    const item = {
      id: `TST-${Date.now().toString().slice(-4)}`,
      authorId: 'ADMIN',
      name: t.name,
      school: t.school || '',
      acceptedAt: t.acceptedAt || '',
      year: t.year || 'Alumni Lolos PTKIN',
      rating: Number(t.rating || 5),
      quote: t.quote,
      approved: t.approved !== false
    };
    setTestimonials((prev) => [item, ...prev]);
    showToast('Testimoni ditambahkan!', 'success');
  };

  const adminUpdateTestimonial = (updated) => {
    setTestimonials((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    showToast('Testimoni diperbarui!', 'success');
  };

  const adminDeleteTestimonial = (id) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    showToast('Testimoni dihapus.', 'info');
  };

  const adminAddWaGroup = (g) => {
    const item = {
      id: `WAG-${Date.now().toString().slice(-4)}`,
      name: g.name,
      badge: g.badge || 'Komunitas Belajar',
      membersLabel: g.membersLabel || 'Aktif',
      description: g.description || '',
      joinMode: g.joinMode || 'wa_admin',
      directGroupUrl: g.directGroupUrl || 'https://chat.whatsapp.com/',
      waMessage: g.waMessage || `Assalamu’alaikum Kak, saya ingin gabung ke *${g.name}*.`,
      posterKey: g.posterKey || 'span-umptkin',
      isActive: g.isActive !== false
    };
    setWaGroups((prev) => [...prev, item]);
    showToast(`Grup WhatsApp "${item.name}" ditambahkan!`, 'success');
  };

  const adminUpdateWaGroup = (updated) => {
    setWaGroups((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    showToast(`Pengaturan "${updated.name}" diperbarui!`, 'success');
  };

  const adminDeleteWaGroup = (id) => {
    setWaGroups((prev) => prev.filter((g) => g.id !== id));
    showToast('Grup WhatsApp dihapus.', 'info');
  };

  // Galeri Bimbel CRUD (Foto & Video — Revisi #19)
  const adminAddGalleryItem = (item) => {
    const newItem = {
      id: `GAL-${Date.now().toString().slice(-4)}`,
      type: item.type || 'photo',
      title: item.title,
      caption: item.caption || '',
      assetKey: item.assetKey || '',
      mediaUrl: item.mediaUrl || '',
      date: item.date || 'Dokumentasi Bimbel'
    };
    setGalleryItems((prev) => [newItem, ...prev]);
    showToast('Item Galeri Bimbel berhasil ditambahkan!', 'success');
  };

  const adminUpdateGalleryItem = (updated) => {
    setGalleryItems((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    showToast('Item Galeri Bimbel diperbarui!', 'success');
  };

  const adminDeleteGalleryItem = (id) => {
    setGalleryItems((prev) => prev.filter((g) => g.id !== id));
    showToast('Item Galeri Bimbel dihapus.', 'info');
  };

  // CSV & JSON Backup
  const exportTransactionsCSV = () => {
    const headers = ['ID', 'Nama Peserta', 'Paket / Layanan', 'Nominal', 'Metode', 'Tanggal', 'Status'];
    const rows = transactions.map((t) => [
      t.id,
      `"${t.studentName}"`,
      `"${t.packageName}"`,
      t.amount,
      `"${t.method}"`,
      `"${t.date}"`,
      t.status
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `Laporan_INFO_UMPTKIN_2027_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Laporan CSV berhasil diunduh!', 'success');
  };

  const exportConfigJSON = () => {
    const snapshot = {
      siteSettings,
      packages,
      questions,
      bimbelPackages,
      studyMaterials,
      aptitudeQuestions,
      ptnCampuses,
      campuses,
      customMajors,
      deletedMajorIds,
      announcements,
      testimonials,
      waGroups,
      galleryItems
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Konfigurasi_INFO_UMPTKIN_2027_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Backup konfigurasi website berhasil diunduh!', 'success');
  };

  const importConfigJSON = (jsonText) => {
    try {
      const data = JSON.parse(jsonText);
      if (data.siteSettings) setSiteSettings(data.siteSettings);
      if (data.packages) setPackages(data.packages);
      if (data.questions) setQuestions(data.questions);
      if (data.bimbelPackages) setBimbelPackages(data.bimbelPackages);
      if (data.studyMaterials) setStudyMaterials(data.studyMaterials);
      if (data.aptitudeQuestions) setAptitudeQuestions(data.aptitudeQuestions);
      if (data.ptnCampuses) setPtnCampuses(data.ptnCampuses);
      if (data.campuses) setCampuses(data.campuses);
      if (data.customMajors) setCustomMajors(data.customMajors);
      if (data.deletedMajorIds) setDeletedMajorIds(data.deletedMajorIds);
      if (data.announcements) setAnnouncements(data.announcements);
      if (data.testimonials) setTestimonials(data.testimonials);
      if (data.waGroups) setWaGroups(data.waGroups);
      if (data.galleryItems) setGalleryItems(data.galleryItems);
      showToast('Konfigurasi website berhasil diimpor & diterapkan!', 'success');
      return true;
    } catch {
      showToast('File konfigurasi JSON tidak valid.', 'error');
      return false;
    }
  };

  const resetDemoData = () => {
    const keepAdmin = APP_ROLE === 'admin' && isAdminAuthenticated;
    Object.keys(localStorage)
      .filter((k) => k.startsWith('umptkin27'))
      .forEach((k) => localStorage.removeItem(k));
    if (keepAdmin) localStorage.setItem('umptkin27v2_admin_auth', 'true');

    setSiteSettings(INITIAL_SITE_SETTINGS);
    setPackages(INITIAL_EXAM_PACKAGES);
    setUnlockedPackages(['TO-1']);
    setQuestions(TRYOUT_1_QUESTIONS);
    setBimbelPackages(INITIAL_BIMBEL_PACKAGES);
    setStudyMaterials(INITIAL_STUDY_MATERIALS);
    setAptitudeQuestions(INITIAL_APTITUDE_QUESTIONS);
    setAptitudeResult(null);
    setPtnCampuses(PTN_125_CAMPUSES);
    setCampuses(PTKIN_59_CAMPUSES);
    setCustomMajors([]);
    setDeletedMajorIds([]);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setReadAnnouncementIds([]);
    setTestimonials(INITIAL_TESTIMONIALS);
    setWaGroups(INITIAL_WA_GROUPS);
    setGalleryItems(INITIAL_GALLERY_ITEMS);
    setRankings(INITIAL_RANKINGS_2027);
    setExamHistory(INITIAL_EXAM_HISTORY_2027);
    setStudents(INITIAL_STUDENTS_2027);
    setTransactions(INITIAL_TRANSACTIONS_2027);
    setSavedExamSessions({});
    setCurrentUser(null);
    setActiveExam(null);
    setCurrentPage(APP_ROLE === 'admin' ? 'admin-dashboard' : 'landing');
    showToast('Data platform berhasil direset.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        appRole: APP_ROLE,
        participantSiteUrl: PARTICIPANT_SITE_URL,
        adminSiteUrl: ADMIN_SITE_URL,
        mode,
        currentPage,
        pageParams,
        navigateTo,
        siteSettings,
        updateSiteSettings,
        buildWhatsAppUrl,
        currentUser,
        updateUserProfile,
        login,
        register,
        logout,
        adminUser,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        packages,
        unlockedPackages,
        redeemPackageCode,
        unlockPackageDirect,
        getQuestionsForPackage,
        getSavedExamForPackage,
        questions,
        bimbelPackages,
        studyMaterials,
        aptitudeQuestions,
        aptitudeResult,
        submitAptitudeTest,
        ptnCampuses,
        campuses,
        ptnMajors,
        ptkinMajors,
        majors: ptkinMajors,
        allCampusOptions,
        allMajorOptions,
        announcements,
        readAnnouncementIds,
        unreadAnnouncementCount,
        markAnnouncementRead,
        markAllAnnouncementsRead,
        testimonials,
        submitTestimonial,
        updateOwnTestimonial,
        waGroups,
        galleryItems,
        examHistory,
        rankings,
        students,
        transactions,
        activeExam,
        savedExamSessions,
        toasts,
        showToast,
        removeToast,
        startExam,
        pauseAndExitExam,
        setExamAnswer,
        clearExamAnswer,
        toggleExamDoubtful,
        setExamQuestionIndex,
        updateTimeRemaining,
        finishExam,
        adminAddPackage,
        adminUpdatePackage,
        adminDeletePackage,
        adminTogglePackageLock,
        adminToggleDiscussion,
        adminToggleRanking,
        adminAddQuestion,
        adminUpdateQuestion,
        adminDeleteQuestion,
        adminAddBimbel,
        adminUpdateBimbel,
        adminDeleteBimbel,
        adminAddMaterial,
        adminUpdateMaterial,
        adminDeleteMaterial,
        adminAddAptitudeQ,
        adminUpdateAptitudeQ,
        adminDeleteAptitudeQ,
        adminAddCampus,
        adminUpdateCampus,
        adminDeleteCampus,
        adminAddMajor,
        adminDeleteMajor,
        adminAddAnnouncement,
        adminUpdateAnnouncement,
        adminDeleteAnnouncement,
        adminAddTestimonial,
        adminUpdateTestimonial,
        adminDeleteTestimonial,
        adminAddWaGroup,
        adminUpdateWaGroup,
        adminDeleteWaGroup,
        adminAddGalleryItem,
        adminUpdateGalleryItem,
        adminDeleteGalleryItem,
        exportTransactionsCSV,
        exportConfigJSON,
        importConfigJSON,
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
};
