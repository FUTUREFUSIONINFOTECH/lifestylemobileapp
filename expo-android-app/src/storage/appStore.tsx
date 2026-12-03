import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_EXPO_DATA } from '../data/seedData';
import {
  AppDataState,
  CourseItem,
  EbookItem,
  EnquiryItem,
  EnquiryStatus,
  InstituteSettings,
  PatientAccount,
  PurchaseOrder,
  QuestionnaireQuestion,
  QuestionnaireSubmission,
} from '../types';

const DATA_KEY = 'drli_expo_data_v1';
const SESSION_KEY = 'drli_expo_session_v1';
const ONBOARDED_KEY = 'drli_expo_onboarded_v1';

interface SessionState {
  role: 'guest' | 'patient' | 'admin';
  patientUid: string | null;
}

interface ExpoStoreContextValue {
  ready: boolean;
  data: AppDataState;
  session: SessionState;
  currentPatient: PatientAccount | null;
  hasOnboarded: boolean;
  completeOnboarding: () => Promise<void>;
  registerPatient: (input: Omit<PatientAccount, 'uid' | 'createdAt' | 'accountStatus'>) => {
    ok: boolean;
    error?: string;
    patient?: PatientAccount;
  };
  loginPatient: (id: string, pass: string) => { ok: boolean; error?: string };
  resetPatientPassword: (id: string, newPass: string) => { ok: boolean; error?: string };
  loginAdmin: (user: string, pass: string) => { ok: boolean; error?: string };
  logout: () => void;
  updatePatientProfile: (uid: string, updates: Partial<PatientAccount>) => void;
  completeSimulatedPurchase: (
    item: { id: string; title: string; type: 'Course' | 'eBook'; amount: number },
    paymentMethod: PurchaseOrder['paymentMethod']
  ) => PurchaseOrder | null;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  hasPurchased: (itemId: string) => boolean;
  submitQuestionnaire: (
    answers: { questionId: string; optionIndex: number }[]
  ) => QuestionnaireSubmission | null;
  submitEnquiry: (input: {
    name: string;
    email: string;
    phone: string;
    type: EnquiryItem['type'];
    subject: string;
    message: string;
  }) => void;
  submitCommunityJoin: (name: string, email: string, topic: string) => void;
  submitCommunityPost: (authorName: string, topic: string, content: string) => { ok: boolean; error?: string };
  submitTestimonial: (displayName: string, programTag: string, story: string, type: 'Text' | 'Video') => void;
  markAllNotificationsRead: () => void;
  adminUpdatePatient: (uid: string, updates: Partial<PatientAccount>) => void;
  adminSaveCourse: (course: CourseItem) => void;
  adminDeleteCourse: (id: string) => void;
  adminSaveEbook: (ebook: EbookItem) => void;
  adminDeleteEbook: (id: string) => void;
  adminUpdateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  adminSaveQuestion: (question: QuestionnaireQuestion) => void;
  adminDeleteQuestion: (id: string) => void;
  adminUpdateSettings: (updates: Partial<InstituteSettings>) => void;
  resetDemoData: () => void;
}

const ExpoStoreContext = createContext<ExpoStoreContextValue | null>(null);

