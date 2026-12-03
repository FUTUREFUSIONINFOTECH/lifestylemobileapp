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
  keyTakeaways: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  category: 'Lifestyle' | 'Wellness' | 'Stress Management' | 'Personal Development';
  price: number;
  description: string;
  instructor: string;
  published: boolean;
  purchasesCount: number;
  lessons: CourseLesson[];
  clinicalNote?: string;
}

export interface EbookItem {
  id: string;
  title: string;
  author: string;
  price: number;
  description: string;
  pdfFileName: string;
  published: boolean;
  purchasesCount: number;
  pagesCount: number;
  chapters: { title: string; content: string }[];
}

export interface PurchaseOrder {
  id: string;
  uid: string;
  patientName: string;
  itemId: string;
  itemTitle: string;
  itemType: 'Course' | 'eBook';
  amount: number;
  paymentMethod: 'UPI (Demo)' | 'Card (Demo)' | 'NetBanking (Demo)';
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
  answers: {
    questionId: string;
    question: string;
    optionLetter: string;
    optionLabel: string;
    score: number;
  }[];
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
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
  programTag: string;
  story: string;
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
  uid?: string;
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
  medicalDisclaimer: string;
  questionnaireEnabled: boolean;
  adminPassword: string;
}

export interface AppDataState {
  patients: PatientAccount[];
  courses: CourseItem[];
  ebooks: EbookItem[];
  orders: PurchaseOrder[];
  completedLessons: Record<string, string[]>;
  questions: QuestionnaireQuestion[];
  submissions: QuestionnaireSubmission[];
  articles: ArticleItem[];
  announcements: AnnouncementItem[];
  communityRequests: CommunityJoinRequest[];
  communityPosts: CommunityPost[];
  testimonials: TestimonialItem[];
  enquiries: EnquiryItem[];
  notifications: AppNotification[];
  settings: InstituteSettings;
}
