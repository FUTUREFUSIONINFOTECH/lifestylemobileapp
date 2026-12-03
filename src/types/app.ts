export type AccountStatus = 'Active' | 'Inactive' | 'Disabled';

export interface PatientAccount {
  uid: string;
  fullName: string;
  email: string;
  mobile: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  address: string;
  password: string;
  consentAccepted: boolean;
  createdAt: string;
  accountStatus: AccountStatus;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  videoLabel: string;
  keyTakeaways: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  category: 'Lifestyle' | 'Wellness' | 'Stress Management' | 'Personal Development';
  price: number;
  description: string;
  thumbnail: string;
  instructor: string;
  published: boolean;
  purchasesCount: number;
  lessons: CourseLesson[];
  clinicalNote?: string;
}

export interface EbookChapter {
  title: string;
  content: string;
}

export interface EbookItem {
  id: string;
  title: string;
  author: string;
  price: number;
  description: string;
  coverImage: string;
  pdfFileName: string;
  published: boolean;
  purchasesCount: number;
  pagesCount: number;
  chapters: EbookChapter[];
}

export interface PurchaseOrder {
  id: string;
  uid: string;
  patientName: string;
  itemId: string;
  itemTitle: string;
  itemType: 'Course' | 'eBook';
  amount: number;
  paymentMethod: 'UPI (Demo)' | 'Debit / Credit Card (Demo)' | 'NetBanking (Demo)';
  status: 'Simulated Payment Success';
  createdAt: string;
}

export interface QuestionnaireOption {
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
  score: number;
}

export interface QuestionnaireQuestion {
  id: string;
  prompt: string;
  options: QuestionnaireOption[];
}

export interface QuestionnaireAnswerRecord {
  questionId: string;
  question: string;
  optionLetter: 'A' | 'B' | 'C' | 'D' | 'E';
  optionLabel: string;
  score: number;
}

export interface QuestionnaireSubmission {
  id: string;
  uid: string;
  patientName: string;
  submittedAt: string;
  totalQuestions: number;
  score: number;
  maxScore: number;
  percent: number;
  band: string;
  answers: QuestionnaireAnswerRecord[];
}

export interface ArticleItem {
  id: string;
  title: string;
  category: 'Lifestyle' | 'Nutrition' | 'Stress Management' | 'Institute News';
  readTime: string;
  publishedAt: string;
  image?: string;
  body: string;
  published: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  date: string;
  body: string;
  active: boolean;
}

export interface CommunityJoinRequest {
  id: string;
  uid?: string;
  name: string;
  email: string;
  topic: string;
  status: 'Pending' | 'Approved' | 'Declined';
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  uid?: string;
  authorName: string;
  topic: string;
  content: string;
  status: 'Pending' | 'Approved' | 'Hidden';
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  displayName: string;
  type: 'Text' | 'Video';
  story: string;
  programTag: string;
  videoFileName?: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  isSample: boolean;
  createdAt: string;
}

export type EnquiryStatus = 'Pending' | 'Contacted' | 'Completed';

export interface EnquiryItem {
  id: string;
  uid?: string;
  name: string;
  email: string;
  phone: string;
  type: 'Course Enquiry' | 'Workshop Enquiry' | 'Counselling' | 'Contact';
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  adminNote?: string;
}

export interface AppNotification {
  id: string;
  uid?: string; // undefined = broadcast to all patients
  category: 'Course' | 'Purchase' | 'Announcement' | 'Enquiry';
  title: string;
  message: string;
  createdAt: string;
  readByUids: string[];
}

export interface InstituteSettings {
  instituteName: string;
  shortName: string;
  tagline: string;
  announcementBanner: string;
  supportEmail: string;
  supportPhone: string;
  address: string;
  medicalDisclaimer: string;
  questionnaireEnabled: boolean;
  adminPassword: string;
  adminDisplayName: string;
}

export type PatientTab = 'home' | 'courses' | 'ebooks' | 'activity' | 'profile';
export type AdminTab = 'dashboard' | 'catalog' | 'patients' | 'operations' | 'settings';