export function ExpoStoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<AppDataState>(INITIAL_EXPO_DATA);
  const [session, setSession] = useState<SessionState>({ role: 'guest', patientUid: null });
  const [hasOnboarded, setHasOnboarded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [rawData, rawSession, rawOnb] = await Promise.all([
          AsyncStorage.getItem(DATA_KEY),
          AsyncStorage.getItem(SESSION_KEY),
          AsyncStorage.getItem(ONBOARDED_KEY),
        ]);
        if (rawData) setData(JSON.parse(rawData));
        if (rawSession) setSession(JSON.parse(rawSession));
        if (rawOnb === 'true') setHasOnboarded(true);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(DATA_KEY, JSON.stringify(data)).catch(() => {});
    }
  }, [data, ready]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session)).catch(() => {});
    }
  }, [session, ready]);

  const currentPatient =
    session.role === 'patient' && session.patientUid
      ? data.patients.find((p) => p.uid === session.patientUid) ?? null
      : null;

  const completeOnboarding = async () => {
    setHasOnboarded(true);
    await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
  };

  const registerPatient = (input: Omit<PatientAccount, 'uid' | 'createdAt' | 'accountStatus'>) => {
    const emailNorm = input.email.trim().toLowerCase();
    const mobileNorm = input.mobile.replace(/\D/g, '');
    if (!input.consentAccepted) {
      return { ok: false, error: 'Consent checkbox is required.' };
    }
    if (data.patients.some((p) => p.email.toLowerCase() === emailNorm || p.mobile === mobileNorm)) {
      return { ok: false, error: 'Account already exists for this email or mobile.' };
    }
    const uid = `DRLI${mobileNorm.slice(-8).padStart(8, '0')}`;
    const patient: PatientAccount = {
      ...input,
      email: emailNorm,
      mobile: mobileNorm,
      uid,
      createdAt: new Date().toISOString(),
      accountStatus: 'Active',
    };
    setData((prev) => ({ ...prev, patients: [patient, ...prev.patients] }));
    setSession({ role: 'patient', patientUid: uid });
    return { ok: true, patient };
  };

  const loginPatient = (id: string, pass: string) => {
    const clean = id.trim().toLowerCase();
    const found = data.patients.find(
      (p) => (p.uid.toLowerCase() === clean || p.email.toLowerCase() === clean || p.mobile === clean) && p.password === pass
    );
    if (!found) return { ok: false, error: 'Invalid credentials.' };
    if (found.accountStatus !== 'Active') {
      return { ok: false, error: `Account is ${found.accountStatus}. Contact Super Admin.` };
    }
    setSession({ role: 'patient', patientUid: found.uid });
    return { ok: true };
  };

  const resetPatientPassword = (id: string, newPass: string) => {
    const clean = id.trim().toLowerCase();
    const found = data.patients.find(
      (p) => p.uid.toLowerCase() === clean || p.email.toLowerCase() === clean
    );
    if (!found) return { ok: false, error: 'Patient account not found.' };
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === found.uid ? { ...p, password: newPass } : p)),
    }));
    return { ok: true };
  };

  const loginAdmin = (user: string, pass: string) => {
    if (user.trim().toLowerCase() !== 'superadmin' || pass !== data.settings.adminPassword) {
      return { ok: false, error: 'Invalid Super Admin credentials.' };
    }
    setSession({ role: 'admin', patientUid: null });
    return { ok: true };
  };

  const logout = () => setSession({ role: 'guest', patientUid: null });

  const updatePatientProfile = (uid: string, updates: Partial<PatientAccount>) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === uid ? { ...p, ...updates } : p)),
    }));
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
    }));
    return order;
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    if (!currentPatient) return;
    const key = `${currentPatient.uid}::${courseId}`;
    setData((prev) => {
      const curr = prev.completedLessons[key] || [];
      const next = curr.includes(lessonId) ? curr.filter((x) => x !== lessonId) : [...curr, lessonId];
      return { ...prev, completedLessons: { ...prev.completedLessons, [key]: next } };
    });
  };

  const submitQuestionnaire = (answers: { questionId: string; optionIndex: number }[]) => {
    if (!currentPatient) return null;
    const records = answers.map((a) => {
      const q = data.questions.find((item) => item.id === a.questionId);
      const opt = q?.options[a.optionIndex] || { letter: 'A', label: '', score: 0 };
      return {
        questionId: a.questionId,
        question: q?.prompt || '',
        optionLetter: opt.letter,
        optionLabel: opt.label,
        score: opt.score,
      };
    });
    const score = records.reduce((s, r) => s + r.score, 0);
    const maxScore = Math.max(1, data.questions.length * 4);
    const percent = Math.round((score / maxScore) * 100);
    const band =
      percent < 35 ? 'Getting Started' : percent < 70 ? 'Building Consistency' : 'Strong Self-Reported Habits';
    const sub: QuestionnaireSubmission = {
      id: `sub-${Date.now()}`,
      uid: currentPatient.uid,
      patientName: currentPatient.fullName,
      submittedAt: new Date().toISOString(),
      totalQuestions: data.questions.length,
      score,
      maxScore,
      percent,
      band,
      answers: records,
    };
    setData((prev) => ({ ...prev, submissions: [sub, ...prev.submissions] }));
    return sub;
  };

  const submitEnquiry = (input: {
    name: string;
    email: string;
    phone: string;
    type: EnquiryItem['type'];
    subject: string;
    message: string;
  }) => {
    const enq: EnquiryItem = {
      id: `enq-${Date.now()}`,
      uid: currentPatient?.uid,
      ...input,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({ ...prev, enquiries: [enq, ...prev.enquiries] }));
  };

  const submitCommunityJoin = (name: string, email: string, topic: string) => {
    setData((prev) => ({
      ...prev,
      communityRequests: [
        {
          id: `creq-${Date.now()}`,
          uid: currentPatient?.uid,
          name,
          email,
          topic,
          status: 'Pending',
          createdAt: new Date().toISOString(),
        },
        ...prev.communityRequests,
      ],
    }));
  };

  const submitCommunityPost = (authorName: string, topic: string, content: string) => {
    const lower = content.toLowerCase();
    if (['hba1c', 'prescription', 'lab report'].some((k) => lower.includes(k))) {
      return { ok: false, error: 'Do not share private medical records publicly.' };
    }
    setData((prev) => ({
      ...prev,
      communityPosts: [
        {
          id: `cpost-${Date.now()}`,
          authorName,
          topic,
          content,
          status: 'Pending',
          createdAt: new Date().toISOString(),
        },
        ...prev.communityPosts,
      ],
    }));
    return { ok: true };
  };

  const submitTestimonial = (displayName: string, programTag: string, story: string, type: 'Text' | 'Video') => {
    setData((prev) => ({
      ...prev,
      testimonials: [
        {
          id: `test-${Date.now()}`,
          displayName,
          programTag,
          story,
          type,
          status: 'Pending',
          isSample: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.testimonials,
      ],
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
  };

  const adminUpdatePatient = (uid: string, updates: Partial<PatientAccount>) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.uid === uid ? { ...p, ...updates } : p)),
    }));
  };

  const adminSaveCourse = (course: CourseItem) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.some((c) => c.id === course.id)
        ? prev.courses.map((c) => (c.id === course.id ? course : c))
        : [course, ...prev.courses],
    }));
  };

  const adminDeleteCourse = (id: string) => {
    setData((prev) => ({ ...prev, courses: prev.courses.filter((c) => c.id !== id) }));
  };

  const adminSaveEbook = (ebook: EbookItem) => {
    setData((prev) => ({
      ...prev,
      ebooks: prev.ebooks.some((b) => b.id === ebook.id)
        ? prev.ebooks.map((b) => (b.id === ebook.id ? ebook : b))
        : [ebook, ...prev.ebooks],
    }));
  };

  const adminDeleteEbook = (id: string) => {
    setData((prev) => ({ ...prev, ebooks: prev.ebooks.filter((b) => b.id !== id) }));
  };

  const adminUpdateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setData((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  };

  const adminSaveQuestion = (question: QuestionnaireQuestion) => {
    setData((prev) => ({
      ...prev,
      questions: prev.questions.some((q) => q.id === question.id)
        ? prev.questions.map((q) => (q.id === question.id ? question : q))
        : [...prev.questions, question],
    }));
  };

  const adminDeleteQuestion = (id: string) => {
    setData((prev) => ({ ...prev, questions: prev.questions.filter((q) => q.id !== id) }));
  };

  const adminUpdateSettings = (updates: Partial<InstituteSettings>) => {
    setData((prev) => ({ ...prev, settings: { ...prev.settings, ...updates } }));
  };

  const resetDemoData = () => setData(INITIAL_EXPO_DATA);

  return (
    <ExpoStoreContext.Provider
      value={{
        ready,
        data,
        session,
        currentPatient,
        hasOnboarded,
        completeOnboarding,
        registerPatient,
        loginPatient,
        resetPatientPassword,
        loginAdmin,
        logout,
        updatePatientProfile,
        completeSimulatedPurchase,
        toggleLessonComplete,
        hasPurchased,
        submitQuestionnaire,
        submitEnquiry,
        submitCommunityJoin,
        submitCommunityPost,
        submitTestimonial,
        markAllNotificationsRead,
        adminUpdatePatient,
        adminSaveCourse,
        adminDeleteCourse,
        adminSaveEbook,
        adminDeleteEbook,
        adminUpdateEnquiryStatus,
        adminSaveQuestion,
        adminDeleteQuestion,
        adminUpdateSettings,
        resetDemoData,
      }}
    >
      {children}
    </ExpoStoreContext.Provider>
  );
}

export function useExpoStore() {
  const ctx = useContext(ExpoStoreContext);
  if (!ctx) throw new Error('useExpoStore must be used inside ExpoStoreProvider');
  return ctx;
}
