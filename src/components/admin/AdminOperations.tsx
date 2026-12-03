import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ClipboardList,
  Edit3,
  FileText,
  Inbox,
  MessageSquareHeart,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ArticleItem,
  EnquiryItem,
  EnquiryStatus,
  QuestionnaireOption,
  QuestionnaireQuestion,
  TestimonialItem,
} from '../../types/app';
import { TopAppBar } from '../ui/MobilePrimitives';

type OpsSubTab = 'enquiries' | 'content' | 'testimonials' | 'questionnaire';

export function AdminOperationsModule({
  initialSubTab = 'enquiries',
  onBack,
}: {
  initialSubTab?: OpsSubTab;
  onBack?: () => void;
}) {
  const [subTab, setSubTab] = useState<OpsSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="Institute Operations" onBack={onBack} />
      <div className="px-4 pt-4 space-y-4">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'enquiries', label: 'Enquiries', icon: Inbox },
              { id: 'content', label: 'Articles & Community', icon: FileText },
              { id: 'testimonials', label: 'Testimonials', icon: MessageSquareHeart },
              { id: 'questionnaire', label: 'Questionnaire', icon: ClipboardList },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0D4F83] text-white'
                    : 'bg-white border border-[#DCEAF4] text-[#3D5B73]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {subTab === 'enquiries' && <EnquiryAdminSection />}
        {subTab === 'content' && <ContentAdminSection />}
        {subTab === 'testimonials' && <TestimonialsAdminSection />}
        {subTab === 'questionnaire' && <QuestionnaireAdminSection />}
      </div>
    </div>
  );
}

/* =========================================================
 * MODULE 5: ENQUIRY MANAGEMENT
 * ========================================================= */
