import React, { useState } from 'react';
import {
  Bell,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  MessageSquare,
  Send,
  ShieldAlert,
  Video,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EnquiryItem, QuestionnaireSubmission } from '../../types/app';
import { MediaCover, TopAppBar } from '../ui/MobilePrimitives';

/* =========================================================
 * I. WELLNESS QUESTIONNAIRE (1 question per screen, A–E)
 * ========================================================= */
export function QuestionnaireScreen({ onBack }: { onBack: () => void }) {
  const { data, currentPatient, submitQuestionnaire } = useApp();
  const [mode, setMode] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [latestResult, setLatestResult] = useState<QuestionnaireSubmission | null>(null);

  const questions = data.questions;
  const myHistory = data.submissions.filter((s) => s.uid === currentPatient?.uid);

  const startQuiz = () => {
    setAnswers({});
    setStep(0);
    setMode('quiz');
  };

  const handleFinish = () => {
    const payload = questions.map((q) => ({
      questionId: q.id,
      optionIndex: answers[q.id] ?? 0,
    }));
    const sub = submitQuestionnaire(payload);
    if (sub) {
      setLatestResult(sub);
      setMode('result');
    }
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="Wellness Questionnaire" onBack={onBack} />
      <div className="max-w-2xl mx-auto px-4 pt-4 space-y-5">
        <div className="p-3.5 rounded-2xl bg-[#F1F8FD] border border-[#DCEAF4] text-xs text-[#315B7A] leading-relaxed">
          Self-reflection notice: Questionnaire scores reflect self-reported daily habits only and
          are <strong>not a medical diagnosis</strong> or clinical recommendation.
        </div>

        {!data.settings.questionnaireEnabled ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-6 text-center space-y-2">
            <p className="text-base font-bold text-[#0D4F83]">Questionnaire Temporarily Paused</p>
            <p className="text-xs text-[#47647B]">
              The Super Admin has paused new questionnaire submissions. You can still review your
              past history below.
            </p>
          </div>
        ) : mode === 'intro' ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-5 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF5FC] text-[#1679B9] flex items-center justify-center">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0D4F83]">Lifestyle Self-Reflection</h2>
              <p className="text-sm text-[#47647B] mt-1 leading-relaxed">
                Answer {questions.length} quick questions one at a time. Each question offers up to
                five choices (A–E). Your submission is saved under your Patient ID (
                {currentPatient?.uid}) for personal tracking and counselling review.
              </p>
            </div>
            <button
              type="button"
              disabled={questions.length === 0}
              onClick={startQuiz}
              className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm disabled:opacity-50"
            >
              Start Questionnaire ({questions.length} questions)
            </button>
          </div>
        ) : mode === 'quiz' && questions[step] ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-5 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#47647B] tabular-nums">
                <span>
                  Question {step + 1} of {questions.length}
                </span>
                <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="mt-2 h-2 bg-[#E4EEF6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1679B9] rounded-full transition-all"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-[#0D4F83] leading-snug">
              {questions[step].prompt}
            </h2>

            <div className="space-y-2.5">
              {questions[step].options.map((opt, idx) => {
                const selected = answers[questions[step].id] === idx;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [questions[step].id]: idx }))}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-xl border text-left text-sm flex items-center gap-3 transition ${
                      selected
                        ? 'border-[#1679B9] bg-[#EAF5FC] text-[#0D4F83] font-semibold'
                        : 'border-[#DCEAF4] bg-white text-[#102A43] hover:bg-[#F8FCFF]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                        selected ? 'bg-[#1679B9] text-white' : 'bg-[#F1F8FD] text-[#0D4F83]'
                      }`}
                    >
                      {opt.letter}
                    </span>
                    <span className="flex-1">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="min-h-[46px] px-4 rounded-xl border border-[#DCEAF4] text-sm font-semibold text-[#3D5B73] disabled:opacity-40 inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              {step < questions.length - 1 ? (
                <button
                  type="button"
                  disabled={answers[questions[step].id] === undefined}
                  onClick={() => setStep((s) => s + 1)}
                  className="flex-1 min-h-[46px] px-5 rounded-xl bg-[#1679B9] text-white text-sm font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={answers[questions[step].id] === undefined}
                  onClick={handleFinish}
                  className="flex-1 min-h-[46px] px-5 rounded-xl bg-[#059669] text-white text-sm font-semibold disabled:opacity-40"
                >
                  Submit Questionnaire
                </button>
              )}
            </div>
          </div>
        ) : (
          latestResult && (
            <div className="bg-white rounded-2xl border border-[#DCEAF4] p-5 text-center space-y-4">
              <p className="text-xs font-semibold text-[#059669]">Self-Reflection Completed</p>
              <div className="text-4xl font-extrabold text-[#1679B9] tabular-nums">
                {latestResult.percent}%
              </div>
              <h2 className="text-lg font-bold text-[#0D4F83]">{latestResult.band}</h2>
              <p className="text-sm text-[#47647B] tabular-nums">
                Score: {latestResult.score} / {latestResult.maxScore} ·{' '}
                {latestResult.totalQuestions} questions
              </p>
              <p className="text-xs text-[#315B7A] bg-[#F1F8FD] p-3 rounded-xl border border-[#DCEAF4]">
                Saved to your Patient Profile ({latestResult.uid}). For self-reflection only; not a
                medical diagnosis.
              </p>
              <button
                type="button"
                onClick={startQuiz}
                className="w-full min-h-[46px] rounded-xl bg-[#1679B9] text-white font-semibold text-sm"
              >
                Retake Questionnaire
              </button>
            </div>
          )
        )}

        {/* History */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Your Questionnaire History ({myHistory.length})
          </h3>
          {myHistory.length === 0 ? (
            <p className="text-xs text-[#47647B]">No submissions yet.</p>
          ) : (
            <div className="divide-y divide-[#EDF4F9]">
              {myHistory.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0D4F83]">{item.band}</p>
                    <p className="text-xs text-[#47647B] tabular-nums">
                      {new Date(item.submittedAt).toLocaleDateString('en-IN')} · Score {item.score}/
                      {item.maxScore}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#1679B9] tabular-nums">
                    {item.percent}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* =========================================================
 * J. ARTICLES & COMMUNITY
 * ========================================================= */
export function ArticlesScreen({
  initialArticleId,
  onBack,
  onOpenCommunity,
}: {
  initialArticleId?: string;
  onBack: () => void;
  onOpenCommunity: () => void;
}) {
  const { data } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(initialArticleId ?? null);
  const published = data.articles.filter((a) => a.published);
  const activeArticle = selectedId ? published.find((a) => a.id === selectedId) : null;

  if (activeArticle) {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar title="Article" onBack={() => setSelectedId(null)} />
        <div className="max-w-2xl mx-auto px-4 pt-4 space-y-4">
          {activeArticle.image && (
            <MediaCover
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-52 rounded-2xl object-cover"
            />
          )}
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-5 space-y-3">
            <p className="text-xs text-[#47647B]">
              {activeArticle.category} · {activeArticle.readTime} · {activeArticle.publishedAt}
            </p>
            <h2 className="text-xl font-bold text-[#0D4F83]">{activeArticle.title}</h2>
            <div className="text-sm text-[#102A43] whitespace-pre-line leading-relaxed">
              {activeArticle.body}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar
        title="Health Articles"
        onBack={onBack}
        rightAction={
          <button
            type="button"
            onClick={onOpenCommunity}
            className="min-h-[40px] px-3 rounded-xl bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold"
          >
            Community
          </button>
        }
      />
      <div className="max-w-4xl mx-auto px-4 pt-4 space-y-4">
        {published.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() => setSelectedId(art.id)}
            className="w-full bg-white rounded-2xl border border-[#DCEAF4] p-4 text-left hover:border-[#1679B9] transition flex flex-col gap-3"
          >
            {art.image && (
              <MediaCover
                src={art.image}
                alt={art.title}
                className="w-full h-36 rounded-xl object-cover shrink-0"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs text-[#47647B]">
                {art.category} · {art.readTime} · {art.publishedAt}
              </p>
              <h3 className="text-base font-bold text-[#0D4F83] mt-1">{art.title}</h3>
              <p className="text-xs text-[#47647B] mt-1 line-clamp-2">{art.body}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CommunityScreen({ onBack }: { onBack: () => void }) {
  const { data, currentPatient, submitCommunityJoin, submitCommunityPost } = useApp();
  const [joinName, setJoinName] = useState(currentPatient?.fullName || '');
  const [joinEmail, setJoinEmail] = useState(currentPatient?.email || '');
  const [joinTopic, setJoinTopic] = useState('');
  const [postTopic, setPostTopic] = useState('Daily Movement');
  const [postContent, setPostContent] = useState('');
  const [postError, setPostError] = useState<string | null>(null);

  const approvedPosts = data.communityPosts.filter((p) => p.status === 'Approved');
  const activeAnnouncements = data.announcements.filter((a) => a.active);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    submitCommunityJoin(joinName, joinEmail, joinTopic);
    setJoinTopic('');
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    setPostError(null);
    const res = submitCommunityPost(currentPatient?.fullName || 'Learner', postTopic, postContent);
    if (!res.ok) {
      setPostError(res.error || 'Cannot publish post.');
      return;
    }
    setPostContent('');
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="Institute Community" onBack={onBack} />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        {/* Privacy & Moderation Guidelines */}
        <section className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
          <div className="text-xs text-[#78350F] space-y-1 leading-relaxed">
            <p className="font-bold">Community Guidelines & Privacy Protection</p>
            <p>
              All community posts are moderated before appearing publicly. Never share private
              medical records, lab reports, prescriptions, or sensitive personal identifiers here.
            </p>
          </div>
        </section>

        {/* Announcements */}
        {activeAnnouncements.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <h3 className="text-sm font-bold text-[#0D4F83]">Institute Announcements</h3>
            {activeAnnouncements.map((ann) => (
              <div key={ann.id} className="p-3 rounded-xl bg-[#F1F8FD] border border-[#DCEAF4]">
                <p className="text-xs text-[#1679B9] font-semibold">{ann.date}</p>
                <p className="text-sm font-bold text-[#0D4F83]">{ann.title}</p>
                <p className="text-xs text-[#3D5B73] mt-0.5">{ann.body}</p>
              </div>
            ))}
          </section>
        )}

        {/* Moderated Posts */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Moderated Community Reflections ({approvedPosts.length})
          </h3>
          {approvedPosts.map((post) => (
            <div key={post.id} className="p-3.5 rounded-xl bg-[#F8FCFF] border border-[#EDF4F9]">
              <p className="text-xs text-[#47647B]">
                {post.authorName} · {post.topic} ·{' '}
                {new Date(post.createdAt).toLocaleDateString('en-IN')}
              </p>
              <p className="text-sm text-[#102A43] mt-1.5 leading-relaxed">{post.content}</p>
            </div>
          ))}

          <form onSubmit={handlePost} className="pt-3 border-t border-[#EDF4F9] space-y-2.5">
            <p className="text-xs font-bold text-[#0D4F83]">Share a Habit Reflection (Moderated)</p>
            {postError && (
              <p className="p-2.5 rounded-xl bg-[#FEF2F2] text-xs text-[#991B1B]">{postError}</p>
            )}
            <select
              value={postTopic}
              onChange={(e) => setPostTopic(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-xs bg-white"
            >
              <option>Daily Movement</option>
              <option>Balanced Meals</option>
              <option>Stress Management</option>
              <option>Sleep Hygiene</option>
            </select>
            <textarea
              required
              rows={2}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="Share a positive daily habit (no lab reports or medical records)…"
              className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <button
              type="submit"
              className="min-h-[44px] px-4 rounded-xl bg-[#1679B9] text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" /> Submit for Moderation
            </button>
          </form>
        </section>

        {/* Join Community Form */}
        <form
          onSubmit={handleJoin}
          className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3"
        >
          <h3 className="text-sm font-bold text-[#0D4F83]">Request to Join Live Community Group</h3>
          <div className="grid grid-cols-1 gap-2.5">
            <input
              required
              value={joinName}
              onChange={(e) => setJoinName(e.target.value)}
              placeholder="Your name"
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <input
              required
              type="email"
              value={joinEmail}
              onChange={(e) => setJoinEmail(e.target.value)}
              placeholder="Email address"
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            value={joinTopic}
            onChange={(e) => setJoinTopic(e.target.value)}
            placeholder="What wellness topics would you like to explore with peers?"
            className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-[#059669] text-white text-sm font-semibold"
          >
            Send Join Request
          </button>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
 * K. TESTIMONIALS & STORIES
 * ========================================================= */
export function TestimonialsScreen({ onBack }: { onBack: () => void }) {
  const { data, currentPatient, submitTestimonial } = useApp();
  const [name, setName] = useState(currentPatient?.fullName || '');
  const [program, setProgram] = useState('Diabetes Reversal Course');
  const [story, setStory] = useState('');
  const [type, setType] = useState<'Text' | 'Video'>('Text');

  const approved = data.testimonials.filter((t) => t.status === 'Approved');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTestimonial(name, program, story, type);
    setStory('');
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="Testimonials & Stories" onBack={onBack} />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        <div className="p-3.5 rounded-2xl bg-[#F1F8FD] border border-[#DCEAF4] text-xs text-[#315B7A]">
          Note: Sample learner stories and individual experiences are educational illustrations only
          and do not represent guaranteed medical outcomes.
        </div>

        <div className="space-y-3">
          {approved.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1679B9] inline-flex items-center gap-1.5">
                  {t.type === 'Video' && <Video className="w-4 h-4" />}
                  {t.type} Story · {t.programTag}
                </span>
                <span className="text-[#47647B]">
                  {t.isSample ? 'Sample Content' : 'Approved Learner'}
                </span>
              </div>
              <p className="text-sm text-[#102A43] leading-relaxed">“{t.story}”</p>
              <p className="text-xs font-semibold text-[#0D4F83]">— {t.displayName}</p>
              {t.type === 'Video' && (
                <div className="p-3 rounded-xl bg-[#0B2D48] text-white text-xs flex items-center justify-between">
                  <span>Sample Video Story Clip ({t.videoFileName || 'story-clip.mp4'})</span>
                  <span className="text-[#10B981] font-semibold">Approved Preview</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3"
        >
          <h3 className="text-sm font-bold text-[#0D4F83]">Share Your Learning Experience</h3>
          <div className="grid grid-cols-1 gap-2.5">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Display Name"
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'Text' | 'Video')}
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
            >
              <option value="Text">Written Testimonial</option>
              <option value="Video">Video Story Submission</option>
            </select>
          </div>
          <input
            required
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            placeholder="Course / Program name"
            className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <textarea
            required
            rows={3}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="How did the lifestyle education sessions help your daily routine?"
            className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-[#1679B9] text-white text-sm font-semibold"
          >
            Submit for Admin Approval
          </button>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
 * L. ENQUIRIES & COUNSELLING
 * ========================================================= */
export function EnquiriesScreen({
  defaultType = 'Counselling',
  onBack,
}: {
  defaultType?: EnquiryItem['type'];
  onBack: () => void;
}) {
  const { data, currentPatient, submitEnquiry } = useApp();
  const [type, setType] = useState<EnquiryItem['type']>(defaultType);
  const [name, setName] = useState(currentPatient?.fullName || '');
  const [email, setEmail] = useState(currentPatient?.email || '');
  const [phone, setPhone] = useState(currentPatient?.mobile || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const myEnquiries = data.enquiries.filter(
    (e) => e.uid === currentPatient?.uid || e.email === currentPatient?.email
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({ name, email, phone, type, subject, message });
    setSubject('');
    setMessage('');
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="Enquiry & Counselling" onBack={onBack} />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-3"
        >
          <h2 className="text-base font-bold text-[#0D4F83]">Submit an Institute Enquiry</h2>
          <p className="text-xs text-[#47647B]">
            Reach out for stress management counselling, course questions, workshops, or general
            institute support.
          </p>

          <div>
            <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Enquiry Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as EnquiryItem['type'])}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] bg-white text-sm"
            >
              <option value="Counselling">Psychological / Stress Counselling</option>
              <option value="Course Enquiry">Course Enquiry</option>
              <option value="Workshop Enquiry">Training / Workshop Enquiry</option>
              <option value="Contact">General Contact</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
          </div>

          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <input
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. Weekend Stress Workshop)"
            className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your question or preferred counselling timing…"
            className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
          />

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Send Enquiry
          </button>
        </form>

        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Your Enquiry History ({myEnquiries.length})
          </h3>
          {myEnquiries.length === 0 ? (
            <p className="text-xs text-[#47647B]">No enquiries submitted yet.</p>
          ) : (
            <div className="divide-y divide-[#EDF4F9]">
              {myEnquiries.map((enq) => (
                <div key={enq.id} className="py-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0D4F83]">{enq.subject}</p>
                    <span
                      className={`text-xs font-bold ${
                        enq.status === 'Completed'
                          ? 'text-[#059669]'
                          : enq.status === 'Contacted'
                            ? 'text-[#1679B9]'
                            : 'text-[#B45309]'
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#47647B]">
                    {enq.type} · {new Date(enq.createdAt).toLocaleDateString('en-IN')}
                  </p>
                  <p className="text-xs text-[#102A43]">{enq.message}</p>
                  {enq.adminNote && (
                    <p className="text-xs text-[#059669] font-medium">
                      Institute Note: {enq.adminNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* =========================================================
 * M. NOTIFICATIONS
 * ========================================================= */
export function NotificationsScreen({ onBack }: { onBack: () => void }) {
  const { data, currentPatient, markNotificationRead, markAllNotificationsRead } = useApp();
  const uid = currentPatient?.uid || 'guest';
  const items = data.notifications.filter((n) => !n.uid || n.uid === currentPatient?.uid);

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar
        title="Notifications"
        onBack={onBack}
        rightAction={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#1679B9] inline-flex items-center gap-1"
          >
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        }
      />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-3">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-8 text-center">
            <Bell className="w-8 h-8 text-[#1679B9] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#0D4F83]">No notifications yet</p>
          </div>
        ) : (
          items.map((n) => {
            const isRead = n.readByUids.includes(uid);
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  isRead
                    ? 'bg-white border-[#DCEAF4]'
                    : 'bg-[#F1F8FD] border-[#9ECAE8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#1679B9]">
                    {n.category} · {new Date(n.createdAt).toLocaleDateString('en-IN')}
                  </span>
                  <span className="font-semibold text-[#47647B]">
                    {isRead ? 'Read' : 'Unread'}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#0D4F83] mt-1">{n.title}</p>
                <p className="text-xs text-[#3D5B73] mt-1 leading-relaxed">{n.message}</p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * INSTITUTE SERVICES DETAIL SCREEN
 * ========================================================= */
export function InstituteServicesScreen({
  serviceKey = 'lifestyle',
  onBack,
  onEnquire,
}: {
  serviceKey?: 'lifestyle' | 'workshops' | 'counselling' | 'therapies';
  onBack: () => void;
  onEnquire: (type: EnquiryItem['type']) => void;
}) {
  const map = {
    lifestyle: {
      title: 'Diabetes Reversal & Lifestyle Education',
      cards: [
        {
          h: 'Food & Nutrition',
          p: 'Educational guidance on balanced fiber-first meals, hydration, and mindful eating habits.',
        },
        {
          h: 'Daily Movement',
          p: 'Safe, sustainable post-meal walking and gentle mobility routines for everyday energy.',
        },
        {
          h: 'Sleep & Stress',
          p: 'Understanding how sleep consistency and stress regulation support overall metabolic wellbeing.',
        },
      ],
      enquiryType: 'Course Enquiry' as const,
      cta: 'Enquire About Lifestyle Program',
    },
    workshops: {
      title: 'Trainings & Live Workshops',
      cards: [
        {
          h: 'Lifestyle Awareness Workshop',
          p: 'Introductory live Zoom orientation on sustainable everyday wellbeing habits.',
        },
        {
          h: 'Stress Management Workshop',
          p: 'Practical group learning on breath resets, boundaries, and daily emotional resilience.',
        },
        {
          h: 'Wellness Learning Session',
          p: 'Interactive Q&A learning session scheduled by the institute team.',
        },
      ],
      enquiryType: 'Workshop Enquiry' as const,
      cta: 'Register Interest for Upcoming Workshop',
    },
    counselling: {
      title: 'Stress & Psychological Counselling',
      cards: [
        {
          h: 'Individual Online Support',
          p: 'Submit a confidential enquiry to schedule a personal counselling conversation.',
        },
        {
          h: 'Caregiver & Family Stress',
          p: 'Compassionate guidance for managing caregiving fatigue and lifestyle transitions.',
        },
      ],
      enquiryType: 'Counselling' as const,
      cta: 'Request Counselling Appointment',
    },
    therapies: {
      title: 'Therapies & Healing Methods',
      cards: [
        {
          h: 'Holistic Relaxation Methods',
          p: 'Educational overview of restorative breathwork, guided relaxation, and lifestyle support.',
        },
        {
          h: 'Practitioner Guidance',
          p: 'Enquire directly with the institute for practitioner schedules and suitability.',
        },
      ],
      enquiryType: 'Contact' as const,
      cta: 'Enquire About Therapies',
    },
  };

  const active = map[serviceKey];

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title={active.title} onBack={onBack} />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
        {active.cards.map((c) => (
          <div key={c.h} className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-1.5">
            <h3 className="text-base font-bold text-[#0D4F83]">{c.h}</h3>
            <p className="text-sm text-[#3D5B73] leading-relaxed">{c.p}</p>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onEnquire(active.enquiryType)}
          className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] text-white font-semibold text-sm"
        >
          {active.cta}
        </button>
      </div>
    </div>
  );
}
