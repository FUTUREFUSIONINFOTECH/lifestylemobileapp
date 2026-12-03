import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppDataState, INITIAL_APP_DATA } from '../data/seedData';
import {
  AnnouncementItem,
  AppNotification,
  ArticleItem,
  CommunityJoinRequest,
  CommunityPost,
  CourseItem,
  EbookItem,
  EnquiryItem,
  EnquiryStatus,
  InstituteSettings,
  PatientAccount,
  PurchaseOrder,
  QuestionnaireQuestion,
  QuestionnaireSubmission,
  TestimonialItem,
} from '../types/app';

const STORAGE_KEY = 'drli_android_demo_state_v1';
const ONBOARDED_KEY = 'drli_android_demo_onboarded_v1';

interface SessionState {
  role: 'guest' | 'patient' | 'admin';
  patientUid: string | null;
}

interface RegisterInput {
  fullName: string;
  email: string;
  mobile: string;
  age: number;
  gender: PatientAccount['gender'];
  address: string;
  password: string;
  consentAccepted: boolean;
}

interface AppContextValue {
  data: AppDataState;
  session: SessionState;
  currentPatient: PatientAccount | null;
  hasOnboarded: boolean;
  completeOnboarding: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  resetDemoData: () => void;

  // Auth
  registerPatient: (input: RegisterInput) => { ok: boolean; error?: string; patient?: PatientAccount };
  loginPatient: (identifier: string, password: string) => { ok: boolean; error?: string };
  resetPatientPassword: (identifier: string, newPassword: string) => { ok: boolean; error?: string };
  loginAdmin: (username: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updatePatientProfile: (uid: string, updates: Partial<PatientAccount>) => void;

  // Purchases & Learning
  completeSimulatedPurchase: (
    item: { id: string; title: string; type: 'Course' | 'eBook'; amount: number },
    paymentMethod: PurchaseOrder['paymentMethod']
  ) => PurchaseOrder | null;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  hasPurchased: (itemId: string) => boolean;
  getCourseProgress: (courseId: string) => { completed: number; total: number; percent: number };

  // Questionnaire
  submitQuestionnaire: (answers: { questionId: string; optionIndex: number }[]) => QuestionnaireSubmission | null;

  // Community, Testimonials, Enquiries, Notifications
  submitCommunityJoin: (name: string, email: string, topic: string) => void;
  submitCommunityPost: (authorName: string, topic: string, content: string) => { ok: boolean; error?: string };
  submitTestimonial: (displayName: string, programTag: string, story: string, type: 'Text' | 'Video') => void;
  submitEnquiry: (input: {
    name: string;
    email: string;
    phone: string;
    type: EnquiryItem['type'];
    subject: string;
    message: string;
  }) => EnquiryItem;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Super Admin CRUD
  adminUpdatePatient: (uid: string, updates: Partial<PatientAccount>) => void;
  adminSaveCourse: (course: CourseItem) => void;
  adminDeleteCourse: (id: string) => void;
  adminSaveEbook: (ebook: EbookItem) => void;
  adminDeleteEbook: (id: string) => void;
  adminUpdateEnquiryStatus: (id: string, status: EnquiryStatus, adminNote?: string) => void;
  adminSaveArticle: (article: ArticleItem) => void;
  adminDeleteArticle: (id: string) => void;
  adminAddAnnouncement: (ann: Omit<AnnouncementItem, 'id'>) => void;
  adminToggleAnnouncement: (id: string) => void;
  adminUpdateCommunityRequest: (id: string, status: CommunityJoinRequest['status']) => void;
  adminUpdateCommunityPost: (id: string, status: CommunityPost['status']) => void;
  adminSaveTestimonial: (item: TestimonialItem) => void;
  adminDeleteTestimonial: (id: string) => void;
  adminSaveQuestion: (question: QuestionnaireQuestion) => void;
  adminDeleteQuestion: (id: string) => void;
  adminUpdateSettings: (updates: Partial<InstituteSettings>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppDataState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as AppDataState;
    } catch {
      // ignore storage errors
    }
    return INITIAL_APP_DATA;
  });

  // Start every fresh app load as a guest so the login screen is displayed.
  // The active session is kept only in React state, not persisted to localStorage.
  const [session, setSession] = useState<SessionState>({
    role: 'guest',
    patientUid: null,
  });

  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const completeOnboarding = () => {
    setHasOnboarded(true);
    try {
      localStorage.setItem(ONBOARDED_KEY, 'true');
    } catch {
      // ignore
    }
  };

  const resetDemoData = () => {
    setData(INITIAL_APP_DATA);
    showToast('Demo data restored to defaults.');
  };

  const currentPatient =
    session.role === 'patient' && session.patientUid
      ? data.patients.find((p) => p.uid === session.patientUid) ?? null
      : null;

  const registerPatient = (input: RegisterInput) => {
    const emailNorm = input.email.trim().toLowerCase();
    const mobileNorm = input.mobile.replace(/\D/g, '');
    if (!input.consentAccepted) {
      return { ok: false, error: 'Please accept the educational & privacy consent checkbox.' };
    }
    if (mobileNorm.length < 8) {
      return { ok: false, error: 'Please enter a valid mobile number.' };
    }
    if (data.patients.some((p) => p.email.toLowerCase() === emailNorm || p.mobile === mobileNorm)) {
      return { ok: false, error: 'An account with this email or mobile number already exists.' };
    }
    const suffix = mobileNorm.slice(-8).padStart(8, '0');
    let uid = `DRLI${suffix}`;
    if (data.patients.some((p) => p.uid === uid)) {
      uid = `DRLI${Math.floor(10000000 + Math.random() * 89999999)}`;
    }
    const newPatient: PatientAccount = {
      uid,
      fullName: input.fullName.trim(),
      email: emailNorm,
      mobile: mobileNorm,
      age: Number(input.age) || 35,
      gender: input.gender,
      address: input.address.trim(),
      password: input.password,
      consentAccepted: input.consentAccepted,
      createdAt: new Date().toISOString(),
      accountStatus: 'Active',
    };
    const welcomeNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      uid,
      category: 'Announcement',
      title: `Welcome, ${newPatient.fullName}`,
      message: `Your Patient ID is ${uid}. Explore courses, eBooks, and the Wellness Questionnaire.`,
      createdAt: new Date().toISOString(),
      readByUids: [],
    };
    setData((prev) => ({
      ...prev,
      patients: [newPatient, ...prev.patients],
      notifications: [welcomeNotif, ...prev.notifications],
    }));
    setSession({ role: 'patient', patientUid: uid });
    return { ok: true, patient: newPatient };
  };

  const loginPatient = (identifier: string, password: string) => {
    const clean = identifier.trim().toLowerCase();
    const match = data.patients.find(
      (p) =>
        (p.uid.toLowerCase() === clean || p.email.toLowerCase() === clean || p.mobile === clean) &&
        p.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid User ID / Email or password.' };
    }
    if (match.accountStatus !== 'Active') {
      return {
        ok: false,
        error: `This demo account is currently ${match.accountStatus}. Contact Super Admin to activate it.`,
      };
    }
    setSession({ role: 'patient', patientUid: match.uid });
    return { ok: true };
  };

  const resetPatientPassword = (identifier: string, newPassword: string) => {
    const clean = identifier.trim().toLowerCase();
    const match = data.patients.find(
      (p) => p.uid.toLowerCase() === clean || p.email.toLowerCase() === clean || p.mobile === clean
    );
    if (!match) {
      return { ok: false, error: 'No registered patient account matched that email or User ID.' };
    }
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === match.uid ? { ...p, password: newPassword } : p)),
    }));
    return { ok: true };
  };

  const loginAdmin = (username: string, password: string) => {
    if (username.trim().toLowerCase() !== 'superadmin' || password !== data.settings.adminPassword) {
      return { ok: false, error: 'Invalid Super Admin credentials.' };
    }
    setSession({ role: 'admin', patientUid: null });
    return { ok: true };
  };

  const logout = () => {
    setSession({ role: 'guest', patientUid: null });
  };

  const updatePatientProfile = (uid: string, updates: Partial<PatientAccount>) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === uid ? { ...p, ...updates } : p)),
    }));
    showToast('Profile details updated.');
  };

  const hasPurchased = (itemId: string) => {
    if (!currentPatient) return false;
    return data.orders.some((o) => o.uid === currentPatient.uid && o.itemId === itemId);
  };

  const completeSimulatedPurchase = (
    item: { id: string; title: string; type: 'Course' | 'eBook'; amount: number },
    paymentMethod: PurchaseOrder['paymentMethod']
  ) => {
    if (!currentPatient) return null;
    const order: PurchaseOrder = {
      id: `ORD${Date.now()}`,
      uid: currentPatient.uid,
      patientName: currentPatient.fullName,
      itemId: item.id,
      itemTitle: item.title,
      itemType: item.type,
      amount: item.amount,
      paymentMethod,
      status: 'Simulated Payment Success',
      createdAt: new Date().toISOString(),
    };
    const purchaseNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      uid: currentPatient.uid,
      category: 'Purchase',
      title: `${item.type} Unlocked`,
      message: `${item.title} (${order.id}) has been added to your library.`,
      createdAt: new Date().toISOString(),
      readByUids: [],
    };
    setData((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      courses:
        item.type === 'Course'
          ? prev.courses.map((c) => (c.id === item.id ? { ...c, purchasesCount: c.purchasesCount + 1 } : c))
          : prev.courses,
      ebooks:
        item.type === 'eBook'
          ? prev.ebooks.map((b) => (b.id === item.id ? { ...b, purchasesCount: b.purchasesCount + 1 } : b))
          : prev.ebooks,
      notifications: [purchaseNotif, ...prev.notifications],
    }));
    return order;
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    if (!currentPatient) return;
    const key = `${currentPatient.uid}::${courseId}`;
    setData((prev) => {
      const existing = prev.completedLessons[key] || [];
      const next = existing.includes(lessonId)
        ? existing.filter((id) => id !== lessonId)
        : [...existing, lessonId];
      return {
        ...prev,
        completedLessons: {
          ...prev.completedLessons,
          [key]: next,
        },
      };
    });
  };

  const getCourseProgress = (courseId: string) => {
    const course = data.courses.find((c) => c.id === courseId);
    const total = course?.lessons.length || 0;
    if (!currentPatient || total === 0) return { completed: 0, total, percent: 0 };
    const key = `${currentPatient.uid}::${courseId}`;
    const completedIds = data.completedLessons[key] || [];
    const completed = completedIds.filter((id) => course?.lessons.some((l) => l.id === id)).length;
    return {
      completed,
      total,
      percent: Math.round((completed / total) * 100),
    };
  };

  const submitQuestionnaire = (answers: { questionId: string; optionIndex: number }[]) => {
    if (!currentPatient) return null;
    const answerRecords = answers.map((ans) => {
      const q = data.questions.find((item) => item.id === ans.questionId);
      const opt = q?.options[ans.optionIndex] || { letter: 'A' as const, label: '', score: 0 };
      return {
        questionId: ans.questionId,
        question: q?.prompt || '',
        optionLetter: opt.letter,
        optionLabel: opt.label,
        score: opt.score,
      };
    });
    const score = answerRecords.reduce((sum, a) => sum + a.score, 0);
    const maxScore = Math.max(1, data.questions.length * 4);
    const percent = Math.round((score / maxScore) * 100);
    const band =
      percent < 35
        ? 'Getting Started'
        : percent < 70
          ? 'Building Consistency'
          : 'Strong Self-Reported Habits';

    const submission: QuestionnaireSubmission = {
      id: `sub-${Date.now()}`,
      uid: currentPatient.uid,
      patientName: currentPatient.fullName,
      submittedAt: new Date().toISOString(),
      totalQuestions: data.questions.length,
      score,
      maxScore,
      percent,
      band,
      answers: answerRecords,
    };

    setData((prev) => ({
      ...prev,
      submissions: [submission, ...prev.submissions],
    }));
    showToast('Wellness questionnaire saved to your history.');
    return submission;
  };

  const submitCommunityJoin = (name: string, email: string, topic: string) => {
    const req: CommunityJoinRequest = {
      id: `creq-${Date.now()}`,
      uid: currentPatient?.uid,
      name: name.trim(),
      email: email.trim(),
      topic: topic.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      communityRequests: [req, ...prev.communityRequests],
    }));
    showToast('Community join request sent for moderator review.');
  };

  const submitCommunityPost = (authorName: string, topic: string, content: string) => {
    // Prevent sharing obvious private medical identifiers / reports publicly
    const lower = content.toLowerCase();
    const medicalKeywords = ['hba1c', 'prescription', 'lab report', 'blood test report', 'aadhaar', 'mrn'];
    if (medicalKeywords.some((kw) => lower.includes(kw))) {
      return {
        ok: false,
        error:
          'For your privacy, please do not share personal medical records, lab reports, or prescriptions in public community posts. Use private Counselling Enquiries instead.',
      };
    }
    const post: CommunityPost = {
      id: `cpost-${Date.now()}`,
      uid: currentPatient?.uid,
      authorName: authorName.trim(),
      topic,
      content: content.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      communityPosts: [post, ...prev.communityPosts],
    }));
    showToast('Post submitted to moderation queue.');
    return { ok: true };
  };

  const submitTestimonial = (
    displayName: string,
    programTag: string,
    story: string,
    type: 'Text' | 'Video'
  ) => {
    const item: TestimonialItem = {
      id: `test-${Date.now()}`,
      displayName: displayName.trim(),
      programTag,
      story: story.trim(),
      type,
      status: 'Pending',
      isSample: false,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      testimonials: [item, ...prev.testimonials],
    }));
    showToast('Experience submitted for Super Admin review.');
  };

  const submitEnquiry = (input: {
    name: string;
    email: string;
    phone: string;
    type: EnquiryItem['type'];
    subject: string;
    message: string;
  }) => {
    const item: EnquiryItem = {
      id: `enq-${Date.now()}`,
      uid: currentPatient?.uid,
      name: input.name.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      type: input.type,
      subject: input.subject.trim() || input.type,
      message: input.message.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      uid: currentPatient?.uid,
      category: 'Enquiry',
      title: 'Enquiry Received',
      message: `Your ${input.type} "${item.subject}" has been logged with status Pending.`,
      createdAt: new Date().toISOString(),
      readByUids: [],
    };
    setData((prev) => ({
      ...prev,
      enquiries: [item, ...prev.enquiries],
      notifications: currentPatient ? [notif, ...prev.notifications] : prev.notifications,
    }));
    showToast('Enquiry submitted successfully.');
    return item;
  };

  const markNotificationRead = (id: string) => {
    const uid = currentPatient?.uid || 'guest';
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id && !n.readByUids.includes(uid)
          ? { ...n, readByUids: [...n.readByUids, uid] }
          : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    const uid = currentPatient?.uid || 'guest';
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.readByUids.includes(uid) ? n : { ...n, readByUids: [...n.readByUids, uid] }
      ),
    }));
    showToast('All notifications marked as read.');
  };

  // Super Admin CRUD handlers
  const adminUpdatePatient = (uid: string, updates: Partial<PatientAccount>) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === uid ? { ...p, ...updates } : p)),
    }));
    showToast('Patient record updated.');
  };

  const adminSaveCourse = (course: CourseItem) => {
    setData((prev) => {
      const exists = prev.courses.some((c) => c.id === course.id);
      const courses = exists
        ? prev.courses.map((c) => (c.id === course.id ? course : c))
        : [course, ...prev.courses];
      const notif: AppNotification | null =
        !exists && course.published
          ? {
              id: `notif-${Date.now()}`,
              category: 'Course',
              title: `New Course: ${course.title}`,
              message: `Explore our latest ${course.category} program now available in Courses.`,
              createdAt: new Date().toISOString(),
              readByUids: [],
            }
          : null;
      return {
        ...prev,
        courses,
        notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
      };
    });
    showToast('Course saved.');
  };

  const adminDeleteCourse = (id: string) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== id),
    }));
    showToast('Course deleted.');
  };

  const adminSaveEbook = (ebook: EbookItem) => {
    setData((prev) => {
      const exists = prev.ebooks.some((b) => b.id === ebook.id);
      return {
        ...prev,
        ebooks: exists
          ? prev.ebooks.map((b) => (b.id === ebook.id ? ebook : b))
          : [ebook, ...prev.ebooks],
      };
    });
    showToast('eBook saved.');
  };

  const adminDeleteEbook = (id: string) => {
    setData((prev) => ({
      ...prev,
      ebooks: prev.ebooks.filter((b) => b.id !== id),
    }));
    showToast('eBook deleted.');
  };

  const adminUpdateEnquiryStatus = (id: string, status: EnquiryStatus, adminNote?: string) => {
    setData((prev) => {
      const target = prev.enquiries.find((e) => e.id === id);
      const updated = prev.enquiries.map((e) =>
        e.id === id ? { ...e, status, adminNote: adminNote ?? e.adminNote } : e
      );
      const notif: AppNotification | null = target?.uid
        ? {
            id: `notif-${Date.now()}`,
            uid: target.uid,
            category: 'Enquiry',
            title: `Enquiry Update: ${status}`,
            message: `Your enquiry "${target.subject}" was updated to ${status}.`,
            createdAt: new Date().toISOString(),
            readByUids: [],
          }
        : null;
      return {
        ...prev,
        enquiries: updated,
        notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
      };
    });
    showToast(`Enquiry marked as ${status}.`);
  };

  const adminSaveArticle = (article: ArticleItem) => {
    setData((prev) => {
      const exists = prev.articles.some((a) => a.id === article.id);
      return {
        ...prev,
        articles: exists
          ? prev.articles.map((a) => (a.id === article.id ? article : a))
          : [article, ...prev.articles],
      };
    });
    showToast('Article saved.');
  };

  const adminDeleteArticle = (id: string) => {
    setData((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
    showToast('Article deleted.');
  };

  const adminAddAnnouncement = (ann: Omit<AnnouncementItem, 'id'>) => {
    const newAnn: AnnouncementItem = { ...ann, id: `ann-${Date.now()}` };
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      category: 'Announcement',
      title: ann.title,
      message: ann.body,
      createdAt: new Date().toISOString(),
      readByUids: [],
    };
    setData((prev) => ({
      ...prev,
      announcements: [newAnn, ...prev.announcements],
      notifications: [notif, ...prev.notifications],
      settings: ann.active
        ? { ...prev.settings, announcementBanner: `${ann.title}: ${ann.body}` }
        : prev.settings,
    }));
    showToast('Announcement published to patients.');
  };

  const adminToggleAnnouncement = (id: string) => {
    setData((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
    }));
  };

  const adminUpdateCommunityRequest = (id: string, status: CommunityJoinRequest['status']) => {
    setData((prev) => ({
      ...prev,
      communityRequests: prev.communityRequests.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
    showToast(`Community request ${status.toLowerCase()}.`);
  };

  const adminUpdateCommunityPost = (id: string, status: CommunityPost['status']) => {
    setData((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
    showToast(`Community post ${status.toLowerCase()}.`);
  };

  const adminSaveTestimonial = (item: TestimonialItem) => {
    setData((prev) => {
      const exists = prev.testimonials.some((t) => t.id === item.id);
      return {
        ...prev,
        testimonials: exists
          ? prev.testimonials.map((t) => (t.id === item.id ? item : t))
          : [item, ...prev.testimonials],
      };
    });
    showToast('Testimonial updated.');
  };

  const adminDeleteTestimonial = (id: string) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
    showToast('Testimonial removed.');
  };

  const adminSaveQuestion = (question: QuestionnaireQuestion) => {
    setData((prev) => {
      const exists = prev.questions.some((q) => q.id === question.id);
      return {
        ...prev,
        questions: exists
          ? prev.questions.map((q) => (q.id === question.id ? question : q))
          : [...prev.questions, question],
      };
    });
    showToast('Questionnaire question saved.');
  };

  const adminDeleteQuestion = (id: string) => {
    setData((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== id),
    }));
    showToast('Question deleted.');
  };

  const adminUpdateSettings = (updates: Partial<InstituteSettings>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
    showToast('Institute settings updated.');
  };

  return (
    <AppContext.Provider
      value={{
        data,
        session,
        currentPatient,
        hasOnboarded,
        completeOnboarding,
        toastMessage,
        showToast,
        resetDemoData,
        registerPatient,
        loginPatient,
        resetPatientPassword,
        loginAdmin,
        logout,
        updatePatientProfile,
        completeSimulatedPurchase,
        toggleLessonComplete,
        hasPurchased,
        getCourseProgress,
        submitQuestionnaire,
        submitCommunityJoin,
        submitCommunityPost,
        submitTestimonial,
        submitEnquiry,
        markNotificationRead,
        markAllNotificationsRead,
        adminUpdatePatient,
        adminSaveCourse,
        adminDeleteCourse,
        adminSaveEbook,
        adminDeleteEbook,
        adminUpdateEnquiryStatus,
        adminSaveArticle,
        adminDeleteArticle,
        adminAddAnnouncement,
        adminToggleAnnouncement,
        adminUpdateCommunityRequest,
        adminUpdateCommunityPost,
        adminSaveTestimonial,
        adminDeleteTestimonial,
        adminSaveQuestion,
        adminDeleteQuestion,
        adminUpdateSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
