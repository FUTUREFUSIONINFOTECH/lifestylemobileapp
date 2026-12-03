import {
  AnnouncementItem,
  AppNotification,
  ArticleItem,
  CommunityJoinRequest,
  CommunityPost,
  CourseItem,
  EbookItem,
  EnquiryItem,
  InstituteSettings,
  PatientAccount,
  PurchaseOrder,
  QuestionnaireQuestion,
  QuestionnaireSubmission,
  TestimonialItem,
} from '../types/app';

export interface AppDataState {
  patients: PatientAccount[];
  courses: CourseItem[];
  ebooks: EbookItem[];
  orders: PurchaseOrder[];
  completedLessons: Record<string, string[]>; // key: `${uid}::${courseId}` -> lessonIds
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

export const INITIAL_SETTINGS: InstituteSettings = {
  instituteName: 'Diabetes Reversal Lifestyle Institute',
  shortName: 'Healthy Lifestyle Institute',
  tagline: 'Evidence-informed lifestyle education, guided wellbeing programs, and holistic support.',
  announcementBanner:
    'New Cohort Open: Lifestyle Awareness & Diabetes Education Workshop — Enquire inside the app.',
  supportEmail: 'care@lifestyleinstitute.demo',
  supportPhone: '+91 98400 12345',
  address: 'Wellness Education Centre, Bengaluru, Karnataka, India',
  medicalDisclaimer:
    'Educational information only. This application does not diagnose, treat, cure, or guarantee reversal of diabetes or any medical condition. Never stop prescribed medication without consulting your treating clinician.',
  questionnaireEnabled: true,
  adminPassword: 'Admin@123',
  adminDisplayName: 'Institute Super Admin',
};

export const SEED_PATIENTS: PatientAccount[] = [
  {
    uid: 'DRLI98765432',
    fullName: 'Ananya Rao',
    email: 'ananya.rao@example.com',
    mobile: '9876543210',
    age: 42,
    gender: 'Female',
    address: 'Indiranagar, Bengaluru, Karnataka',
    password: 'Patient@123',
    consentAccepted: true,
    createdAt: '2026-10-14T09:30:00.000Z',
    accountStatus: 'Active',
  },
  {
    uid: 'DRLI98451209',
    fullName: 'Rajeshwari Nair',
    email: 'rajeshwari.n@example.com',
    mobile: '9845120987',
    age: 51,
    gender: 'Female',
    address: 'Kochi, Kerala',
    password: 'Patient@123',
    consentAccepted: true,
    createdAt: '2026-11-02T11:15:00.000Z',
    accountStatus: 'Active',
  },
  {
    uid: 'DRLI99012345',
    fullName: 'Vikram Deshmukh',
    email: 'vikram.d@example.com',
    mobile: '9901234567',
    age: 47,
    gender: 'Male',
    address: 'Pune, Maharashtra',
    password: 'Patient@123',
    consentAccepted: true,
    createdAt: '2026-11-18T14:40:00.000Z',
    accountStatus: 'Active',
  },
];

export const SEED_COURSES: CourseItem[] = [
  {
    id: 'course-diabetes-reversal',
    title: 'Diabetes Reversal',
    category: 'Lifestyle',
    price: 2499,
    description:
      'Comprehensive lifestyle education program covering balanced glycemic nutrition, sustainable daily movement, restorative sleep architecture, and mindful stress regulation. Designed to complement clinical care.',
    thumbnail: '/src/assets/images/course_diabetes_reversal_1796219431821.jpg',
    instructor: 'Dr. Kavitha Menon · Lifestyle Educator',
    published: true,
    purchasesCount: 18,
    clinicalNote:
      'Educational lifestyle curriculum only. Always coordinate medication or clinical changes with your physician.',
    lessons: [
      {
        id: 'dr-l1',
        title: 'Foundations of Metabolic Wellbeing',
        duration: '14:20',
        summary: 'How daily nutrition timing, sleep consistency, and gentle movement influence insulin sensitivity.',
        videoLabel: 'Module 01 · Video Lecture',
        keyTakeaways: [
          'Understanding post-meal glucose curves in everyday routines',
          'Why sustainable habit stacking outperforms crash diets',
          'Building a personal daily observation log',
        ],
      },
      {
        id: 'dr-l2',
        title: 'Balanced Plate & Mindful Food Choices',
        duration: '18:45',
        summary: 'Practical fiber-first meal sequencing and whole-food swaps tailored for Indian home cooking.',
        videoLabel: 'Module 02 · Nutrition Guide',
        keyTakeaways: [
          'The 50% non-starchy vegetable plate foundation',
          'Pairing complex carbohydrates with protein and healthy fats',
          'Hydration timing and mindful chewing habits',
        ],
      },
      {
        id: 'dr-l3',
        title: 'Post-Meal Movement & Daily Activity',
        duration: '12:10',
        summary: 'Safe, accessible 10-minute post-meal walks and low-impact strength routines for any age.',
        videoLabel: 'Module 03 · Guided Routine',
        keyTakeaways: [
          '10-minute walking window after lunch and dinner',
          'Seated mobility breaks during desk work',
          'Tracking consistency without joint strain',
        ],
      },
      {
        id: 'dr-l4',
        title: 'Sleep Hygiene & Cortisol Regulation',
        duration: '15:30',
        summary: 'Evening wind-down habits that support overnight metabolic recovery and calm mornings.',
        videoLabel: 'Module 04 · Recovery Lab',
        keyTakeaways: [
          'Consistent sleep-wake anchor times',
          'Evening screen light reduction and breathing cadence',
          'Preparing a weekly lifestyle review checklist',
        ],
      },
    ],
  },
  {
    id: 'course-bp-relief',
    title: 'BP / Hypertension Relief',
    category: 'Wellness',
    price: 1999,
    description:
      'Structured educational course focused on heart-friendly daily habits, sodium awareness, slow diaphragmatic breathing, and restorative movement to support healthy blood pressure routines.',
    thumbnail: '/src/assets/images/article_healthy_habits_1796219432757.jpg',
    instructor: 'Arvind Krishnan · Wellness Coach',
    published: true,
    purchasesCount: 12,
    lessons: [
      {
        id: 'bp-l1',
        title: 'Daily Habits & Vascular Calm',
        duration: '13:15',
        summary: 'Connecting stress triggers, hydration, and salt balance with everyday vascular wellness.',
        videoLabel: 'Module 01 · Overview',
        keyTakeaways: [
          'Reading everyday food labels for hidden sodium',
          'Potassium-rich whole food additions',
          'Consistent morning check-in routines',
        ],
      },
      {
        id: 'bp-l2',
        title: 'Slow Breathing & Autonomic Balance',
        duration: '11:40',
        summary: 'Guided 4-7-8 and paced exhalation practices to ease afternoon tension.',
        videoLabel: 'Module 02 · Breathwork',
        keyTakeaways: [
          'Six-breaths-per-minute relaxation cadence',
          'Desk reset routine during busy workdays',
        ],
      },
      {
        id: 'bp-l3',
        title: 'Gentle Endurance & Evening Wind-Down',
        duration: '16:05',
        summary: 'Building a sustainable 30-minute daily walking habit and calmer evenings.',
        videoLabel: 'Module 03 · Movement',
        keyTakeaways: [
          'Pacing aerobic effort safely',
          'Caffeine cut-off timing for deeper sleep',
        ],
      },
    ],
  },
  {
    id: 'course-paralysis-remedies',
    title: 'Paralysis Remedies',
    category: 'Wellness',
    price: 2999,
    description:
      'Supportive rehabilitation lifestyle education and caregiver guidance module. Content is designed for educational orientation alongside active clinical physiotherapy.',
    thumbnail: '/src/assets/images/course_stress_relief_1796219431337.jpg',
    instructor: 'Institute Care Panel',
    published: true,
    purchasesCount: 4,
    clinicalNote:
      'Course listing requires individualized clinical review. Always follow your neurologist and physiotherapist plan.',
    lessons: [
      {
        id: 'pr-l1',
        title: 'Caregiver Orientation & Safe Environment',
        duration: '15:00',
        summary: 'Setting up supportive home routines and comfort positioning under medical guidance.',
        videoLabel: 'Module 01 · Orientation',
        keyTakeaways: [
          'Safe daily care checklists for families',
          'Coordinating schedules with clinical therapists',
        ],
      },
      {
        id: 'pr-l2',
        title: 'Emotional Resilience & Patience Routines',
        duration: '14:10',
        summary: 'Supporting caregiver wellbeing and hopeful, structured daily encouragement.',
        videoLabel: 'Module 02 · Support',
        keyTakeaways: [
          'Preventing caregiver burnout',
          'Tracking small functional milestones',
        ],
      },
    ],
  },
  {
    id: 'course-pregnancy-stress',
    title: 'Pregnancy Stress Relief',
    category: 'Stress Management',
    price: 1499,
    description:
      'Gentle emotional wellbeing and stress-management guidance tailored especially for expectant mothers and mothers raising special needs children.',
    thumbnail: '/src/assets/images/course_stress_relief_1796219431337.jpg',
    instructor: 'Meera Sundaram · Counselling Specialist',
    published: true,
    purchasesCount: 3,
    lessons: [
      {
        id: 'ps-l1',
        title: 'Grounding Through Emotional Overload',
        duration: '12:50',
        summary: 'Compassionate self-talk and brief grounding resets for demanding caregiving days.',
        videoLabel: 'Module 01 · Emotional Care',
        keyTakeaways: [
          '5-minute sensory grounding routine',
          'Asking for family support without guilt',
        ],
      },
      {
        id: 'ps-l2',
        title: 'Restorative Breath & Gentle Relaxation',
        duration: '14:00',
        summary: 'Safe, seated breathing and progressive muscle relaxation practices.',
        videoLabel: 'Module 02 · Guided Calm',
        keyTakeaways: [
          'Seated shoulder and neck release',
          'Evening journaling for calmer sleep',
        ],
      },
    ],
  },
  {
    id: 'course-karma-relief',
    title: 'Relief from Karma Effect',
    category: 'Personal Development',
    price: 999,
    description:
      'Reflective personal development program exploring mindset renewal, letting go of past regret, cultivating forgiveness, and building purposeful daily actions.',
    thumbnail: '/src/assets/images/ebook_firstborn_1796219431221.jpg',
    instructor: 'Srikanth Acharya · Mindset Mentor',
    published: true,
    purchasesCount: 2,
    lessons: [
      {
        id: 'kr-l1',
        title: 'Reframing Past Patterns & Habits',
        duration: '13:40',
        summary: 'Understanding how repetitive thought loops shape present emotional stress.',
        videoLabel: 'Module 01 · Reflection',
        keyTakeaways: [
          'Separating past events from present choices',
          'Daily gratitude and release journaling',
        ],
      },
      {
        id: 'kr-l2',
        title: 'Purposeful Action & Inner Peace',
        duration: '15:15',
        summary: 'Translating mindfulness into compassionate everyday relationships.',
        videoLabel: 'Module 02 · Practice',
        keyTakeaways: [
          'Morning intention setting',
          'Practicing non-judgmental awareness',
        ],
      },
    ],
  },
  {
    id: 'course-multiple-intelligences',
    title: 'Develop Your Multiple Intelligences',
    category: 'Personal Development',
    price: 1799,
    description:
      'Personal development course exploring analytical, interpersonal, kinesthetic, creative, and intrapersonal strengths to thrive in work and wellbeing.',
    thumbnail: '/src/assets/images/ebook_firstborn_1796219431221.jpg',
    instructor: 'Dr. Nandini Verma · Learning Coach',
    published: true,
    purchasesCount: 3,
    lessons: [
      {
        id: 'mi-l1',
        title: 'Mapping Your Natural Strengths',
        duration: '16:20',
        summary: 'Identifying your top cognitive and creative modalities beyond traditional metrics.',
        videoLabel: 'Module 01 · Discovery',
        keyTakeaways: [
          'Overview of the 8 intelligence domains',
          'Self-observation exercise for daily tasks',
        ],
      },
      {
        id: 'mi-l2',
        title: 'Designing Personal Growth Habits',
        duration: '14:45',
        summary: 'Pairing weaker areas with your strongest learning style for rapid confidence.',
        videoLabel: 'Module 02 · Growth Plan',
        keyTakeaways: [
          'Weekly skill-building sprint template',
          'Combining social and reflective learning',
        ],
      },
    ],
  },
];

export const SEED_EBOOKS: EbookItem[] = [
  {
    id: 'ebook-stress-relief',
    title: '120 Powerful Tips for Quick Stress Relief',
    author: 'Healthy Lifestyle Institute',
    price: 299,
    description:
      'A practical pocket reference of 120 actionable 2-minute resets covering breathing, posture, digital boundaries, workplace calm, and restorative sleep habits.',
    coverImage: '/src/assets/images/ebook_stress_tips_1796219431558.jpg',
    pdfFileName: 'stress-relief.pdf',
    published: true,
    purchasesCount: 56,
    pagesCount: 94,
    chapters: [
      {
        title: 'Chapter 1: Immediate 60-Second Breath Resets',
        content:
          'When acute stress spikes, the fastest physiological lever available is your exhalation length. Try the Physiological Sigh: take two quick inhales through the nose—one deep breath followed immediately by a sharp top-off inhale—then exhale slowly and completely through your mouth for twice as long.\n\nTips 1–12 focus on micro-breathing cues tied to everyday triggers: before unlocking your phone, when sitting at a traffic light, and right before meals so digestion begins in a calm parasympathetic state.',
      },
      {
        title: 'Chapter 2: Sensory Grounding & Desk Ergonomics',
        content:
          'Mental overwhelm often locks us into repetitive future worries. Use the 5-4-3-2-1 sensory anchor: silently name 5 things you see, 4 textures you can feel, 3 distinct sounds, 2 subtle scents, and 1 slow breath.\n\nPair this with a physical shoulder drop every hour: roll both shoulders back, unclench your jaw, and let your tongue rest gently away from the roof of your mouth.',
      },
      {
        title: 'Chapter 3: Evening Wind-Down & Digital Boundaries',
        content:
          'Sleep quality shapes emotional resilience and glucose stability the next morning. Establish a 45-minute screen sunset before bed. Replace late-night news scrolling with warm herbal tea, dim amber lighting, and writing tomorrow’s top 3 priorities onto paper so your mind can release them overnight.',
      },
    ],
  },
  {
    id: 'ebook-firstborn',
    title: 'Firstborn: Discover Your Hidden Talents and Success',
    author: 'Healthy Lifestyle Institute',
    price: 399,
    description:
      'An empowering personal growth guide exploring birth-order psychology, leadership habits, creative confidence, and overcoming perfectionism.',
    coverImage: '/src/assets/images/ebook_firstborn_1796219431221.jpg',
    pdfFileName: 'firstborn.pdf',
    published: true,
    purchasesCount: 30,
    pagesCount: 128,
    chapters: [
      {
        title: 'Chapter 1: The Responsibility Mindset',
        content:
          'Many individuals carry an unspoken pressure to get everything right on the first try. While high conscientiousness drives reliability, unchecked perfectionism quietly fuels chronic stress and hesitation.\n\nIn this chapter, learn how to distinguish healthy high standards from exhausting over-responsibility.',
      },
      {
        title: 'Chapter 2: Uncovering Latent Strengths',
        content:
          'True confidence emerges when you align daily work with natural curiosity rather than external expectations. Use the Weekly Energy Audit to track which tasks leave you energized versus depleted, revealing where your authentic leadership strengths thrive.',
      },
      {
        title: 'Chapter 3: Sustainable Achievement Without Burnout',
        content:
          'Long-term success is built on rhythm—intense focus balanced with deliberate recovery. Discover how clear personal boundaries protect both your creative output and your physical health.',
      },
    ],
  },
];

export const SEED_ORDERS: PurchaseOrder[] = [
  {
    id: 'ORD1762011201',
    uid: 'DRLI98765432',
    patientName: 'Ananya Rao',
    itemId: 'course-diabetes-reversal',
    itemTitle: 'Diabetes Reversal',
    itemType: 'Course',
    amount: 2499,
    paymentMethod: 'UPI (Demo)',
    status: 'Simulated Payment Success',
    createdAt: '2026-10-16T10:20:00.000Z',
  },
  {
    id: 'ORD1762099410',
    uid: 'DRLI98765432',
    patientName: 'Ananya Rao',
    itemId: 'ebook-stress-relief',
    itemTitle: '120 Powerful Tips for Quick Stress Relief',
    itemType: 'eBook',
    amount: 299,
    paymentMethod: 'Debit / Credit Card (Demo)',
    status: 'Simulated Payment Success',
    createdAt: '2026-11-05T16:12:00.000Z',
  },
  {
    id: 'ORD1762401822',
    uid: 'DRLI98451209',
    patientName: 'Rajeshwari Nair',
    itemId: 'course-bp-relief',
    itemTitle: 'BP / Hypertension Relief',
    itemType: 'Course',
    amount: 1999,
    paymentMethod: 'UPI (Demo)',
    status: 'Simulated Payment Success',
    createdAt: '2026-11-12T08:45:00.000Z',
  },
];

export const SEED_QUESTIONS: QuestionnaireQuestion[] = [
  {
    id: 'q1',
    prompt: 'How often do you include physical activity in your week?',
    options: [
      { letter: 'A', label: 'Never', score: 0 },
      { letter: 'B', label: 'Once a week', score: 1 },
      { letter: 'C', label: '2–3 days', score: 2 },
      { letter: 'D', label: '4–5 days', score: 3 },
      { letter: 'E', label: 'Almost every day', score: 4 },
    ],
  },
  {
    id: 'q2',
    prompt: 'How would you describe your usual sleep routine?',
    options: [
      { letter: 'A', label: 'Very irregular', score: 0 },
      { letter: 'B', label: 'Often disrupted', score: 1 },
      { letter: 'C', label: 'Sometimes consistent', score: 2 },
      { letter: 'D', label: 'Mostly consistent', score: 3 },
      { letter: 'E', label: 'Consistent and refreshing', score: 4 },
    ],
  },
  {
    id: 'q3',
    prompt: 'How often do you make time to manage stress?',
    options: [
      { letter: 'A', label: 'Never', score: 0 },
      { letter: 'B', label: 'Rarely', score: 1 },
      { letter: 'C', label: 'Sometimes', score: 2 },
      { letter: 'D', label: 'Often', score: 3 },
      { letter: 'E', label: 'Daily', score: 4 },
    ],
  },
  {
    id: 'q4',
    prompt: 'How confident are you about making balanced food choices?',
    options: [
      { letter: 'A', label: 'Not confident', score: 0 },
      { letter: 'B', label: 'A little confident', score: 1 },
      { letter: 'C', label: 'Moderately confident', score: 2 },
      { letter: 'D', label: 'Very confident', score: 3 },
      { letter: 'E', label: 'Consistently confident', score: 4 },
    ],
  },
  {
    id: 'q5',
    prompt: 'How regularly do you follow a planned daily routine?',
    options: [
      { letter: 'A', label: 'Not at all', score: 0 },
      { letter: 'B', label: 'Rarely', score: 1 },
      { letter: 'C', label: 'Some days', score: 2 },
      { letter: 'D', label: 'Most days', score: 3 },
      { letter: 'E', label: 'Every day', score: 4 },
    ],
  },
];

export const SEED_SUBMISSIONS: QuestionnaireSubmission[] = [
  {
    id: 'sub-101',
    uid: 'DRLI98765432',
    patientName: 'Ananya Rao',
    submittedAt: '2026-11-10T09:15:00.000Z',
    totalQuestions: 5,
    score: 14,
    maxScore: 20,
    percent: 70,
    band: 'Strong Self-Reported Habits',
    answers: [
      { questionId: 'q1', question: SEED_QUESTIONS[0].prompt, optionLetter: 'D', optionLabel: '4–5 days', score: 3 },
      { questionId: 'q2', question: SEED_QUESTIONS[1].prompt, optionLetter: 'D', optionLabel: 'Mostly consistent', score: 3 },
      { questionId: 'q3', question: SEED_QUESTIONS[2].prompt, optionLetter: 'C', optionLabel: 'Sometimes', score: 2 },
      { questionId: 'q4', question: SEED_QUESTIONS[3].prompt, optionLetter: 'D', optionLabel: 'Very confident', score: 3 },
      { questionId: 'q5', question: SEED_QUESTIONS[4].prompt, optionLetter: 'D', optionLabel: 'Most days', score: 3 },
    ],
  },
  {
    id: 'sub-102',
    uid: 'DRLI98451209',
    patientName: 'Rajeshwari Nair',
    submittedAt: '2026-11-20T18:05:00.000Z',
    totalQuestions: 5,
    score: 11,
    maxScore: 20,
    percent: 55,
    band: 'Building Consistency',
    answers: [
      { questionId: 'q1', question: SEED_QUESTIONS[0].prompt, optionLetter: 'C', optionLabel: '2–3 days', score: 2 },
      { questionId: 'q2', question: SEED_QUESTIONS[1].prompt, optionLetter: 'C', optionLabel: 'Sometimes consistent', score: 2 },
      { questionId: 'q3', question: SEED_QUESTIONS[2].prompt, optionLetter: 'C', optionLabel: 'Sometimes', score: 2 },
      { questionId: 'q4', question: SEED_QUESTIONS[3].prompt, optionLetter: 'D', optionLabel: 'Very confident', score: 3 },
      { questionId: 'q5', question: SEED_QUESTIONS[4].prompt, optionLetter: 'C', optionLabel: 'Some days', score: 2 },
    ],
  },
];

export const SEED_ARTICLES: ArticleItem[] = [
  {
    id: 'art-healthy-habits',
    title: 'Healthy Lifestyle Habits: Small Steps That Last',
    category: 'Lifestyle',
    readTime: '4 min read',
    publishedAt: '2026-11-12',
    image: '/src/assets/images/article_healthy_habits_1796219432757.jpg',
    published: true,
    body: 'Sustainable wellbeing rarely arrives through dramatic overnight overhauls. Instead, steady daily anchors—such as a 10-minute walk after meals, consistent sleep timing, and prioritizing whole vegetables at lunch—build quiet momentum over weeks.\n\nStart by picking just one habit for seven days. Track how your energy feels in the afternoon rather than chasing perfection. Always discuss any changes to your health routine with your qualified healthcare professional.',
  },
  {
    id: 'art-nutrition-plate',
    title: 'Food & Nutrition: Building a Balanced Everyday Plate',
    category: 'Nutrition',
    readTime: '5 min read',
    publishedAt: '2026-11-19',
    image: '/src/assets/images/course_diabetes_reversal_1796219431821.jpg',
    published: true,
    body: 'Mindful meal structure begins with fiber and hydration. Filling half your plate with seasonal vegetables, one quarter with quality protein such as lentils, paneer, or fish, and one quarter with whole grains helps keep meals satisfying and steady.\n\nEating slowly without screen distractions also gives natural satiety signals time to register.',
  },
  {
    id: 'art-sleep-stress',
    title: 'Sleep & Stress: Why Restorative Nights Support Daily Calm',
    category: 'Stress Management',
    readTime: '3 min read',
    publishedAt: '2026-11-26',
    image: '/src/assets/images/course_stress_relief_1796219431337.jpg',
    published: true,
    body: 'A single disrupted night can elevate stress hormones and sharpen cravings the next day. Protecting a predictable 30-minute wind-down window—dim lights, gentle stretching, and slow exhalations—helps signal safety to the nervous system before sleep.',
  },
];

export const SEED_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Weekend Lifestyle Awareness Zoom Workshop',
    date: '2026-12-08',
    body: 'Join our live introductory orientation on nutrition sequencing, gentle walking routines, and stress relief. Submit a Workshop Enquiry in the app to receive schedule details.',
    active: true,
  },
  {
    id: 'ann-2',
    title: 'New Guided Lessons Added to Diabetes Reversal',
    date: '2026-12-01',
    body: 'Enrolled learners can now access all 4 core video lessons and track lesson completion directly from the Courses tab.',
    active: true,
  },
];

