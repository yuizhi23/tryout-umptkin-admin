import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { supabase, invokePortalAuth } from '../lib/supabaseClient';
import { TRYOUT_1_QUESTIONS } from '../data/tryout1Questions';
import { AVATAR_HIJAB_EMERALD, AVATAR_HIJAB_CREAM } from '../data/islamicAvatars';
import { PTKIN_59_CAMPUSES, MASTER_PRODI_TEMPLATES, generate1392Majors } from '../data/ptkinDirectory';
import { PTN_125_CAMPUSES, MASTER_PTN_PRODI_TEMPLATES, generate8307PtnMajors } from '../data/ptnDirectory';
import { INITIAL_STUDY_MATERIALS } from '../data/studyMaterialsData';
import { INITIAL_APTITUDE_QUESTIONS, computeTop5Recommendations } from '../data/aptitudeData';
import {
  DEFAULT_CERTIFICATE_CONFIG,
  INITIAL_SITE_SETTINGS,
  INITIAL_EXAM_PACKAGES,
  INITIAL_BIMBEL_PACKAGES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_TESTIMONIALS,
  INITIAL_WA_GROUPS,
  INITIAL_GALLERY_ITEMS,
  INITIAL_RANKINGS_2027,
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

const writeStorage = (key, value) => {
  try {
    if (value === undefined || value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota exceeded so React never crashes when large images are cached
  }
};

const mapProfileRowToStudent = (row) => ({
  id: row.id,
  name: row.name || 'Peserta',
  email: row.email || '',
  phone: row.phone || '',
  originSchool: row.origin_school || 'SMA / MA Sederajat',
  targetPTKIN: row.target_ptkin || 'Universitas Indonesia',
  targetMajor: row.target_major || 'Ilmu Hukum',
  avatar: row.avatar || AVATAR_HIJAB_EMERALD,
  studyDays: row.study_days || 1,
  status: row.status || 'Aktif',
  unlockedPackages: Array.isArray(row.unlocked_packages) ? row.unlocked_packages : [],
  savedExamSessions: row.saved_exam_sessions || {},
  aptitudeResult: row.aptitude_result || null,
  readAnnouncementIds: Array.isArray(row.read_announcement_ids) ? row.read_announcement_ids : [],
  totalTryout: Number(row.total_tryout || 0),
  avgScore: Number(row.avg_score || 0),
  registeredDate: row.registered_date || '',
  joinedDate: row.registered_date || ''
});

const mapResultRowToHistory = (r) => ({
  id: r.id,
  studentId: r.user_id,
  studentName: r.student_name,
  studentSchool: r.student_school,
  targetPTKIN: r.target_ptkin,
  targetMajor: r.target_major,
  packageId: r.package_id,
  packageName: r.package_name,
  completedAt: r.completed_at,
  totalQuestions: Number(r.total_questions || 50),
  correctCount: Number(r.correct_count || 0),
  incorrectCount: Number(r.incorrect_count || 0),
  emptyCount: Number(r.empty_count || 0),
  score: Number(r.score || 0),
  passingScore: Number(r.passing_score || 700),
  isPassed: Boolean(r.is_passed),
  accuracy: Number(r.accuracy || 0),
  certificateSerial: r.certificate_serial,
  subtestScores: r.subtest_scores || {},
  answers: r.answers || {}
});

const mapRankingRow = (r, idx = 0) => ({
  id: r.id,
  rank: idx + 1,
  studentId: r.user_id || r.student_id,
  name: r.name,
  school: r.school || '',
  ptkin: r.ptkin || '',
  major: r.major || '',
  packageId: r.package_id || 'TO-1',
  score: Number(r.score || 0),
  date: r.exam_date || ''
});

const mapTestimonialRow = (t) => ({
  id: t.id,
  userId: t.user_id || null,
  authorId: t.user_id || t.author_id || 'SEED',
  name: t.name,
  school: t.school || '',
  acceptedAt: t.accepted_at || '',
  year: t.year_label || 'Pejuang 2027',
  rating: Number(t.rating || 5),
  quote: t.quote || '',
  approved: t.approved !== false
});

export const AppProvider = ({ children }) => {
  const [mode] = useState(APP_ROLE);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [currentUser, setCurrentUser] = useState(() => readStorage('umptkin27v3_user', null));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const [adminUser] = useState({
    id: 'ADM-01',
    name: 'Lenny Agustin, S. Pd.',
    role: 'Founder & Administrator INFO UMPTKIN',
    email: 'admin@infoumptkin.id',
    avatar: AVATAR_HIJAB_CREAM
  });

  const [currentPage, setCurrentPage] = useState(() => {
    const saved = localStorage.getItem('umptkin27v3_page');
    if (APP_ROLE === 'admin') {
      return saved && saved.startsWith('admin-') ? saved : 'admin-dashboard';
    }
    if (!readStorage('umptkin27v3_user', null)) {
      return 'landing';
    }
    return saved && !saved.startsWith('admin-') ? saved : 'dashboard';
  });
  const [pageParams, setPageParams] = useState({});
  // Revisi #8: Navigation history stack for "← Kembali" button on every menu
  const [navHistory, setNavHistory] = useState([]);

  // Global Site Settings (merged safely with DEFAULT_CERTIFICATE_CONFIG)
  const [siteSettings, setSiteSettings] = useState(() => {
    const cached = readStorage('umptkin27v3_settings', INITIAL_SITE_SETTINGS);
    return {
      ...INITIAL_SITE_SETTINGS,
      ...cached,
      certificateConfig: {
        ...DEFAULT_CERTIFICATE_CONFIG,
        ...(cached?.certificateConfig || {})
      }
    };
  });

  // Collections
  const [packages, setPackages] = useState(() =>
    readStorage('umptkin27v3_packages', INITIAL_EXAM_PACKAGES)
  );
  // Revisi #4: Default unlockedPackages is EMPTY [] — student must unlock via WA Access Code or Admin unlock!
  const [unlockedPackages, setUnlockedPackages] = useState(() =>
    readStorage('umptkin27v3_unlocked', [])
  );
  const [questions, setQuestions] = useState(() =>
    readStorage('umptkin27v3_questions', TRYOUT_1_QUESTIONS)
  );
  const [bimbelPackages, setBimbelPackages] = useState(() =>
    readStorage('umptkin27v3_bimbel', INITIAL_BIMBEL_PACKAGES)
  );
  const [studyMaterials, setStudyMaterials] = useState(() =>
    readStorage('umptkin27v3_materials', INITIAL_STUDY_MATERIALS)
  );
  const [aptitudeQuestions, setAptitudeQuestions] = useState(() =>
    readStorage('umptkin27v3_aptitude_q', INITIAL_APTITUDE_QUESTIONS)
  );
  const [aptitudeResult, setAptitudeResult] = useState(() =>
    readStorage('umptkin27v3_aptitude_res', null)
  );

  const [ptnCampuses, setPtnCampuses] = useState(() =>
    readStorage('umptkin27v3_ptn_campuses', PTN_125_CAMPUSES)
  );
  const [campuses, setCampuses] = useState(() =>
    readStorage('umptkin27v3_ptkin_campuses', PTKIN_59_CAMPUSES)
  );
  const [customMajors, setCustomMajors] = useState(() =>
    readStorage('umptkin27v3_custom_majors', [])
  );
  const [deletedMajorIds, setDeletedMajorIds] = useState(() =>
    readStorage('umptkin27v3_deleted_majors', [])
  );

  const [announcements, setAnnouncements] = useState(() =>
    readStorage('umptkin27v3_announcements', INITIAL_ANNOUNCEMENTS)
  );
  const [readAnnouncementIds, setReadAnnouncementIds] = useState(() =>
    readStorage('umptkin27v3_read_ann', [])
  );
  const [testimonials, setTestimonials] = useState(() =>
    readStorage('umptkin27v3_testimonials', INITIAL_TESTIMONIALS)
  );
  const [waGroups, setWaGroups] = useState(() =>
    readStorage('umptkin27v3_wagroups', INITIAL_WA_GROUPS)
  );
  const [galleryItems, setGalleryItems] = useState(() =>
    readStorage('umptkin27v3_gallery', INITIAL_GALLERY_ITEMS)
  );

  const [examHistory, setExamHistory] = useState(() =>
    readStorage('umptkin27v3_history', [])
  );
  const [rankings, setRankings] = useState(() =>
    readStorage('umptkin27v3_rankings', INITIAL_RANKINGS_2027)
  );
  const [students, setStudents] = useState(() =>
    readStorage('umptkin27v3_students', [])
  );
  const [transactions, setTransactions] = useState(() =>
    readStorage('umptkin27v3_transactions', INITIAL_TRANSACTIONS_2027)
  );

  const [savedExamSessions, setSavedExamSessions] = useState(() =>
    readStorage('umptkin27v3_exam_sessions', {})
  );
  const [activeExam, setActiveExam] = useState(() =>
    readStorage('umptkin27v3_active_exam', null)
  );

  const [toasts, setToasts] = useState([]);
  const sessionSaveTimerRef = useRef(null);

  const showToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 8);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ==================== SUPABASE CLOUD SYNC HELPERS ====================
  const saveConfigToCloud = useCallback(async (key, value) => {
    try {
      await supabase.from('platform_config').upsert({
        key,
        value,
        updated_at: new Date().toISOString()
      });
    } catch {
      // ignore offline error; cached locally as well
    }
  }, []);

  const loadPublicCloudData = useCallback(async () => {
    try {
      const [cfgRes, rankRes, tstRes] = await Promise.all([
        supabase.from('platform_config').select('key, value'),
        supabase.from('rankings').select('*').order('score', { ascending: false }),
        supabase.from('testimonials').select('*').order('created_at', { ascending: false })
      ]);

      if (Array.isArray(cfgRes.data)) {
        const map = {};
        cfgRes.data.forEach((row) => {
          map[row.key] = row.value;
        });

        if (map.site_settings) {
          setSiteSettings({
            ...INITIAL_SITE_SETTINGS,
            ...map.site_settings,
            certificateConfig: {
              ...DEFAULT_CERTIFICATE_CONFIG,
              ...(map.site_settings?.certificateConfig || {})
            }
          });
        }
        if (Array.isArray(map.packages) && map.packages.length > 0) {
          setPackages(map.packages);
        }
        if (Array.isArray(map.bimbel_packages) && map.bimbel_packages.length > 0) {
          setBimbelPackages(map.bimbel_packages);
        }
        if (Array.isArray(map.wa_groups) && map.wa_groups.length > 0) {
          setWaGroups(map.wa_groups);
        }
        if (Array.isArray(map.announcements) && map.announcements.length > 0) {
          setAnnouncements(map.announcements);
        }
        if (Array.isArray(map.gallery_items) && map.gallery_items.length > 0) {
          setGalleryItems(map.gallery_items);
        }
        if (Array.isArray(map.study_materials) && map.study_materials.length > 0) {
          setStudyMaterials(map.study_materials);
        }
        if (Array.isArray(map.aptitude_questions) && map.aptitude_questions.length > 0) {
          setAptitudeQuestions(map.aptitude_questions);
        }
        if (Array.isArray(map.questions) && map.questions.length > 0) {
          setQuestions(map.questions);
        }
        if (Array.isArray(map.ptkin_campuses) && map.ptkin_campuses.length > 0) {
          setCampuses(map.ptkin_campuses);
        }
        if (Array.isArray(map.ptn_campuses) && map.ptn_campuses.length > 0) {
          setPtnCampuses(map.ptn_campuses);
        }
        if (Array.isArray(map.custom_majors)) {
          setCustomMajors(map.custom_majors);
        }
        if (Array.isArray(map.deleted_major_ids)) {
          setDeletedMajorIds(map.deleted_major_ids);
        }
      }

      if (Array.isArray(rankRes.data) && rankRes.data.length > 0) {
        setRankings(rankRes.data.map((r, i) => mapRankingRow(r, i)));
      }

      if (Array.isArray(tstRes.data) && tstRes.data.length > 0) {
        setTestimonials(tstRes.data.map(mapTestimonialRow));
      }
    } catch {
      // fallback to local seed if offline
    }
  }, []);

  const loadStudentSessionData = useCallback(async (authUser) => {
    if (!authUser) return null;
    const { data: profRow } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    let mappedUser;
    if (profRow) {
      mappedUser = mapProfileRowToStudent(profRow);
    } else {
      // Fallback self-heal profile row if user signed in without profile
      const fallbackRow = {
        id: authUser.id,
        email: authUser.email || '',
        name: authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Peserta',
        phone: authUser.user_metadata?.phone || '',
        origin_school: 'SMA / MA Sederajat',
        target_ptkin: 'Universitas Indonesia',
        target_major: 'Ilmu Hukum',
        avatar: AVATAR_HIJAB_EMERALD,
        unlocked_packages: [],
        registered_date: new Date().toISOString().split('T')[0]
      };
      await supabase.from('profiles').upsert(fallbackRow);
      mappedUser = mapProfileRowToStudent(fallbackRow);
    }

    setCurrentUser(mappedUser);
    setUnlockedPackages(mappedUser.unlockedPackages || []);
    if (mappedUser.aptitudeResult) setAptitudeResult(mappedUser.aptitudeResult);
    if (mappedUser.readAnnouncementIds?.length) {
      setReadAnnouncementIds(mappedUser.readAnnouncementIds);
    }
    if (mappedUser.savedExamSessions && Object.keys(mappedUser.savedExamSessions).length > 0) {
      setSavedExamSessions((prev) => ({ ...mappedUser.savedExamSessions, ...prev }));
    }

    const { data: myResults } = await supabase
      .from('exam_results')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false });

    if (Array.isArray(myResults)) {
      setExamHistory(myResults.map(mapResultRowToHistory));
    }
    return mappedUser;
  }, []);

  const loadAdminCloudData = useCallback(async () => {
    const [profRes, resRes, rankRes] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('exam_results').select('*').order('created_at', { ascending: false }),
      supabase.from('rankings').select('*').order('score', { ascending: false })
    ]);

    if (Array.isArray(profRes.data)) {
      setStudents(profRes.data.map(mapProfileRowToStudent));
    }
    if (Array.isArray(resRes.data)) {
      setExamHistory(resRes.data.map(mapResultRowToHistory));
    }
    if (Array.isArray(rankRes.data) && rankRes.data.length > 0) {
      setRankings(rankRes.data.map((r, i) => mapRankingRow(r, i)));
    }
  }, []);

  const refreshCloudData = useCallback(async () => {
    await loadPublicCloudData();
    const { data: sessData } = await supabase.auth.getSession();
    const user = sessData?.session?.user;
    if (user) {
      if (APP_ROLE === 'admin' && user.app_metadata?.role === 'admin') {
        await loadAdminCloudData();
      } else if (APP_ROLE !== 'admin' && user.app_metadata?.role !== 'admin') {
        await loadStudentSessionData(user);
      }
    }
  }, [loadPublicCloudData, loadAdminCloudData, loadStudentSessionData]);

  // Initial Bootstrap & Supabase Auth Session Listener
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      await loadPublicCloudData();
      const { data: sessData } = await supabase.auth.getSession();
      const sessionUser = sessData?.session?.user;

      if (sessionUser) {
        const isAdminRole = sessionUser.app_metadata?.role === 'admin';
        if (APP_ROLE === 'admin') {
          if (isAdminRole) {
            if (mounted) setIsAdminAuthenticated(true);
            await loadAdminCloudData();
          } else {
            await supabase.auth.signOut();
            if (mounted) setIsAdminAuthenticated(false);
          }
        } else {
          if (!isAdminRole) {
            await loadStudentSessionData(sessionUser);
          } else {
            await supabase.auth.signOut();
            if (mounted) setCurrentUser(null);
          }
        }
      } else {
        if (mounted) {
          if (APP_ROLE === 'admin') {
            setIsAdminAuthenticated(false);
          } else {
            setCurrentUser(null);
            setUnlockedPackages([]);
          }
        }
      }

      if (mounted) setIsAuthLoading(false);
    };

    init();

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT' || !session?.user) {
        if (APP_ROLE === 'admin') {
          setIsAdminAuthenticated(false);
        } else {
          setCurrentUser(null);
          setUnlockedPackages([]);
        }
      }
    });

    const handleFocus = () => {
      refreshCloudData();
    };
    window.addEventListener('focus', handleFocus);

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
      window.removeEventListener('focus', handleFocus);
    };
  }, [loadPublicCloudData, loadAdminCloudData, loadStudentSessionData, refreshCloudData]);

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

  const allCampusOptions = useMemo(() => {
    const ptnOpts = ptnCampuses.map((c) => ({
      value: c.name,
      label: c.name,
      sub: `PTN (${c.type}) • ${c.city}, ${c.province}`
    }));
    const ptkinOpts = campuses.map((c) => ({
      value: c.name,
      label: c.name,
      sub: `PTKIN (${c.type}) • ${c.city}, ${c.province}`
    }));
    return [...ptnOpts, ...ptkinOpts];
  }, [campuses, ptnCampuses]);

  const allMajorOptions = useMemo(() => {
    const seen = new Set();
    const list = [];
    [...MASTER_PTN_PRODI_TEMPLATES, ...MASTER_PRODI_TEMPLATES].forEach((tpl) => {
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

  useEffect(() => {
    document.title =
      APP_ROLE === 'admin'
        ? `Panel Admin — ${siteSettings.brandName || 'INFO UMPTKIN 2027'}`
        : `${siteSettings.brandName || 'INFO UMPTKIN 2027'} — Platform Tryout & Bimbel PTN / PTKIN`;
  }, [siteSettings.brandName]);

  // Safe local cache persistence
  useEffect(() => { writeStorage('umptkin27v3_page', currentPage); }, [currentPage]);
  useEffect(() => { writeStorage('umptkin27v3_user', currentUser); }, [currentUser]);
  useEffect(() => { writeStorage('umptkin27v3_settings', siteSettings); }, [siteSettings]);
  useEffect(() => { writeStorage('umptkin27v3_packages', packages); }, [packages]);
  useEffect(() => { writeStorage('umptkin27v3_unlocked', unlockedPackages); }, [unlockedPackages]);
  useEffect(() => { writeStorage('umptkin27v3_questions', questions); }, [questions]);
  useEffect(() => { writeStorage('umptkin27v3_bimbel', bimbelPackages); }, [bimbelPackages]);
  useEffect(() => { writeStorage('umptkin27v3_materials', studyMaterials); }, [studyMaterials]);
  useEffect(() => { writeStorage('umptkin27v3_aptitude_q', aptitudeQuestions); }, [aptitudeQuestions]);
  useEffect(() => { writeStorage('umptkin27v3_aptitude_res', aptitudeResult); }, [aptitudeResult]);
  useEffect(() => { writeStorage('umptkin27v3_ptn_campuses', ptnCampuses); }, [ptnCampuses]);
  useEffect(() => { writeStorage('umptkin27v3_ptkin_campuses', campuses); }, [campuses]);
  useEffect(() => { writeStorage('umptkin27v3_custom_majors', customMajors); }, [customMajors]);
  useEffect(() => { writeStorage('umptkin27v3_deleted_majors', deletedMajorIds); }, [deletedMajorIds]);
  useEffect(() => { writeStorage('umptkin27v3_announcements', announcements); }, [announcements]);
  useEffect(() => { writeStorage('umptkin27v3_read_ann', readAnnouncementIds); }, [readAnnouncementIds]);
  useEffect(() => { writeStorage('umptkin27v3_testimonials', testimonials); }, [testimonials]);
  useEffect(() => { writeStorage('umptkin27v3_wagroups', waGroups); }, [waGroups]);
  useEffect(() => { writeStorage('umptkin27v3_gallery', galleryItems); }, [galleryItems]);
  useEffect(() => { writeStorage('umptkin27v3_history', examHistory); }, [examHistory]);
  useEffect(() => { writeStorage('umptkin27v3_rankings', rankings); }, [rankings]);
  useEffect(() => { writeStorage('umptkin27v3_students', students); }, [students]);
  useEffect(() => { writeStorage('umptkin27v3_transactions', transactions); }, [transactions]);
  useEffect(() => { writeStorage('umptkin27v3_exam_sessions', savedExamSessions); }, [savedExamSessions]);

  // Continuous exam auto-save locally + debounced sync to Supabase profile
  useEffect(() => {
    if (activeExam) {
      writeStorage('umptkin27v3_active_exam', activeExam);
      const skey = `${activeExam.userId || currentUser?.id || 'GUEST'}__${activeExam.packageId}`;
      setSavedExamSessions((prev) => {
        const next = { ...prev, [skey]: activeExam };
        if (currentUser?.id) {
          clearTimeout(sessionSaveTimerRef.current);
          sessionSaveTimerRef.current = setTimeout(() => {
            supabase
              .from('profiles')
              .update({ saved_exam_sessions: next, updated_at: new Date().toISOString() })
              .eq('id', currentUser.id)
              .then(() => {});
          }, 2500);
        }
        return next;
      });
    } else {
      writeStorage('umptkin27v3_active_exam', null);
    }
  }, [activeExam, currentUser?.id]);

  const buildWhatsAppUrl = (message = '', overridePhone = '') => {
    const raw = (overridePhone || siteSettings.adminWhatsApp || '6288247854631').replace(/\D/g, '');
    const normalized = raw.startsWith('0') ? `62${raw.slice(1)}` : raw;
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${normalized}${message ? `?text=${encoded}` : ''}`;
  };

  // Navigation with History Stack for "← Kembali" button on every menu (Revisi #8)
  const navigateTo = useCallback(
    (page, params = {}, skipHistory = false) => {
      if (!skipHistory && currentPage && currentPage !== page && currentPage !== 'exam') {
        setNavHistory((prev) => [...prev.slice(-18), { page: currentPage, params: pageParams }]);
      }
      setCurrentPage(page);
      setPageParams(params);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage, pageParams]
  );

  const goBack = useCallback(() => {
    if (navHistory.length > 0) {
      const last = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      setCurrentPage(last.page);
      setPageParams(last.params || {});
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (APP_ROLE === 'admin') {
      setCurrentPage('admin-dashboard');
    } else if (currentUser) {
      setCurrentPage(currentPage === 'dashboard' ? 'landing' : 'dashboard');
    } else {
      setCurrentPage('landing');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navHistory, currentUser, currentPage]);

  const canGoBack = true;

  // Announcements Read Tracking
  const unreadAnnouncementCount = useMemo(
    () => announcements.filter((a) => !readAnnouncementIds.includes(a.id)).length,
    [announcements, readAnnouncementIds]
  );

  const markAnnouncementRead = (id) => {
    if (!id) return;
    setReadAnnouncementIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (currentUser?.id) {
        supabase
          .from('profiles')
          .update({ read_announcement_ids: next })
          .eq('id', currentUser.id)
          .then(() => {});
      }
      return next;
    });
  };

  const markAllAnnouncementsRead = () => {
    const allIds = announcements.map((a) => a.id);
    setReadAnnouncementIds(allIds);
    if (currentUser?.id) {
      supabase
        .from('profiles')
        .update({ read_announcement_ids: allIds })
        .eq('id', currentUser.id)
        .then(() => {});
    }
  };

  // ==================== SUPABASE AUTH: LOGIN & REGISTER (Fixes #1, #2, #3!) ====================
  const login = async (identifier, password) => {
    const clean = (identifier || '').trim();
    if (!clean || !password) {
      return { success: false, message: 'Mohon isi Email/No. WhatsApp dan Password.' };
    }

    try {
      const resolved = await invokePortalAuth({
        action: 'resolve_identifier',
        identifier: clean
      });

      if (!resolved.data?.success || resolved.data?.notFound) {
        showToast('Akun belum terdaftar. Silakan klik Daftar Akun Baru terlebih dahulu.', 'error');
        return {
          success: false,
          message: 'Email atau nomor WhatsApp belum terdaftar. Silakan Daftar Akun Baru terlebih dahulu.'
        };
      }

      const targetEmail = resolved.data.email;
      const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
        email: targetEmail,
        password
      });

      if (signInErr || !signInData?.user) {
        showToast('Password yang dimasukkan belum sesuai.', 'error');
        return {
          success: false,
          message: 'Password salah. Pastikan sesuai dengan password saat pembuatan akun.'
        };
      }

      const loadedUser = await loadStudentSessionData(signInData.user);
      await loadPublicCloudData();
      showToast(`Selamat datang kembali, ${loadedUser?.name || 'Peserta'}!`, 'success');
      navigateTo('dashboard', {}, true);
      return { success: true };
    } catch {
      showToast('Gagal terhubung ke server autentikasi. Periksa koneksi internet Anda.', 'error');
      return {
        success: false,
        message: 'Gagal terhubung ke server. Periksa koneksi internet Anda dan coba lagi.'
      };
    }
  };

  const register = async (userData) => {
    const cleanEmail = (userData.email || '').trim().toLowerCase();
    const password = userData.password || '';

    if (password.length < 6) {
      return {
        success: false,
        message: 'Password minimal 6 karakter (contoh: zahra123).'
      };
    }

    try {
      const regRes = await invokePortalAuth({
        action: 'register',
        email: cleanEmail,
        password,
        name: (userData.name || '').trim(),
        phone: (userData.phone || '').trim(),
        originSchool: (userData.originSchool || 'SMA / MA Sederajat').trim(),
        targetPTKIN: userData.targetPTKIN || 'Universitas Indonesia',
        targetMajor: userData.targetMajor || 'Ilmu Hukum',
        avatar: userData.avatar || AVATAR_HIJAB_EMERALD
      });

      if (!regRes.ok || !regRes.data?.success) {
        const msg = regRes.data?.message || 'Gagal mendaftarkan akun.';
        showToast(msg, 'error');
        return { success: false, message: msg };
      }

      const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password
      });

      if (signInErr || !signInData?.user) {
        showToast('Akun berhasil dibuat! Silakan masuk melalui halaman Login.', 'success');
        navigateTo('login', {}, true);
        return { success: true };
      }

      const loadedUser = await loadStudentSessionData(signInData.user);
      await loadPublicCloudData();
      showToast(`Akun ${loadedUser?.name || userData.name} berhasil terdaftar di sistem!`, 'success');
      navigateTo('dashboard', {}, true);
      return { success: true };
    } catch {
      showToast('Gagal mendaftarkan akun. Periksa koneksi internet Anda.', 'error');
      return {
        success: false,
        message: 'Gagal terhubung ke server pendaftaran. Periksa koneksi internet Anda.'
      };
    }
  };

  const updateUserProfile = async (updates) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);

    try {
      if (updates.password && updates.password.length >= 6) {
        await supabase.auth.updateUser({ password: updates.password });
      }
      await supabase
        .from('profiles')
        .update({
          name: updated.name,
          phone: updated.phone,
          origin_school: updated.originSchool,
          target_ptkin: updated.targetPTKIN,
          target_major: updated.targetMajor,
          avatar: updated.avatar,
          updated_at: new Date().toISOString()
        })
        .eq('id', updated.id);

      await supabase
        .from('rankings')
        .update({
          name: updated.name,
          school: updated.originSchool,
          ptkin: updated.targetPTKIN,
          major: updated.targetMajor,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', updated.id);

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
      showToast('Profil Anda berhasil disimpan ke cloud!', 'success');
    } catch {
      showToast('Profil diperbarui di perangkat.', 'info');
    }
  };

  const logout = async () => {
    setActiveExam(null);
    setCurrentUser(null);
    setUnlockedPackages([]);
    setNavHistory([]);
    await supabase.auth.signOut().catch(() => {});
    showToast('Anda telah keluar dari akun peserta.', 'info');
    navigateTo('landing', {}, true);
  };

  // ==================== ADMIN SUPABASE AUTH ====================
  const loginAdmin = async (username, password) => {
    const u = (username || '').trim().toLowerCase();
    const adminEmail =
      u === 'admin' || u === 'lenny' || u === 'admin@infoumptkin.id'
        ? 'admin@infoumptkin.id'
        : u;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: adminEmail,
        password
      });

      if (error || !data?.user || data.user.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut().catch(() => {});
        showToast('Username atau password Admin tidak sesuai!', 'error');
        return { success: false, message: 'Username atau password Admin salah.' };
      }

      setIsAdminAuthenticated(true);
      await Promise.all([loadPublicCloudData(), loadAdminCloudData()]);
      setCurrentPage('admin-dashboard');
      showToast('Selamat datang di Panel Administrator (Terhubung Cloud)!', 'success');
      return { success: true };
    } catch {
      showToast('Gagal terhubung ke server Admin. Periksa koneksi internet Anda.', 'error');
      return { success: false, message: 'Gagal terhubung ke server.' };
    }
  };

  const logoutAdmin = async () => {
    setIsAdminAuthenticated(false);
    setNavHistory([]);
    await supabase.auth.signOut().catch(() => {});
    setCurrentPage('admin-dashboard');
    showToast('Anda telah keluar dari Panel Administrator.', 'info');
  };

  // Admin 1-Click Unlock / Revoke Tryout Access per Student (Fixes #4!)
  const adminToggleStudentPackageAccess = async (studentId, packageId) => {
    const target = students.find((s) => s.id === studentId);
    if (!target) return;
    const currentList = Array.isArray(target.unlockedPackages) ? target.unlockedPackages : [];
    const hasAccess = currentList.includes(packageId);
    const nextList = hasAccess
      ? currentList.filter((id) => id !== packageId)
      : [...currentList, packageId];

    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, unlockedPackages: nextList } : s))
    );

    const { error } = await supabase
      .from('profiles')
      .update({ unlocked_packages: nextList, updated_at: new Date().toISOString() })
      .eq('id', studentId);

    if (!error) {
      showToast(
        hasAccess
          ? `Akses ${packageId} untuk ${target.name} ditutup kembali.`
          : `Akses ${packageId} untuk ${target.name} berhasil dibuka!`,
        'success'
      );
    } else {
      showToast('Gagal memperbarui akses peserta di server.', 'error');
    }
  };

  // ==================== EXAM ENGINE (0 - 1.000 + VERIFIED UNLOCK + CLOUD RANKINGS) ====================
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

  const redeemPackageCode = async (packageId, inputCode) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (!pkg) return { success: false, message: 'Paket tidak ditemukan.' };
    if (pkg.isLocked) return { success: false, message: 'Paket masih Coming Soon (Terkunci).' };

    const clean = (inputCode || '').trim().toUpperCase();
    const expected = (pkg.accessCode || 'TO1-2027').trim().toUpperCase();

    if (clean && clean === expected) {
      const nextUnlocked = unlockedPackages.includes(packageId)
        ? unlockedPackages
        : [...unlockedPackages, packageId];

      setUnlockedPackages(nextUnlocked);
      if (currentUser?.id) {
        setCurrentUser((prev) => (prev ? { ...prev, unlockedPackages: nextUnlocked } : prev));
        await supabase
          .from('profiles')
          .update({ unlocked_packages: nextUnlocked, updated_at: new Date().toISOString() })
          .eq('id', currentUser.id);
      }

      showToast(`Kode akses valid! "${pkg.name}" berhasil dibuka dan siap dikerjakan.`, 'success');
      return { success: true };
    }

    showToast('Kode akses tidak sesuai. Silakan konfirmasi bukti syarat/bayar ke WA Admin.', 'error');
    return { success: false, message: 'Kode akses salah.' };
  };

  const unlockPackageDirect = async (packageId) => {
    if (!unlockedPackages.includes(packageId)) {
      const next = [...unlockedPackages, packageId];
      setUnlockedPackages(next);
      if (currentUser?.id) {
        await supabase
          .from('profiles')
          .update({ unlocked_packages: next, updated_at: new Date().toISOString() })
          .eq('id', currentUser.id);
      }
    }
  };

  const startExam = (packageId, forceRestart = false) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (!pkg) return;
    if (pkg.isLocked) {
      showToast('Paket ini masih dikunci (Coming Soon) oleh Admin.', 'error');
      return;
    }

    // Revisi #4: Enforce verification! Student cannot bypass if package is not unlocked for their account
    const isUnlocked = pkg.allowDirectDemo || unlockedPackages.includes(pkg.id);
    if (!isUnlocked) {
      showToast(
        'Silakan kirim bukti syarat Gratis atau pembayaran ke WA Admin terlebih dahulu untuk membuka Kode Akses ujian.',
        'error'
      );
      return;
    }

    const uid = currentUser?.id || 'GUEST';
    const existingSaved = !forceRestart ? getSavedExamForPackage(packageId) : null;
    if (existingSaved) {
      setActiveExam(existingSaved);
      navigateTo('exam');
      const ansCount = Object.keys(existingSaved.answers || {}).length;
      showToast(`Melanjutkan ujian tersimpan otomatis (${ansCount} jawaban Anda aman!).`, 'info');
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

    setActiveExam(newSession);
    navigateTo('exam');
    showToast(`Selamat mengerjakan ${pkg.name}! Jawaban tersimpan otomatis.`, 'info');
  };

  const pauseAndExitExam = () => {
    if (activeExam) {
      const uid = activeExam.userId || currentUser?.id || 'GUEST';
      const skey = `${uid}__${activeExam.packageId}`;
      const nextSessions = { ...savedExamSessions, [skey]: activeExam };
      setSavedExamSessions(nextSessions);
      if (currentUser?.id) {
        supabase
          .from('profiles')
          .update({ saved_exam_sessions: nextSessions, updated_at: new Date().toISOString() })
          .eq('id', currentUser.id)
          .then(() => {});
      }
    }
    setActiveExam(null);
    navigateTo('paket-tryout');
    showToast('Jawaban & sisa waktu disimpan otomatis. Bisa dilanjutkan kapan saja!', 'info');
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

  const finishExam = async () => {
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
    const studentSchool = currentUser?.originSchool || 'SMA / MA Sederajat';
    const targetPTKIN = currentUser?.targetPTKIN || 'Universitas Indonesia';
    const targetMajor = currentUser?.targetMajor || 'Ilmu Hukum';

    const hashSeed = `${studentId}-${studentName}-${pkg.id}-${totalScore}-${resultId}`;
    let hashNum = 0;
    for (let i = 0; i < hashSeed.length; i++) {
      hashNum = ((hashNum * 31 + hashSeed.charCodeAt(i)) % 9000) + 1000;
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

    const nextHistory = [newResult, ...examHistory];
    setExamHistory(nextHistory);

    // Clear saved exam session
    const skey = `${studentId}__${pkg.id}`;
    const nextSessions = { ...savedExamSessions };
    delete nextSessions[skey];
    setSavedExamSessions(nextSessions);
    setActiveExam(null);

    // Immediately update local Rankings AND persist to Supabase public.exam_results & public.rankings (Fixes #5!)
    const todayDate = new Date().toISOString().split('T')[0];
    setRankings((prev) => {
      const existingBest = prev.find((r) => r.packageId === pkg.id && r.studentId === studentId);
      const bestScore = existingBest ? Math.max(existingBest.score, totalScore) : totalScore;
      const others = prev.filter((r) => !(r.packageId === pkg.id && r.studentId === studentId));
      const merged = [
        ...others,
        {
          id: `${pkg.id}__${studentId}`,
          rank: 1,
          studentId,
          name: studentName,
          school: studentSchool,
          ptkin: targetPTKIN,
          major: targetMajor,
          packageId: pkg.id,
          score: bestScore,
          date: todayDate
        }
      ];
      merged.sort((a, b) => b.score - a.score);
      return merged.map((r, i) => ({ ...r, rank: i + 1 }));
    });

    if (currentUser?.id) {
      const myAttemptsCount = nextHistory.filter((h) => h.studentId === currentUser.id).length;
      const myAvgScore = Math.round(
        nextHistory
          .filter((h) => h.studentId === currentUser.id)
          .reduce((acc, cur) => acc + Number(cur.score || 0), 0) / Math.max(1, myAttemptsCount)
      );

      // Find best score for this package so re-takes keep highest score in Ranking Nasional
      const bestPkgScore = Math.max(
        totalScore,
        ...nextHistory
          .filter((h) => h.studentId === currentUser.id && h.packageId === pkg.id)
          .map((h) => Number(h.score || 0))
      );

      Promise.all([
        supabase.from('exam_results').insert({
          id: resultId,
          user_id: currentUser.id,
          student_name: studentName,
          student_school: studentSchool,
          target_ptkin: targetPTKIN,
          target_major: targetMajor,
          package_id: pkg.id,
          package_name: pkg.name.toUpperCase(),
          completed_at: nowStr,
          total_questions: totalQuestions,
          correct_count: correctCount,
          incorrect_count: incorrectCount,
          empty_count: emptyCount,
          score: totalScore,
          passing_score: passingScore,
          is_passed: isPassed,
          accuracy,
          certificate_serial: certificateSerial,
          subtest_scores: subtestScores,
          answers: newResult.answers
        }),
        supabase.from('rankings').upsert({
          id: `${pkg.id}__${currentUser.id}`,
          user_id: currentUser.id,
          student_id: currentUser.id,
          name: studentName,
          school: studentSchool,
          ptkin: targetPTKIN,
          major: targetMajor,
          package_id: pkg.id,
          score: bestPkgScore,
          exam_date: todayDate,
          updated_at: new Date().toISOString()
        }),
        supabase
          .from('profiles')
          .update({
            total_tryout: myAttemptsCount,
            avg_score: myAvgScore,
            saved_exam_sessions: nextSessions,
            updated_at: new Date().toISOString()
          })
          .eq('id', currentUser.id)
      ])
        .then(() => loadPublicCloudData())
        .catch(() => {});
    }

    if (isPassed) {
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }

    showToast(`Ujian selesai! Nilai Anda: ${totalScore} / 1.000 & tercatat di Ranking Nasional.`, 'success');
    navigateTo('hasil-analisis', { resultId, packageId: pkg.id });
  };

  // Aptitude Test Submission (Revisi #6: Supports profileMeta with Campus Track, Subject Strengths & Work Style)
  const submitAptitudeTest = (answers, profileMeta = {}) => {
    const computed = computeTop5Recommendations(answers, aptitudeQuestions, profileMeta);
    const payload = {
      completedAt: new Date().toLocaleString('id-ID'),
      answers,
      profileMeta: computed.profileMeta,
      recommendations: computed.top5,
      dimensionBreakdown: computed.dimensionBreakdown
    };
    setAptitudeResult(payload);
    if (currentUser?.id) {
      supabase
        .from('profiles')
        .update({ aptitude_result: payload, updated_at: new Date().toISOString() })
        .eq('id', currentUser.id)
        .then(() => {});
    }
    showToast('Analisis Tes Bakat & Minat selesai! Berikut rekomendasi jurusan paling akurat untukmu.', 'success');
    return payload;
  };

  // Participant Testimonials (Cloud-synced!)
  const submitTestimonial = async (data) => {
    const newId = `TST-${Date.now().toString().slice(-5)}`;
    const item = {
      id: newId,
      userId: currentUser?.id || null,
      authorId: currentUser?.id || 'GUEST',
      name: data.name || currentUser?.name || 'Peserta',
      school: data.school || currentUser?.originSchool || 'SMA / MA',
      acceptedAt:
        data.acceptedAt ||
        `Target: ${currentUser?.targetPTKIN || 'PTN/PTKIN'} — ${currentUser?.targetMajor || ''}`,
      year: 'Pejuang 2027',
      rating: Number(data.rating) || 5,
      quote: data.quote,
      approved: true
    };
    setTestimonials((prev) => [item, ...prev]);

    if (currentUser?.id) {
      await supabase.from('testimonials').insert({
        id: newId,
        user_id: currentUser.id,
        author_id: currentUser.id,
        name: item.name,
        school: item.school,
        accepted_at: item.acceptedAt,
        year_label: item.year,
        rating: item.rating,
        quote: item.quote,
        approved: true
      });
    }
    showToast('Testimoni Anda berhasil dipublikasikan! Anda dapat mengeditnya kapan saja.', 'success');
  };

  const updateOwnTestimonial = async (id, updates) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    if (currentUser?.id) {
      await supabase
        .from('testimonials')
        .update({
          quote: updates.quote,
          school: updates.school,
          rating: updates.rating
        })
        .eq('id', id);
    }
    showToast('Testimoni Anda berhasil diperbarui!', 'success');
  };

  // ==================== ADMIN MANAGEMENT ACTIONS (ALL CLOUD-SYNCED!) ====================
  const updateSiteSettings = (partial) => {
    setSiteSettings((prev) => {
      const next = {
        ...prev,
        ...partial,
        certificateConfig: {
          ...DEFAULT_CERTIFICATE_CONFIG,
          ...(prev.certificateConfig || {}),
          ...(partial.certificateConfig || {})
        }
      };
      saveConfigToCloud('site_settings', next);
      return next;
    });
    showToast('Pengaturan website & desain berhasil disimpan ke Cloud!', 'success');
  };

  const syncPackages = (updater, toastMsg, toastType = 'success') => {
    setPackages((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveConfigToCloud('packages', next);
      return next;
    });
    if (toastMsg) showToast(toastMsg, toastType);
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
        `Halo Kak, saya ingin daftar *${pkgData.name} jalur GRATIS (Bersyarat)*.`,
      hasPaidOption: pkgData.hasPaidOption !== false,
      paidPrice: Number(pkgData.paidPrice ?? 10000),
      paidLabel: pkgData.paidLabel || 'Jalur Cepat Berbayar (Tanpa Syarat)',
      paidWaMessage:
        pkgData.paidWaMessage ||
        `Halo Kak, saya ingin daftar *${pkgData.name} jalur BERBAYAR*.`,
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
    syncPackages((prev) => [...prev, newPkg], `Paket "${newPkg.name}" berhasil ditambahkan!`);
  };

  const adminUpdatePackage = (updatedPkg) => {
    syncPackages(
      (prev) => prev.map((p) => (p.id === updatedPkg.id ? { ...p, ...updatedPkg } : p)),
      `Paket "${updatedPkg.name}" berhasil diperbarui!`
    );
  };

  const adminDeletePackage = (id) => {
    syncPackages((prev) => prev.filter((p) => p.id !== id), `Paket ${id} dihapus.`, 'info');
  };

  const adminTogglePackageLock = (id) => {
    syncPackages(
      (prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const nextLocked = !p.isLocked;
          return {
            ...p,
            isLocked: nextLocked,
            badge: nextLocked ? 'Coming Soon' : 'Tersedia Sekarang'
          };
        }),
      'Status Kunci / Coming Soon paket berhasil diubah!'
    );
  };

  const adminToggleDiscussion = (id) => {
    syncPackages(
      (prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, discussionPublished: !p.discussionPublished } : p
        ),
      'Status publikasi Pembahasan berhasil diperbarui!'
    );
  };

  const adminToggleRanking = (id) => {
    syncPackages(
      (prev) =>
        prev.map((p) => (p.id === id ? { ...p, rankingPublished: !p.rankingPublished } : p)),
      'Status tampilan Ranking Nasional berhasil diperbarui!'
    );
  };

  // Questions CRUD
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
    setQuestions((prev) => {
      const next = [...prev, newQ];
      saveConfigToCloud('questions', next);
      return next;
    });
    showToast(`Soal baru berhasil ditambahkan ke ${newQ.packageId}!`, 'success');
  };

  const adminUpdateQuestion = (updatedQ) => {
    setQuestions((prev) => {
      const next = prev.map((q) => (q.id === updatedQ.id ? updatedQ : q));
      saveConfigToCloud('questions', next);
      return next;
    });
    showToast(`Soal ${updatedQ.id} berhasil diperbarui!`, 'success');
  };

  const adminDeleteQuestion = (id) => {
    setQuestions((prev) => {
      const next = prev.filter((q) => q.id !== id);
      saveConfigToCloud('questions', next);
      return next;
    });
    showToast(`Soal ${id} dihapus dari Bank Soal.`, 'info');
  };

  // Bimbel CRUD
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
        `Halo Kak, saya ingin mendaftar *${item.title} (${item.dateLabel || ''})*.`
    };
    setBimbelPackages((prev) => {
      const next = [...prev, newItem];
      saveConfigToCloud('bimbel_packages', next);
      return next;
    });
    showToast(`Jadwal "${newItem.title}" berhasil ditambahkan!`, 'success');
  };

  const adminUpdateBimbel = (updated) => {
    setBimbelPackages((prev) => {
      const next = prev.map((b) => (b.id === updated.id ? updated : b));
      saveConfigToCloud('bimbel_packages', next);
      return next;
    });
    showToast(`Jadwal Bimbel "${updated.title}" diperbarui!`, 'success');
  };

  const adminDeleteBimbel = (id) => {
    setBimbelPackages((prev) => {
      const next = prev.filter((b) => b.id !== id);
      saveConfigToCloud('bimbel_packages', next);
      return next;
    });
    showToast('Jadwal Bimbel berhasil dihapus.', 'info');
  };

  // Study Materials CRUD
  const adminAddMaterial = (mat) => {
    const kp =
      typeof mat.keyPoints === 'string'
        ? mat.keyPoints.split('\n').map((s) => s.trim()).filter(Boolean)
        : Array.isArray(mat.keyPoints)
        ? mat.keyPoints
        : [];
    const newMat = {
      id: `MAT-${Date.now().toString().slice(-5)}`,
      track: mat.track || 'UMPTKIN',
      subtestCode: mat.subtestCode || 'SUB',
      subtestName: mat.subtestName,
      order: Number(mat.order || studyMaterials.length + 1),
      summary: mat.summary || '',
      keyPoints: kp,
      exampleQuestion: mat.exampleQuestion || '',
      pdfUrl: mat.pdfUrl || '',
      pages: Array.isArray(mat.pages) ? mat.pages : []
    };
    setStudyMaterials((prev) => {
      const next = [...prev, newMat];
      saveConfigToCloud('study_materials', next);
      return next;
    });
    showToast(`Rangkuman materi "${newMat.subtestName}" ditambahkan!`, 'success');
  };

  const adminUpdateMaterial = (updated) => {
    const kp =
      typeof updated.keyPoints === 'string'
        ? updated.keyPoints.split('\n').map((s) => s.trim()).filter(Boolean)
        : Array.isArray(updated.keyPoints)
        ? updated.keyPoints
        : [];
    setStudyMaterials((prev) => {
      const next = prev.map((m) =>
        m.id === updated.id ? { ...m, ...updated, keyPoints: kp } : m
      );
      saveConfigToCloud('study_materials', next);
      return next;
    });
    showToast(`Materi "${updated.subtestName}" diperbarui!`, 'success');
  };

  const adminDeleteMaterial = (id) => {
    setStudyMaterials((prev) => {
      const next = prev.filter((m) => m.id !== id);
      saveConfigToCloud('study_materials', next);
      return next;
    });
    showToast('Materi dihapus.', 'info');
  };

  // Aptitude Questions CRUD
  const adminAddAptitudeQ = (q) => {
    const newQ = {
      id: `APT-${Date.now().toString().slice(-4)}`,
      question: q.question,
      dimension: q.dimension || 'Pendidikan & Keguruan',
      weight: Number(q.weight || 10)
    };
    setAptitudeQuestions((prev) => {
      const next = [...prev, newQ];
      saveConfigToCloud('aptitude_questions', next);
      return next;
    });
    showToast('Pertanyaan Tes Bakat & Minat ditambahkan!', 'success');
  };

  const adminUpdateAptitudeQ = (updated) => {
    setAptitudeQuestions((prev) => {
      const next = prev.map((q) => (q.id === updated.id ? updated : q));
      saveConfigToCloud('aptitude_questions', next);
      return next;
    });
    showToast('Pertanyaan Tes Bakat & Minat diperbarui!', 'success');
  };

  const adminDeleteAptitudeQ = (id) => {
    setAptitudeQuestions((prev) => {
      const next = prev.filter((q) => q.id !== id);
      saveConfigToCloud('aptitude_questions', next);
      return next;
    });
    showToast('Pertanyaan Tes Bakat & Minat dihapus.', 'info');
  };

  // Campuses & Majors CRUD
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
    if (isPtn) {
      setPtnCampuses((prev) => {
        const next = [newC, ...prev];
        saveConfigToCloud('ptn_campuses', next);
        return next;
      });
    } else {
      setCampuses((prev) => {
        const next = [newC, ...prev];
        saveConfigToCloud('ptkin_campuses', next);
        return next;
      });
    }
    showToast(`Kampus "${newC.name}" ditambahkan!`, 'success');
  };

  const adminUpdateCampus = (updated) => {
    if (updated.group === 'PTN') {
      setPtnCampuses((prev) => {
        const next = prev.map((c) => (c.code === updated.code ? updated : c));
        saveConfigToCloud('ptn_campuses', next);
        return next;
      });
    } else {
      setCampuses((prev) => {
        const next = prev.map((c) => (c.code === updated.code ? updated : c));
        saveConfigToCloud('ptkin_campuses', next);
        return next;
      });
    }
    showToast(`Data kampus "${updated.name}" diperbarui!`, 'success');
  };

  const adminDeleteCampus = (code, group = 'PTKIN') => {
    if (group === 'PTN') {
      setPtnCampuses((prev) => {
        const next = prev.filter((c) => c.code !== code);
        saveConfigToCloud('ptn_campuses', next);
        return next;
      });
    } else {
      setCampuses((prev) => {
        const next = prev.filter((c) => c.code !== code);
        saveConfigToCloud('ptkin_campuses', next);
        return next;
      });
    }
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
    setCustomMajors((prev) => {
      const next = [newM, ...prev.filter((x) => x.id !== newM.id)];
      saveConfigToCloud('custom_majors', next);
      return next;
    });
    showToast(`Jurusan "${newM.name}" berhasil disimpan!`, 'success');
  };

  const adminDeleteMajor = (id) => {
    setDeletedMajorIds((prev) => {
      const next = [...new Set([...prev, id])];
      saveConfigToCloud('deleted_major_ids', next);
      return next;
    });
    showToast('Program studi dihapus dari daftar.', 'info');
  };

  // Announcements, Testimonials, WA Groups (with custom posterUrl!), & Galeri Bimbel CRUD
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
    setAnnouncements((prev) => {
      const next = [item, ...prev];
      saveConfigToCloud('announcements', next);
      return next;
    });
    showToast('Pengumuman baru dipublikasikan!', 'success');
  };

  const adminUpdateAnnouncement = (updated) => {
    setAnnouncements((prev) => {
      const next = prev.map((a) => (a.id === updated.id ? updated : a));
      saveConfigToCloud('announcements', next);
      return next;
    });
    showToast('Pengumuman diperbarui!', 'success');
  };

  const adminDeleteAnnouncement = (id) => {
    setAnnouncements((prev) => {
      const next = prev.filter((a) => a.id !== id);
      saveConfigToCloud('announcements', next);
      return next;
    });
    showToast('Pengumuman dihapus.', 'info');
  };

  const adminAddTestimonial = async (t) => {
    const newId = `TST-${Date.now().toString().slice(-4)}`;
    const item = {
      id: newId,
      authorId: 'ADMIN',
      name: t.name,
      school: t.school || '',
      acceptedAt: t.acceptedAt || '',
      year: t.year || 'Alumni Lolos',
      rating: Number(t.rating || 5),
      quote: t.quote,
      approved: t.approved !== false
    };
    setTestimonials((prev) => [item, ...prev]);
    await supabase.from('testimonials').insert({
      id: newId,
      author_id: 'ADMIN',
      name: item.name,
      school: item.school,
      accepted_at: item.acceptedAt,
      year_label: item.year,
      rating: item.rating,
      quote: item.quote,
      approved: item.approved
    });
    showToast('Testimoni ditambahkan!', 'success');
  };

  const adminUpdateTestimonial = async (updated) => {
    setTestimonials((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    await supabase
      .from('testimonials')
      .update({
        name: updated.name,
        school: updated.school,
        accepted_at: updated.acceptedAt,
        rating: Number(updated.rating || 5),
        quote: updated.quote
      })
      .eq('id', updated.id);
    showToast('Testimoni diperbarui!', 'success');
  };

  const adminDeleteTestimonial = async (id) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    await supabase.from('testimonials').delete().eq('id', id);
    showToast('Testimoni dihapus.', 'info');
  };

  // Revisi #9: WA Groups support custom posterUrl uploaded by Admin!
  const adminAddWaGroup = (g) => {
    const item = {
      id: `WAG-${Date.now().toString().slice(-4)}`,
      name: g.name,
      badge: g.badge || 'Komunitas Belajar',
      membersLabel: g.membersLabel || 'Aktif',
      description: g.description || '',
      joinMode: g.joinMode || 'wa_admin',
      directGroupUrl: g.directGroupUrl || 'https://chat.whatsapp.com/',
      waMessage: g.waMessage || `Halo Kak, saya ingin gabung ke *${g.name}*.`,
      posterKey: g.posterKey || 'span-umptkin',
      posterUrl: g.posterUrl || '',
      isActive: g.isActive !== false
    };
    setWaGroups((prev) => {
      const next = [...prev, item];
      saveConfigToCloud('wa_groups', next);
      return next;
    });
    showToast(`Grup WhatsApp "${item.name}" ditambahkan!`, 'success');
  };

  const adminUpdateWaGroup = (updated) => {
    setWaGroups((prev) => {
      const next = prev.map((g) => (g.id === updated.id ? updated : g));
      saveConfigToCloud('wa_groups', next);
      return next;
    });
    showToast(`Pengaturan & poster "${updated.name}" diperbarui!`, 'success');
  };

  const adminDeleteWaGroup = (id) => {
    setWaGroups((prev) => {
      const next = prev.filter((g) => g.id !== id);
      saveConfigToCloud('wa_groups', next);
      return next;
    });
    showToast('Grup WhatsApp dihapus.', 'info');
  };

  const adminAddGalleryItem = (item) => {
    const newItem = {
      id: `GAL-${Date.now().toString().slice(-4)}`,
      type: item.type || 'photo',
      title: item.title,
      caption: item.caption || item.description || '',
      description: item.description || item.caption || '',
      category: item.category || 'Dokumentasi Bimbel',
      assetKey: item.assetKey || '',
      mediaUrl: item.mediaUrl || '',
      date: item.date || 'Dokumentasi Bimbel'
    };
    setGalleryItems((prev) => {
      const next = [newItem, ...prev];
      saveConfigToCloud('gallery_items', next);
      return next;
    });
    showToast('Item Galeri Bimbel berhasil ditambahkan!', 'success');
  };

  const adminUpdateGalleryItem = (updated) => {
    const normalized = {
      ...updated,
      caption: updated.caption || updated.description || '',
      description: updated.description || updated.caption || ''
    };
    setGalleryItems((prev) => {
      const next = prev.map((g) => (g.id === normalized.id ? normalized : g));
      saveConfigToCloud('gallery_items', next);
      return next;
    });
    showToast('Item Galeri Bimbel diperbarui!', 'success');
  };

  const adminDeleteGalleryItem = (id) => {
    setGalleryItems((prev) => {
      const next = prev.filter((g) => g.id !== id);
      saveConfigToCloud('gallery_items', next);
      return next;
    });
    showToast('Item Galeri Bimbel dihapus.', 'info');
  };

  // CSV & JSON Backup
  const exportTransactionsCSV = () => {
    const headers = ['ID', 'Nama Peserta', 'Email', 'WhatsApp', 'Sekolah', 'Kampus Tujuan', 'Jurusan Tujuan', 'Paket Terbuka', 'Rata-rata Skor'];
    const rows = students.map((s) => [
      s.id,
      `"${s.name}"`,
      `"${s.email}"`,
      `"${s.phone}"`,
      `"${s.originSchool}"`,
      `"${s.targetPTKIN}"`,
      `"${s.targetMajor}"`,
      `"${(s.unlockedPackages || []).join(';')}"`,
      s.avgScore || 0
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `Data_Peserta_INFO_UMPTKIN_2027_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Data Peserta CSV berhasil diunduh!', 'success');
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
      if (data.siteSettings) {
        setSiteSettings(data.siteSettings);
        saveConfigToCloud('site_settings', data.siteSettings);
      }
      if (data.packages) {
        setPackages(data.packages);
        saveConfigToCloud('packages', data.packages);
      }
      if (data.questions) {
        setQuestions(data.questions);
        saveConfigToCloud('questions', data.questions);
      }
      if (data.bimbelPackages) {
        setBimbelPackages(data.bimbelPackages);
        saveConfigToCloud('bimbel_packages', data.bimbelPackages);
      }
      if (data.studyMaterials) {
        setStudyMaterials(data.studyMaterials);
        saveConfigToCloud('study_materials', data.studyMaterials);
      }
      if (data.aptitudeQuestions) {
        setAptitudeQuestions(data.aptitudeQuestions);
        saveConfigToCloud('aptitude_questions', data.aptitudeQuestions);
      }
      if (data.waGroups) {
        setWaGroups(data.waGroups);
        saveConfigToCloud('wa_groups', data.waGroups);
      }
      if (data.galleryItems) {
        setGalleryItems(data.galleryItems);
        saveConfigToCloud('gallery_items', data.galleryItems);
      }
      if (data.announcements) {
        setAnnouncements(data.announcements);
        saveConfigToCloud('announcements', data.announcements);
      }
      showToast('Konfigurasi website berhasil diimpor & disinkronkan ke Cloud!', 'success');
      return true;
    } catch {
      showToast('File konfigurasi JSON tidak valid.', 'error');
      return false;
    }
  };

  const resetDemoData = async () => {
    await refreshCloudData();
    showToast('Data berhasil disinkronkan ulang dari Cloud Server!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        appRole: APP_ROLE,
        participantSiteUrl: PARTICIPANT_SITE_URL,
        adminSiteUrl: ADMIN_SITE_URL,
        mode,
        isAuthLoading,
        currentPage,
        pageParams,
        navigateTo,
        canGoBack,
        goBack,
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
        refreshCloudData,
        adminToggleStudentPackageAccess,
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