function EnquiryAdminSection() {
  const { data, adminUpdateEnquiryStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [selected, setSelected] = useState<EnquiryItem | null>(null);
  const [note, setNote] = useState('');

  const filtered = data.enquiries.filter((e) => {
    if (statusFilter !== 'All' && e.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (
      q &&
      !e.name.toLowerCase().includes(q) &&
      !e.subject.toLowerCase().includes(q) &&
      !e.message.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="w-4 h-4 text-[#47647B] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search enquiries by name, subject, or message…"
          className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl border border-[#DCEAF4] bg-white text-sm"
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {(['All', 'Pending', 'Contacted', 'Completed'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold shrink-0 ${
              statusFilter === st
                ? 'bg-[#1679B9] text-white'
                : 'bg-white border border-[#DCEAF4] text-[#3D5B73]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filtered.map((enq) => (
        <div
          key={enq.id}
          className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-[#47647B]">
                {enq.type} · {new Date(enq.createdAt).toLocaleDateString('en-IN')}
              </p>
              <h3 className="text-sm font-bold text-[#0D4F83]">{enq.subject}</h3>
              <p className="text-xs text-[#3D5B73]">
                {enq.name} · {enq.email} · {enq.phone}
              </p>
            </div>
            <span
              className={`text-xs font-bold shrink-0 ${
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
          <p className="text-xs text-[#102A43] line-clamp-2">{enq.message}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setSelected(enq);
                setNote(enq.adminNote || '');
              }}
              className="min-h-[38px] px-3 rounded-xl bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold"
            >
              View & Update
            </button>
            {(['Pending', 'Contacted', 'Completed'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => adminUpdateEnquiryStatus(enq.id, st)}
                className="min-h-[38px] px-3 rounded-xl border border-[#DCEAF4] text-xs font-semibold text-[#3D5B73] hover:bg-[#F8FCFF]"
              >
                Mark {st}
              </button>
            ))}
          </div>
        </div>
      ))}

      {selected && (
        <div className="fixed inset-0 z-50 bg-[#0A2540]/50 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 max-h-[88%] overflow-y-auto space-y-3 animate-screen-in">
            <div className="flex items-center gap-2 pb-2 border-b border-[#EDF4F9]">
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Back to enquiries"
                className="min-h-[42px] min-w-[42px] -ml-1 flex items-center justify-center rounded-xl text-[#0D4F83] hover:bg-[#EAF5FC] shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h3 className="text-base font-bold text-[#0D4F83] truncate flex-1">
                {selected.subject}
              </h3>
            </div>
            <div className="text-xs text-[#3D5B73] space-y-1">
              <p>From: {selected.name}</p>
              <p>Email: {selected.email} · Phone: {selected.phone}</p>
              <p>Type: {selected.type}</p>
            </div>
            <p className="text-sm text-[#102A43] p-3 rounded-xl bg-[#F8FCFF] border border-[#DCEAF4]">
              {selected.message}
            </p>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional institute response note…"
              className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <div className="flex gap-2">
              {(['Pending', 'Contacted', 'Completed'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    adminUpdateEnquiryStatus(selected.id, st, note);
                    setSelected(null);
                  }}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#1679B9] text-white text-xs font-semibold"
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
 * MODULE 6: ARTICLES & COMMUNITY MANAGEMENT
 * ========================================================= */
function ContentAdminSection() {
  const {
    data,
    adminSaveArticle,
    adminDeleteArticle,
    adminAddAnnouncement,
    adminToggleAnnouncement,
    adminUpdateCommunityRequest,
    adminUpdateCommunityPost,
  } = useApp();

  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [annTitle, setAnnTitle] = useState('');
  const [annDate, setAnnDate] = useState('2026-12-10');
  const [annBody, setAnnBody] = useState('');

  const startNewArticle = () => {
    setEditingArticle({
      id: `art-${Date.now()}`,
      title: '',
      category: 'Lifestyle',
      readTime: '4 min read',
      publishedAt: new Date().toISOString().slice(0, 10),
      body: '',
      published: true,
    });
  };

  return (
    <div className="space-y-5">
      {/* Articles */}
      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Blog Articles ({data.articles.length})
          </h3>
          <button
            type="button"
            onClick={startNewArticle}
            className="min-h-[38px] px-3 rounded-xl bg-[#1679B9] text-white text-xs font-semibold inline-flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> New Article
          </button>
        </div>

        {editingArticle && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              adminSaveArticle(editingArticle);
              setEditingArticle(null);
            }}
            className="p-3.5 rounded-2xl bg-[#F8FCFF] border border-[#DCEAF4] space-y-2.5"
          >
            <input
              required
              value={editingArticle.title}
              onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
              placeholder="Article Title"
              className="w-full min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={editingArticle.category}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    category: e.target.value as ArticleItem['category'],
                  })
                }
                className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
              >
                <option value="Lifestyle">Lifestyle</option>
                <option value="Nutrition">Nutrition</option>
                <option value="Stress Management">Stress Management</option>
                <option value="Institute News">Institute News</option>
              </select>
              <input
                value={editingArticle.readTime}
                onChange={(e) => setEditingArticle({ ...editingArticle, readTime: e.target.value })}
                placeholder="4 min read"
                className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
              />
            </div>
            <textarea
              required
              rows={3}
              value={editingArticle.body}
              onChange={(e) => setEditingArticle({ ...editingArticle, body: e.target.value })}
              placeholder="Article content…"
              className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="min-h-[40px] px-4 rounded-xl bg-[#1679B9] text-white text-xs font-semibold"
              >
                Save Article
              </button>
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="min-h-[40px] px-4 rounded-xl border border-[#DCEAF4] text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-[#EDF4F9]">
          {data.articles.map((art) => (
            <div key={art.id} className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0D4F83] truncate">{art.title}</p>
                <p className="text-xs text-[#47647B]">
                  {art.category} · {art.publishedAt}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingArticle(art)}
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => adminDeleteArticle(art.id)}
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements */}
      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#0D4F83]">Publish Institute Announcement</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            adminAddAnnouncement({ title: annTitle, date: annDate, body: annBody, active: true });
            setAnnTitle('');
            setAnnBody('');
          }}
          className="space-y-2.5"
        >
          <div className="grid grid-cols-1 gap-2.5">
            <input
              required
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement Title"
              className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
            <input
              type="date"
              value={annDate}
              onChange={(e) => setAnnDate(e.target.value)}
              className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            value={annBody}
            onChange={(e) => setAnnBody(e.target.value)}
            placeholder="Announcement message shown on Patient Home…"
            className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <button
            type="submit"
            className="min-h-[42px] px-4 rounded-xl bg-[#059669] text-white text-xs font-semibold"
          >
            Publish Announcement
          </button>
        </form>
        <div className="divide-y divide-[#EDF4F9] pt-2">
          {data.announcements.map((a) => (
            <div key={a.id} className="py-2 flex items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <p className="font-bold text-[#0D4F83]">{a.title}</p>
                <p className="text-[#47647B] truncate">{a.body}</p>
              </div>
              <button
                type="button"
                onClick={() => adminToggleAnnouncement(a.id)}
                className="min-h-[34px] px-2.5 rounded-lg bg-[#F1F8FD] text-[#1679B9] font-semibold shrink-0"
              >
                {a.active ? 'Active' : 'Archived'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Community Requests & Post Moderation */}
      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#0D4F83]">
          Community Joining Requests ({data.communityRequests.length})
        </h3>
        {data.communityRequests.map((req) => (
          <div
            key={req.id}
            className="p-3 rounded-xl bg-[#F8FCFF] border border-[#DCEAF4] flex flex-col justify-between gap-2"
          >
            <div>
              <p className="text-xs font-bold text-[#0D4F83]">
                {req.name} · {req.status}
              </p>
              <p className="text-xs text-[#47647B]">
                {req.email} · {req.topic}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => adminUpdateCommunityRequest(req.id, 'Approved')}
                className="min-h-[36px] px-3 rounded-lg bg-[#ECFDF5] text-[#059669] text-xs font-semibold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => adminUpdateCommunityRequest(req.id, 'Declined')}
                className="min-h-[36px] px-3 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold"
              >
                Decline
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#0D4F83]">
          Moderate Community Posts ({data.communityPosts.length})
        </h3>
        {data.communityPosts.map((post) => (
          <div
            key={post.id}
            className="p-3 rounded-xl bg-[#F8FCFF] border border-[#DCEAF4] space-y-2"
          >
            <p className="text-xs text-[#47647B]">
              {post.authorName} · {post.topic} · <strong>{post.status}</strong>
            </p>
            <p className="text-xs text-[#102A43]">{post.content}</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => adminUpdateCommunityPost(post.id, 'Approved')}
                className="min-h-[36px] px-3 rounded-lg bg-[#ECFDF5] text-[#059669] text-xs font-semibold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => adminUpdateCommunityPost(post.id, 'Hidden')}
                className="min-h-[36px] px-3 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold"
              >
                Hide
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

/* =========================================================
 * MODULE 7: TESTIMONIALS MANAGEMENT
 * ========================================================= */
function TestimonialsAdminSection() {
  const { data, adminSaveTestimonial, adminDeleteTestimonial } = useApp();
  const [displayName, setDisplayName] = useState('');
  const [type, setType] = useState<'Text' | 'Video'>('Text');
  const [programTag, setProgramTag] = useState('Diabetes Reversal Course');
  const [story, setStory] = useState('');
  const [videoName, setVideoName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const item: TestimonialItem = {
      id: `test-${Date.now()}`,
      displayName,
      type,
      programTag,
      story,
      videoFileName: type === 'Video' ? videoName || 'story-video.mp4' : undefined,
      status: 'Approved',
      isSample: false,
      createdAt: new Date().toISOString(),
    };
    adminSaveTestimonial(item);
    setDisplayName('');
    setStory('');
    setVideoName('');
  };

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5"
      >
        <h3 className="text-sm font-bold text-[#0D4F83]">Add Written or Video Testimonial</h3>
        <div className="grid grid-cols-1 gap-2.5">
          <input
            required
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Learner Display Name"
            className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'Text' | 'Video')}
            className="min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
          >
            <option value="Text">Written Story</option>
            <option value="Video">Video Story</option>
          </select>
        </div>
        <input
          required
          value={programTag}
          onChange={(e) => setProgramTag(e.target.value)}
          placeholder="Program / Course Name"
          className="w-full min-h-[42px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
        />
        {type === 'Video' && (
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoName(e.target.files?.[0]?.name || '')}
            className="text-xs"
          />
        )}
        <textarea
          required
          rows={2}
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder="Approved testimonial feedback…"
          className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
        />
        <button
          type="submit"
          className="min-h-[44px] px-4 rounded-xl bg-[#1679B9] text-white text-xs font-semibold"
        >
          Publish Testimonial
        </button>
      </form>

      <div className="space-y-2.5">
        {data.testimonials.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0D4F83]">
                {t.displayName} · {t.type} · {t.status}
              </span>
              <span className="text-[#47647B]">{t.programTag}</span>
            </div>
            <p className="text-xs text-[#102A43]">“{t.story}”</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => adminSaveTestimonial({ ...t, status: 'Approved' })}
                className="min-h-[36px] px-3 rounded-lg bg-[#ECFDF5] text-[#059669] text-xs font-semibold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => adminSaveTestimonial({ ...t, status: 'Rejected' })}
                className="min-h-[36px] px-3 rounded-lg bg-[#FFFBEB] text-[#B45309] text-xs font-semibold"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => adminDeleteTestimonial(t.id)}
                className="min-h-[36px] px-3 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
 * MODULE 8: QUESTIONNAIRE MANAGEMENT
 * ========================================================= */
function QuestionnaireAdminSection() {
  const { data, adminSaveQuestion, adminDeleteQuestion, adminUpdateSettings } = useApp();
  const [prompt, setPrompt] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [opts, setOpts] = useState<QuestionnaireOption[]>([
    { letter: 'A', label: '', score: 0 },
    { letter: 'B', label: '', score: 1 },
    { letter: 'C', label: '', score: 2 },
    { letter: 'D', label: '', score: 3 },
    { letter: 'E', label: '', score: 4 },
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const q: QuestionnaireQuestion = {
      id: editingId || `q-${Date.now()}`,
      prompt,
      options: opts,
    };
    adminSaveQuestion(q);
    setPrompt('');
    setEditingId(null);
    setOpts([
      { letter: 'A', label: '', score: 0 },
      { letter: 'B', label: '', score: 1 },
      { letter: 'C', label: '', score: 2 },
      { letter: 'D', label: '', score: 3 },
      { letter: 'E', label: '', score: 4 },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-[#0D4F83]">Questionnaire Availability</p>
          <p className="text-xs text-[#47647B]">
            Allow patients to submit new self-reflection check-ins
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            adminUpdateSettings({ questionnaireEnabled: !data.settings.questionnaireEnabled })
          }
          className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold ${
            data.settings.questionnaireEnabled
              ? 'bg-[#ECFDF5] text-[#059669]'
              : 'bg-[#FEF2F2] text-[#B91C1C]'
          }`}
        >
          {data.settings.questionnaireEnabled ? 'Enabled' : 'Paused'}
        </button>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3"
      >
        <h3 className="text-sm font-bold text-[#0D4F83]">
          {editingId ? 'Edit Question (A–E)' : 'Add Question (5 Options A–E)'}
        </h3>
        <textarea
          required
          rows={2}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter wellness self-reflection question…"
          className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
        />
        <div className="space-y-2">
          {opts.map((o, idx) => (
            <div key={o.letter} className="flex items-center gap-2">
              <span className="w-7 h-9 rounded-lg bg-[#F1F8FD] text-[#0D4F83] text-xs font-bold flex items-center justify-center shrink-0">
                {o.letter}
              </span>
              <input
                required
                value={o.label}
                onChange={(e) => {
                  const copy = [...opts];
                  copy[idx] = { ...o, label: e.target.value };
                  setOpts(copy);
                }}
                placeholder={`Option ${o.letter} label`}
                className="flex-1 min-w-0 min-h-[40px] px-3 rounded-xl border border-[#DCEAF4] text-xs"
              />
              <select
                value={o.score}
                onChange={(e) => {
                  const copy = [...opts];
                  copy[idx] = { ...o, score: Number(e.target.value) };
                  setOpts(copy);
                }}
                className="w-16 shrink-0 min-h-[40px] px-1.5 rounded-xl border border-[#DCEAF4] text-xs bg-white"
              >
                {[0, 1, 2, 3, 4].map((v) => (
                  <option key={v} value={v}>
                    {v} pts
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <button
          type="submit"
          className="w-full min-h-[44px] rounded-xl bg-[#1679B9] text-white text-xs font-semibold"
        >
          {editingId ? 'Update Question' : 'Add Question to Bank'}
        </button>
      </form>

      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
        <h3 className="text-sm font-bold text-[#0D4F83]">
          Question Bank ({data.questions.length})
        </h3>
        {data.questions.map((q, idx) => (
          <div
            key={q.id}
            className="p-3 rounded-xl bg-[#F8FCFF] border border-[#DCEAF4] space-y-1.5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-bold text-[#0D4F83]">
                Q{idx + 1}. {q.prompt}
              </p>
              <div className="flex gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(q.id);
                    setPrompt(q.prompt);
                    setOpts(q.options);
                  }}
                  className="min-h-[32px] px-2 rounded-lg bg-[#EAF5FC] text-[#1679B9] text-xs"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => adminDeleteQuestion(q.id)}
                  className="min-h-[32px] px-2 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="text-[11px] text-[#47647B]">
              {q.options.map((o) => `${o.letter}. ${o.label} (${o.score})`).join(' · ')}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2">
        <h3 className="text-sm font-bold text-[#0D4F83]">
          Recent Patient Responses ({data.submissions.length})
        </h3>
        {data.submissions.slice(0, 6).map((s) => (
          <div key={s.id} className="p-2.5 rounded-xl bg-[#F8FCFF] border border-[#EDF4F9] flex justify-between text-xs">
            <span>
              <strong>{s.patientName}</strong> ({s.uid}) · {s.band}
            </span>
            <span className="font-bold text-[#1679B9] tabular-nums">{s.percent}%</span>
          </div>
        ))}
      </section>
    </div>
  );
}