export const SEED_COMMUNITY_REQUESTS: CommunityJoinRequest[] = [
  {
    id: 'creq-1',
    uid: 'DRLI98451209',
    name: 'Rajeshwari Nair',
    email: 'rajeshwari.n@example.com',
    topic: 'Evening walking accountability and healthy home recipes',
    status: 'Approved',
    createdAt: '2026-11-14T10:00:00.000Z',
  },
  {
    id: 'creq-2',
    uid: 'DRLI99012345',
    name: 'Vikram Deshmukh',
    email: 'vikram.d@example.com',
    topic: 'Stress management tips for busy work weeks',
    status: 'Pending',
    createdAt: '2026-11-28T15:30:00.000Z',
  },
];

export const SEED_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'cpost-1',
    uid: 'DRLI98765432',
    authorName: 'Ananya R.',
    topic: 'Daily Movement',
    content:
      'Started doing a 12-minute walk right after dinner with my family instead of sitting on the sofa. Sleep feels noticeably calmer after two weeks.',
    status: 'Approved',
    createdAt: '2026-11-22T19:10:00.000Z',
  },
  {
    id: 'cpost-2',
    uid: 'DRLI98451209',
    authorName: 'Rajeshwari N.',
    topic: 'Stress Management',
    content:
      'The 60-second breathing reset from the eBook has become my go-to pause before afternoon meetings.',
    status: 'Approved',
    createdAt: '2026-11-25T11:25:00.000Z',
  },
  {
    id: 'cpost-3',
    uid: 'DRLI99012345',
    authorName: 'Vikram D.',
    topic: 'Routine Check-in',
    content: 'Looking for simple fiber-rich breakfast ideas that take under 15 minutes to prepare.',
    status: 'Pending',
    createdAt: '2026-11-29T08:00:00.000Z',
  },
];

