import React from 'react';
import {
  Bell,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  MessageSquareHeart,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CourseItem, EbookItem, PatientTab } from '../../types/app';
import { MediaCover } from '../ui/MobilePrimitives';

export type PatientRoute =
  | { name: 'tabs'; tab: PatientTab }
  | { name: 'course-detail'; courseId: string }
  | { name: 'ebook-detail'; ebookId: string }
  | { name: 'questionnaire' }
  | { name: 'articles'; articleId?: string }
  | { name: 'community' }
  | { name: 'testimonials' }
  | { name: 'enquiries'; defaultType?: 'Course Enquiry' | 'Workshop Enquiry' | 'Counselling' | 'Contact' }
  | { name: 'notifications' }
  | { name: 'services'; serviceKey?: 'lifestyle' | 'workshops' | 'counselling' | 'therapies' };

export function PatientHome({
  onNavigate,
  onSelectCourse,
  onSelectEbook,
}: {
  onNavigate: (route: PatientRoute) => void;
  onSelectCourse: (course: CourseItem) => void;
  onSelectEbook: (ebook: EbookItem) => void;
}) {
  const { data, currentPatient, hasPurchased, getCourseProgress } = useApp();

  const publishedCourses = data.courses.filter((c) => c.published);
  const publishedEbooks = data.ebooks.filter((b) => b.published);
  const publishedArticles = data.articles.filter((a) => a.published);
  const approvedTestimonials = data.testimonials.filter((t) => t.status === 'Approved');
  const activeAnnouncement = data.announcements.find((a) => a.active);

  const unreadCount = data.notifications.filter(
    (n) =>
      (!n.uid || n.uid === currentPatient?.uid) &&
      !n.readByUids.includes(currentPatient?.uid || 'guest')
  ).length;

  const enrolledCount = publishedCourses.filter((c) => hasPurchased(c.id)).length;
  const patientSubmissions = data.submissions.filter((s) => s.uid === currentPatient?.uid);

  return (
    <div className="pb-6 animate-screen-in">
      {/* Top App Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#DCEAF4] px-4 py-3 flex items-center justify-between gap-3 pt-safe">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={`${import.meta.env.BASE_URL}institute-logo.webp`}
            alt="DRLI Logo"
            className="w-9 h-9 rounded-xl object-contain border border-[#DCEAF4] shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#47647B] truncate">
              {data.settings.shortName}
            </p>
            <h1 className="text-base font-bold text-[#0D4F83] truncate">
              Hello, {currentPatient?.fullName.split(' ')[0] || 'Learner'}
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'notifications' })}
          aria-label="Open notifications"
          className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#F1F8FD] text-[#0D4F83] hover:bg-[#EAF5FC]"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1679B9] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 pt-4 space-y-6">
        {/* Patient Profile Summary */}
        <section className="rounded-2xl bg-gradient-to-br from-[#0D4F83] to-[#1679B9] text-white p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[#CBE7FA]">Patient Account · {currentPatient?.uid}</p>
              <h2 className="text-lg font-bold mt-0.5">{currentPatient?.fullName}</h2>
              <p className="text-xs text-[#DCEFFA] mt-1">
                {enrolledCount} Active Course{enrolledCount === 1 ? '' : 's'} ·{' '}
                {patientSubmissions.length} Wellness Check-in
                {patientSubmissions.length === 1 ? '' : 's'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'tabs', tab: 'profile' })}
              className="min-h-[38px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white shrink-0"
            >
              Profile
            </button>
          </div>
        </section>

        {/* Institute Announcement Banner */}
        {(activeAnnouncement || data.settings.announcementBanner) && (
          <section className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#059669]">
                Institute Announcement
                {activeAnnouncement ? ` · ${activeAnnouncement.date}` : ''}
              </p>
              <p className="text-sm font-bold text-[#064E3B] mt-0.5">
                {activeAnnouncement ? activeAnnouncement.title : 'Latest Institute Update'}
              </p>
              <p className="text-xs text-[#065F46] mt-1 leading-relaxed">
                {activeAnnouncement ? activeAnnouncement.body : data.settings.announcementBanner}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'enquiries', defaultType: 'Workshop Enquiry' })}
              className="shrink-0 min-h-[40px] px-3 rounded-xl bg-[#059669] text-white text-xs font-semibold"
            >
              Enquire
            </button>
          </section>
        )}

        {/* Wellness Questionnaire Shortcut */}
        <section className="rounded-2xl bg-white border border-[#DCEAF4] p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#EAF5FC] text-[#1679B9] flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#0D4F83]">Wellness Questionnaire</h3>
              <p className="text-xs text-[#47647B] mt-0.5">
                5-step lifestyle self-reflection ({data.questions.length} questions · A–E). Not a
                medical diagnosis.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'questionnaire' })}
            className="shrink-0 min-h-[44px] px-4 rounded-xl bg-[#1679B9] text-white text-xs font-semibold hover:bg-[#0D4F83]"
          >
            Start
          </button>
        </section>

        {/* Quick Actions Grid */}
        <section>
          <h3 className="text-sm font-bold text-[#0D4F83] mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              {
                label: 'Video Courses',
                sub: `${publishedCourses.length} programs`,
                icon: GraduationCap,
                action: () => onNavigate({ name: 'tabs', tab: 'courses' }),
              },
              {
                label: 'eBook Library',
                sub: `${publishedEbooks.length} books`,
                icon: BookOpen,
                action: () => onNavigate({ name: 'tabs', tab: 'ebooks' }),
              },
              {
                label: 'Counselling',
                sub: 'Book enquiry',
                icon: HeartHandshake,
                action: () => onNavigate({ name: 'enquiries', defaultType: 'Counselling' }),
              },
              {
                label: 'Community',
                sub: 'Articles & group',
                icon: Users,
                action: () => onNavigate({ name: 'community' }),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="min-h-[84px] p-3.5 rounded-2xl bg-white border border-[#DCEAF4] hover:border-[#1679B9] text-left flex flex-col justify-between transition"
                >
                  <Icon className="w-5 h-5 text-[#1679B9]" />
                  <div>
                    <p className="text-sm font-bold text-[#0D4F83]">{item.label}</p>
                    <p className="text-[11px] text-[#47647B]">{item.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured Courses */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-[#0D4F83]">Featured Courses</h3>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'tabs', tab: 'courses' })}
              className="min-h-[36px] text-xs font-semibold text-[#1679B9] inline-flex items-center gap-0.5"
            >
              See all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3.5">
            {publishedCourses.slice(0, 3).map((course) => {
              const owned = hasPurchased(course.id);
              const prog = getCourseProgress(course.id);
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onSelectCourse(course)}
                  className="bg-white rounded-2xl border border-[#DCEAF4] overflow-hidden text-left hover:border-[#1679B9] transition flex flex-col"
                >
                  <MediaCover
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-36 object-cover"
                    fallbackTitle={course.title}
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] text-[#47647B]">
                        {course.category} · {course.lessons.length} lessons
                      </p>
                      <h4 className="text-sm font-bold text-[#0D4F83] mt-1">{course.title}</h4>
                      <p className="text-xs text-[#47647B] mt-1 line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#EDF4F9] flex items-center justify-between">
                      {owned ? (
                        <span className="text-xs font-bold text-[#059669] tabular-nums">
                          Enrolled · {prog.percent}% complete
                        </span>
                      ) : (
                        <span className="text-sm font-bold text-[#1679B9] tabular-nums">
                          ₹{course.price.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#1679B9]">
                        {owned ? 'Continue' : 'View'} →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured eBooks */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-[#0D4F83]">Featured eBooks</h3>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'tabs', tab: 'ebooks' })}
              className="min-h-[36px] text-xs font-semibold text-[#1679B9] inline-flex items-center gap-0.5"
            >
              Browse library <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3.5">
            {publishedEbooks.slice(0, 2).map((book) => {
              const owned = hasPurchased(book.id);
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onSelectEbook(book)}
                  className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5 text-left hover:border-[#1679B9] transition flex items-center gap-3.5"
                >
                  <MediaCover
                    src={book.coverImage}
                    alt={book.title}
                    className="w-20 h-28 rounded-xl object-cover shrink-0 border border-[#EDF4F9]"
                    fallbackTitle={book.title}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[#47647B]">
                      Digital eBook · {book.pagesCount} pages
                    </p>
                    <h4 className="text-sm font-bold text-[#0D4F83] mt-0.5 line-clamp-2">
                      {book.title}
                    </h4>
                    <p className="text-xs text-[#47647B] mt-1">{book.author}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1679B9] tabular-nums">
                        {owned ? 'In My eBooks' : `₹${book.price.toLocaleString('en-IN')}`}
                      </span>
                      <span className="text-xs font-semibold text-[#059669]">
                        {owned ? 'Read Now →' : 'Details →'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Institute Services */}
        <section>
          <h3 className="text-base font-bold text-[#0D4F83] mb-3">Institute Services</h3>
          <div className="grid grid-cols-1 gap-2.5">
            {[
              {
                key: 'lifestyle' as const,
                icon: Stethoscope,
                title: 'Diabetes Reversal & Lifestyle Education',
                desc: 'Nutrition, daily movement, sleep & stress awareness.',
              },
              {
                key: 'workshops' as const,
                icon: GraduationCap,
                title: 'Trainings & Live Workshops',
                desc: 'Interactive online lifestyle & stress management sessions.',
              },
              {
                key: 'counselling' as const,
                icon: HeartHandshake,
                title: 'Stress & Psychological Counselling',
                desc: 'Book personal online counselling support enquiries.',
              },
              {
                key: 'therapies' as const,
                icon: Sparkles,
                title: 'Therapies & Healing Methods',
                desc: 'Explore holistic wellbeing approaches & availability.',
              },
            ].map((srv) => {
              const Icon = srv.icon;
              return (
                <button
                  key={srv.key}
                  type="button"
                  onClick={() => onNavigate({ name: 'services', serviceKey: srv.key })}
                  className="bg-white rounded-2xl border border-[#DCEAF4] p-4 text-left flex items-center gap-3.5 hover:border-[#1679B9] transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-[#0D4F83]">{srv.title}</h4>
                    <p className="text-xs text-[#47647B] mt-0.5">{srv.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#47647B] shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Health & Lifestyle Articles */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-[#0D4F83]">Health & Lifestyle Articles</h3>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'articles' })}
              className="min-h-[36px] text-xs font-semibold text-[#1679B9] inline-flex items-center gap-0.5"
            >
              All articles <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {publishedArticles.slice(0, 3).map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onNavigate({ name: 'articles', articleId: art.id })}
                className="bg-white rounded-2xl border border-[#DCEAF4] p-4 text-left hover:border-[#1679B9] transition"
              >
                <p className="text-[11px] text-[#47647B]">
                  {art.category} · {art.readTime}
                </p>
                <h4 className="text-sm font-bold text-[#0D4F83] mt-1 line-clamp-2">{art.title}</h4>
                <p className="text-xs text-[#47647B] mt-1.5 line-clamp-2">{art.body}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Testimonials Preview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-[#0D4F83]">Learner Experiences</h3>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'testimonials' })}
              className="min-h-[36px] text-xs font-semibold text-[#1679B9] inline-flex items-center gap-0.5"
            >
              View stories <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {approvedTestimonials.slice(0, 2).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate({ name: 'testimonials' })}
                className="bg-white rounded-2xl border border-[#DCEAF4] p-4 text-left hover:border-[#1679B9] transition"
              >
                <div className="flex items-center gap-2 text-xs text-[#059669] font-semibold">
                  <MessageSquareHeart className="w-4 h-4" />
                  <span>
                    {t.type} Story · {t.isSample ? 'Sample Content' : 'Approved Learner'}
                  </span>
                </div>
                <p className="text-xs text-[#102A43] mt-2 leading-relaxed">“{t.story}”</p>
                <p className="text-[11px] text-[#47647B] mt-2">
                  {t.displayName} · {t.programTag}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="rounded-2xl bg-[#F1F8FD] border border-[#DCEAF4] p-4 text-xs text-[#315B7A] leading-relaxed">
          {data.settings.medicalDisclaimer}
        </section>
      </div>
    </div>
  );
}
