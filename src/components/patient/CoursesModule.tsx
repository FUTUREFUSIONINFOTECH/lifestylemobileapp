import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Search,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CourseItem, CourseLesson, PurchaseOrder } from '../../types/app';
import { CheckoutSheet, InvoiceModal, MediaCover, TopAppBar } from '../ui/MobilePrimitives';

const CATEGORIES = [
  'All',
  'My Courses',
  'Lifestyle',
  'Wellness',
  'Stress Management',
  'Personal Development',
] as const;

export function CoursesTab({
  onOpenCourse,
  onBack,
}: {
  onOpenCourse: (course: CourseItem) => void;
  onBack?: () => void;
}) {
  const { data, hasPurchased, getCourseProgress } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const courses = data.courses.filter((c) => {
    if (!c.published) return false;
    if (category === 'My Courses' && !hasPurchased(c.id)) return false;
    if (category !== 'All' && category !== 'My Courses' && c.category !== category) return false;
    const q = search.trim().toLowerCase();
    if (q && !c.title.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="Video Courses" onBack={onBack} />
      <div className="max-w-5xl mx-auto px-4 pt-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#47647B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses by title or topic…"
            className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl border border-[#DCEAF4] bg-white text-sm focus:outline-none focus:border-[#1679B9]"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                  active
                    ? 'bg-[#1679B9] text-white'
                    : 'bg-white border border-[#DCEAF4] text-[#3D5B73] hover:bg-[#F1F8FD]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {courses.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-8 text-center">
            <p className="text-sm font-bold text-[#0D4F83]">No matching courses</p>
            <p className="text-xs text-[#47647B] mt-1">
              Try switching category filters or clearing your search query.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {courses.map((course) => {
              const owned = hasPurchased(course.id);
              const prog = getCourseProgress(course.id);
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onOpenCourse(course)}
                  className="bg-white rounded-2xl border border-[#DCEAF4] overflow-hidden text-left hover:border-[#1679B9] transition flex flex-col"
                >
                  <MediaCover
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-40 object-cover"
                    fallbackTitle={course.title}
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#47647B]">
                        {course.category} · {course.lessons.length} lessons
                      </p>
                      <h2 className="text-base font-bold text-[#0D4F83] mt-1">{course.title}</h2>
                      <p className="text-xs text-[#47647B] mt-1.5 line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#EDF4F9]">
                      {owned ? (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#059669]">Enrolled</span>
                            <span className="text-[#47647B] tabular-nums">
                              {prog.completed}/{prog.total} lessons · {prog.percent}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-[#E4EEF6] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#10B981] rounded-full transition-all"
                              style={{ width: `${prog.percent}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-base font-bold text-[#1679B9] tabular-nums">
                            ₹{course.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-semibold text-[#1679B9]">
                            Preview & Buy →
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CourseDetailScreen({
  courseId,
  onBack,
}: {
  courseId: string;
  onBack: () => void;
}) {
  const {
    data,
    currentPatient,
    hasPurchased,
    getCourseProgress,
    toggleLessonComplete,
    showToast,
  } = useApp();

  const course = data.courses.find((c) => c.id === courseId);
  const owned = course ? hasPurchased(course.id) : false;
  const prog = course ? getCourseProgress(course.id) : { completed: 0, total: 0, percent: 0 };

  const [activeLesson, setActiveLesson] = useState<CourseLesson | null>(
    course?.lessons[0] ?? null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackPct, setPlaybackPct] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState<PurchaseOrder | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setPlaybackPct((p) => {
        if (p >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return p + 5;
      });
    }, 450);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  if (!course) {
    return (
      <div>
        <TopAppBar title="Course Not Found" onBack={onBack} />
        <div className="p-6 text-center text-sm text-[#47647B]">Course unavailable.</div>
      </div>
    );
  }

  const completedKey = currentPatient ? `${currentPatient.uid}::${course.id}` : '';
  const completedIds = data.completedLessons[completedKey] || [];
  const canWatchLesson = (idx: number) => owned || idx === 0; // Lesson 1 is free preview!

  const handleSelectLesson = (lesson: CourseLesson, idx: number) => {
    if (!canWatchLesson(idx)) {
      showToast('Purchase this course to unlock full lessons.');
      return;
    }
    setActiveLesson(lesson);
    setPlaybackPct(0);
    setIsPlaying(true);
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title={course.title} onBack={onBack} />

      <div className="max-w-4xl mx-auto px-4 pt-4 space-y-5">
        {/* Video Lesson Player */}
        <section className="bg-[#0B2D48] rounded-2xl overflow-hidden text-white">
          <div className="relative aspect-video bg-gradient-to-br from-[#0D4F83] to-[#08243B] flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between text-xs text-[#BCE1FA]">
              <span>
                {activeLesson?.videoLabel || 'Course Preview'} ·{' '}
                {owned ? 'Full Access' : 'Lesson 1 Free Preview'}
              </span>
              <span className="font-mono tabular-nums">{activeLesson?.duration || '12:00'}</span>
            </div>

            <div className="my-auto text-center space-y-2 px-2">
              <p className="text-base sm:text-xl font-bold text-white">
                {activeLesson?.title || course.title}
              </p>
              <p className="text-xs sm:text-sm text-[#DCEFFA] max-w-md mx-auto">
                {activeLesson?.summary}
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((v) => !v)}
                  className="min-h-[48px] px-5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm inline-flex items-center gap-2 transition"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'Pause Lesson' : playbackPct > 0 ? 'Resume Lesson' : 'Play Lesson'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaybackPct(0);
                    setIsPlaying(false);
                  }}
                  aria-label="Restart lesson"
                  className="min-h-[48px] min-w-[48px] rounded-2xl bg-white/15 hover:bg-white/25 flex items-center justify-center"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all duration-300"
                  style={{ width: `${playbackPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#CBE7FA]">
                <span className="inline-flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" /> Interactive Video Module
                </span>
                <span className="font-mono tabular-nums">{playbackPct}% played</span>
              </div>
            </div>
          </div>
        </section>

        {/* Course Info & Purchase CTA */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[#47647B]">
                {course.category} · {course.instructor}
              </p>
              <h2 className="text-xl font-bold text-[#0D4F83] mt-0.5">{course.title}</h2>
            </div>
            {owned ? (
              <span className="text-sm font-bold text-[#059669] tabular-nums">
                Enrolled · {prog.completed}/{prog.total} completed ({prog.percent}%)
              </span>
            ) : (
              <span className="text-xl font-extrabold text-[#1679B9] tabular-nums">
                ₹{course.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <p className="text-sm text-[#3D5B73] leading-relaxed">{course.description}</p>

          {course.clinicalNote && (
            <div className="p-3 rounded-xl bg-[#F1F8FD] border border-[#DCEAF4] text-xs text-[#315B7A]">
              {course.clinicalNote}
            </div>
          )}

          {!owned && (
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm transition"
            >
              Enroll & Unlock Full Course · ₹{course.price.toLocaleString('en-IN')}
            </button>
          )}
        </section>

        {/* Active Lesson Key Takeaways */}
        {activeLesson && (
          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0D4F83]">
                Lesson Takeaways · {activeLesson.title}
              </h3>
              {owned && (
                <button
                  type="button"
                  onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 ${
                    completedIds.includes(activeLesson.id)
                      ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                      : 'bg-[#F1F8FD] text-[#1679B9]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {completedIds.includes(activeLesson.id) ? 'Completed' : 'Mark Completed'}
                </button>
              )}
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#3D5B73]">
              {activeLesson.keyTakeaways.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="text-[#10B981] font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Curriculum Lessons List */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-3">
          <h3 className="text-base font-bold text-[#0D4F83]">
            Course Curriculum ({course.lessons.length} lessons)
          </h3>
          <div className="divide-y divide-[#EDF4F9]">
            {course.lessons.map((lesson, idx) => {
              const unlocked = canWatchLesson(idx);
              const isDone = completedIds.includes(lesson.id);
              const isCurrent = activeLesson?.id === lesson.id;

              return (
                <div key={lesson.id} className="py-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectLesson(lesson, idx)}
                    className="flex-1 min-w-0 text-left flex items-center gap-3 min-h-[44px]"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                        isCurrent
                          ? 'bg-[#1679B9] text-white'
                          : unlocked
                            ? 'bg-[#EAF5FC] text-[#1679B9]'
                            : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {unlocked ? idx + 1 : <Lock className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0D4F83] truncate">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-[#47647B] tabular-nums">
                        {lesson.duration} · {idx === 0 && !owned ? 'Free Preview' : lesson.videoLabel}
                      </p>
                    </div>
                  </button>

                  {owned && (
                    <button
                      type="button"
                      onClick={() => toggleLessonComplete(course.id, lesson.id)}
                      aria-label={isDone ? 'Mark lesson incomplete' : 'Mark lesson complete'}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#059669]"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#94A3B8]" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <CheckoutSheet
        item={
          checkoutOpen
            ? { id: course.id, title: course.title, type: 'Course', amount: course.price }
            : null
        }
        onClose={() => setCheckoutOpen(false)}
        onSuccess={(order) => {
          setCheckoutOpen(false);
          setInvoiceOrder(order);
        }}
      />

      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </div>
  );
}