export const SEED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    displayName: 'Sample Learner · Bengaluru',
    type: 'Text',
    programTag: 'Diabetes Reversal Course',
    story:
      'The structured lessons helped me approach daily meals, evening walks, and sleep one steady step at a time without feeling overwhelmed.',
    status: 'Approved',
    isSample: true,
    createdAt: '2026-11-01T10:00:00.000Z',
  },
  {
    id: 'test-2',
    displayName: 'Sample Learner · Chennai',
    type: 'Video',
    programTag: 'Stress Management & eBook',
    story:
      'Short practical breathing exercises and guided counselling check-ins gave me a calmer framework for busy caregiving weeks.',
    videoFileName: 'sample-learner-story.mp4',
    status: 'Approved',
    isSample: true,
    createdAt: '2026-11-15T14:20:00.000Z',
  },
];

export const SEED_ENQUIRIES: EnquiryItem[] = [
  {
    id: 'enq-1',
    uid: 'DRLI98765432',
    name: 'Priya S',
    email: 'priya@example.com',
    phone: '9876500021',
    type: 'Counselling',
    subject: 'Online Stress Management Counselling',
    message: 'Request for an online stress management counselling appointment next week.',
    status: 'Pending',
    createdAt: '2026-11-26T09:15:00.000Z',
  },
  {
    id: 'enq-2',
    name: 'Karthik R',
    email: 'karthik@example.com',
    phone: '9745000014',
    type: 'Workshop Enquiry',
    subject: 'Lifestyle Awareness Workshop Schedule',
    message: 'Interested in upcoming weekend Zoom workshop timings and registration steps.',
    status: 'Contacted',
    createdAt: '2026-11-24T13:45:00.000Z',
  },
  {
    id: 'enq-3',
    name: 'Meena K',
    email: 'meena@example.com',
    phone: '9912000008',
    type: 'Course Enquiry',
    subject: 'Diabetes Reversal Course Curriculum',
    message: 'Need details about course access duration and counselling support.',
    status: 'Completed',
    createdAt: '2026-11-19T16:10:00.000Z',
  },
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    category: 'Announcement',
    title: 'Weekend Lifestyle Workshop Open',
    message: 'Submit a Workshop Enquiry from Home or Activity to receive the upcoming Zoom session schedule.',
    createdAt: '2026-12-01T09:00:00.000Z',
    readByUids: [],
  },
  {
    id: 'notif-2',
    uid: 'DRLI98765432',
    category: 'Course',
    title: 'Diabetes Reversal Lesson 2 Ready',
    message: 'Continue watching "Balanced Plate & Mindful Food Choices" in My Courses.',
    createdAt: '2026-11-29T10:30:00.000Z',
    readByUids: [],
  },
  {
    id: 'notif-3',
    uid: 'DRLI98765432',
    category: 'Purchase',
    title: 'Order Confirmed (ORD1762099410)',
    message: 'Your eBook "120 Powerful Tips for Quick Stress Relief" is ready in My eBooks.',
    createdAt: '2026-11-05T16:12:00.000Z',
    readByUids: ['DRLI98765432'],
  },
];

export const INITIAL_APP_DATA: AppDataState = {
  patients: SEED_PATIENTS,
  courses: SEED_COURSES,
  ebooks: SEED_EBOOKS,
  orders: SEED_ORDERS,
  completedLessons: {
    'DRLI98765432::course-diabetes-reversal': ['dr-l1'],
  },
  questions: SEED_QUESTIONS,
  submissions: SEED_SUBMISSIONS,
  articles: SEED_ARTICLES,
  announcements: SEED_ANNOUNCEMENTS,
  communityRequests: SEED_COMMUNITY_REQUESTS,
  communityPosts: SEED_COMMUNITY_POSTS,
  testimonials: SEED_TESTIMONIALS,
  enquiries: SEED_ENQUIRIES,
  notifications: SEED_NOTIFICATIONS,
  settings: INITIAL_SETTINGS,
};
