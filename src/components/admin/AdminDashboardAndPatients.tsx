import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Edit3,
  GraduationCap,
  Inbox,
  Search,
  Settings,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AccountStatus, PatientAccount } from '../../types/app';
import { TopAppBar } from '../ui/MobilePrimitives';

export function AdminDashboard({
  onJump,
}: {
  onJump: (target: 'patients' | 'catalog' | 'purchases' | 'enquiries' | 'reports' | 'settings') => void;
}) {
  const { data } = useApp();

  const totalCourseOrders = data.courses.reduce((s, c) => s + c.purchasesCount, 0);
  const totalEbookOrders = data.ebooks.reduce((s, b) => s + b.purchasesCount, 0);
  const totalCourseRevenue = data.courses.reduce((s, c) => s + c.price * c.purchasesCount, 0);
  const totalEbookRevenue = data.ebooks.reduce((s, b) => s + b.price * b.purchasesCount, 0);
  const newEnquiries = data.enquiries.filter((e) => e.status === 'Pending').length;
  const maxCourseRev = Math.max(1, ...data.courses.map((c) => c.price * c.purchasesCount));
  const combinedRev = totalCourseRevenue + totalEbookRevenue;

  const recentActivities = [
    ...data.orders.slice(0, 3).map((o) => ({
      id: o.id,
      title: `Purchase: ${o.itemTitle}`,
      meta: `${o.patientName} · ₹${o.amount.toLocaleString('en-IN')}`,
      date: o.createdAt,
    })),
    ...data.submissions.slice(0, 2).map((s) => ({
      id: s.id,
      title: `Questionnaire: ${s.band}`,
      meta: `${s.patientName} · ${s.percent}%`,
      date: s.submittedAt,
    })),
    ...data.enquiries.slice(0, 2).map((e) => ({
      id: e.id,
      title: `Enquiry: ${e.subject}`,
      meta: `${e.name} · ${e.status}`,
      date: e.createdAt,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const stats = [
    { label: 'Registered Patients', val: data.patients.length, icon: Users, onClick: () => onJump('patients') },
    { label: 'Video Courses', val: data.courses.length, icon: GraduationCap, onClick: () => onJump('catalog') },
    { label: 'Digital eBooks', val: data.ebooks.length, icon: BookOpen, onClick: () => onJump('catalog') },
    { label: 'Total Purchases', val: totalCourseOrders + totalEbookOrders, icon: ShoppingBag, onClick: () => onJump('purchases') },
    { label: 'Course Sales', val: `₹${totalCourseRevenue.toLocaleString('en-IN')}`, icon: Activity, onClick: () => onJump('purchases') },
    { label: 'eBook Sales', val: `₹${totalEbookRevenue.toLocaleString('en-IN')}`, icon: BookOpen, onClick: () => onJump('purchases') },
    { label: 'Total Enquiries', val: data.enquiries.length, icon: Inbox, onClick: () => onJump('enquiries') },
    { label: 'Pending Enquiries', val: newEnquiries, icon: ClipboardList, onClick: () => onJump('enquiries') },
  ];

  const totalRev = Math.max(1, combinedRev);
  const courseSharePct = Math.round((totalCourseRevenue / totalRev) * 100);

  return (
    <div className="pb-6 animate-screen-in">
      {/* Redesigned Top App Header */}
      <header className="sticky top-0 z-30 bg-[#0D4F83] text-white px-4 py-3 flex items-center justify-between gap-2.5 border-b border-[#1A629B]">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-9 h-9 rounded-xl bg-white p-1 shrink-0 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}institute-logo.webp`}
              alt="DRLI"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#BCE1FA] font-medium truncate">
              {data.settings.adminDisplayName}
            </p>
            <h1 className="text-base font-bold text-white truncate leading-tight">
              Super Admin
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onJump('reports')}
            className="min-h-[38px] px-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Reports
          </button>
          <button
            type="button"
            onClick={() => onJump('settings')}
            aria-label="Admin Settings"
            className="min-h-[38px] min-w-[38px] rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-5">
        {/* Executive Front Summary Card */}
        <section className="rounded-2xl bg-gradient-to-br from-[#0D4F83] via-[#13609C] to-[#1679B9] text-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#BCE1FA] font-medium">Combined Demo Revenue</p>
              <p className="text-2xl font-extrabold tabular-nums mt-0.5">
                ₹{combinedRev.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-[#DCEFFA] mt-1">
                {data.patients.length} Patients · {totalCourseOrders + totalEbookOrders} Orders ·{' '}
                {newEnquiries} Pending Enquiries
              </p>
            </div>
            <button
              type="button"
              onClick={() => onJump('purchases')}
              className="min-h-[36px] px-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-semibold shrink-0"
            >
              Sales →
            </button>
          </div>

          <div className="mt-3.5 pt-3 border-t border-white/15 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onJump('catalog')}
              className="min-h-[36px] rounded-xl bg-white/12 hover:bg-white/20 text-xs font-semibold text-white"
            >
              Catalog
            </button>
            <button
              type="button"
              onClick={() => onJump('patients')}
              className="min-h-[36px] rounded-xl bg-white/12 hover:bg-white/20 text-xs font-semibold text-white"
            >
              Patients
            </button>
            <button
              type="button"
              onClick={() => onJump('enquiries')}
              className="min-h-[36px] rounded-xl bg-white/12 hover:bg-white/20 text-xs font-semibold text-white"
            >
              Enquiries
            </button>
          </div>
        </section>

        {/* KPI Grid */}
        <section className="grid grid-cols-2 gap-3">
          {stats.map((st) => {
            const Icon = st.icon;
            return (
              <button
                key={st.label}
                type="button"
                onClick={st.onClick}
                className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5 text-left hover:border-[#1679B9] transition min-w-0"
              >
                <div className="flex items-center justify-between gap-1 text-[#1679B9]">
                  <span className="text-[11px] font-medium text-[#47647B] truncate">{st.label}</span>
                  <Icon className="w-4 h-4 shrink-0" />
                </div>
                <p className="text-lg font-extrabold text-[#0D4F83] mt-1.5 tabular-nums truncate">
                  {st.val}
                </p>
              </button>
            );
          })}
        </section>

        {/* Revenue Split & Course Sales Chart */}
        <div className="grid grid-cols-1 gap-4">
          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#0D4F83]">Revenue Breakdown</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[#1679B9]">
                  Courses ({courseSharePct}%)
                </span>
                <span className="font-semibold text-[#059669]">
                  eBooks ({100 - courseSharePct}%)
                </span>
              </div>
              <div className="h-3.5 rounded-full bg-[#D1FAE5] overflow-hidden flex">
                <div
                  className="h-full bg-[#1679B9] transition-all"
                  style={{ width: `${courseSharePct}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-[#47647B] tabular-nums pt-1">
                <span>₹{totalCourseRevenue.toLocaleString('en-IN')}</span>
                <span>₹{totalEbookRevenue.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#0D4F83]">Top Course Revenue</h2>
            <div className="space-y-2.5">
              {data.courses.slice(0, 4).map((c) => {
                const rev = c.price * c.purchasesCount;
                const width = Math.max(8, Math.round((rev / maxCourseRev) * 100));
                return (
                  <div key={c.id} className="space-y-1">
                    <div className="flex justify-between text-xs gap-2">
                      <span className="font-medium text-[#102A43] min-w-0 truncate">{c.title}</span>
                      <span className="font-mono text-[#0D4F83] tabular-nums shrink-0">
                        ₹{rev.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="h-2 bg-[#EDF4F9] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1679B9] rounded-full"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Recent Registrations & Purchases */}
        <div className="grid grid-cols-1 gap-4">
          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0D4F83]">Recent Registrations</h3>
              <button
                type="button"
                onClick={() => onJump('patients')}
                className="text-xs font-semibold text-[#1679B9]"
              >
                Manage →
              </button>
            </div>
            <div className="divide-y divide-[#EDF4F9]">
              {data.patients.slice(0, 4).map((p) => (
                <div key={p.uid} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-[#0D4F83] truncate">{p.fullName}</p>
                    <p className="text-[#47647B] font-mono truncate">{p.uid}</p>
                  </div>
                  <span
                    className={`font-semibold shrink-0 ${
                      p.accountStatus === 'Active' ? 'text-[#059669]' : 'text-[#B45309]'
                    }`}
                  >
                    {p.accountStatus}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0D4F83]">Recent Activities</h3>
              <button
                type="button"
                onClick={() => onJump('purchases')}
                className="text-xs font-semibold text-[#1679B9]"
              >
                All Sales →
              </button>
            </div>
            <div className="divide-y divide-[#EDF4F9]">
              {recentActivities.slice(0, 5).map((act) => (
                <div key={act.id} className="py-2.5">
                  <p className="text-xs font-bold text-[#0D4F83] truncate">{act.title}</p>
                  <p className="text-[11px] text-[#47647B] truncate">
                    {act.meta} · {new Date(act.date).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
 * MODULE 1: PATIENT MANAGEMENT
 * ========================================================= */
export function AdminPatientsModule({ onBack }: { onBack?: () => void }) {
  const { data, adminUpdatePatient } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AccountStatus>('All');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editMobile, setEditMobile] = useState('');
  const [editAddress, setEditAddress] = useState('');

  const filtered = data.patients.filter((p) => {
    if (statusFilter !== 'All' && p.accountStatus !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (
      q &&
      !p.fullName.toLowerCase().includes(q) &&
      !p.uid.toLowerCase().includes(q) &&
      !p.email.toLowerCase().includes(q) &&
      !p.mobile.includes(q)
    ) {
      return false;
    }
    return true;
  });

  const selectedPatient = selectedUid
    ? data.patients.find((p) => p.uid === selectedUid) || null
    : null;
  const selectedRuns = selectedPatient
    ? data.submissions.filter((s) => s.uid === selectedPatient.uid)
    : [];

  const openPatient = (p: PatientAccount) => {
    setSelectedUid(p.uid);
    setEditName(p.fullName);
    setEditMobile(p.mobile);
    setEditAddress(p.address);
    setEditing(false);
  };

  if (selectedPatient) {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar
          title={selectedPatient.fullName}
          subtitle={selectedPatient.uid}
          onBack={() => {
            setSelectedUid(null);
            setEditing(false);
          }}
        />
        <div className="px-4 pt-4 space-y-4">
          {editing ? (
            <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
              <h3 className="text-sm font-bold text-[#0D4F83]">Edit Patient Details</h3>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Full Name</label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Mobile</label>
                <input
                  value={editMobile}
                  onChange={(e) => setEditMobile(e.target.value)}
                  placeholder="Mobile"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Address</label>
                <input
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  placeholder="Address"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    adminUpdatePatient(selectedPatient.uid, {
                      fullName: editName,
                      mobile: editMobile,
                      address: editAddress,
                    });
                    setEditing(false);
                  }}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#1679B9] text-white text-xs font-semibold"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="min-h-[44px] px-4 rounded-xl border border-[#DCEAF4] text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-white border border-[#DCEAF4] space-y-2 text-xs text-[#3D5B73]">
              <div className="flex items-center justify-between pb-2 border-b border-[#EDF4F9]">
                <span className="font-bold text-sm text-[#0D4F83]">Registration Details</span>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="min-h-[36px] px-3 rounded-lg bg-[#EAF5FC] text-[#1679B9] font-semibold inline-flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
              </div>
              <p className="break-all">Email: {selectedPatient.email}</p>
              <p>Mobile: {selectedPatient.mobile}</p>
              <p>
                Age & Gender: {selectedPatient.age} · {selectedPatient.gender}
              </p>
              <p>Address: {selectedPatient.address}</p>
              <p>Registered: {new Date(selectedPatient.createdAt).toLocaleString('en-IN')}</p>

              <div className="pt-2 border-t border-[#EDF4F9]">
                <p className="text-[11px] font-semibold text-[#47647B] mb-2">Account Status</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Active', 'Inactive', 'Disabled'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => adminUpdatePatient(selectedPatient.uid, { accountStatus: st })}
                      className={`min-h-[38px] rounded-xl text-xs font-semibold border ${
                        selectedPatient.accountStatus === st
                          ? 'bg-[#0D4F83] text-white border-[#0D4F83]'
                          : 'bg-white border-[#DCEAF4] text-[#3D5B73]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#0D4F83]">
              Questionnaire History ({selectedRuns.length})
            </h4>
            {selectedRuns.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 text-xs text-[#47647B]">
                No questionnaire submissions yet.
              </div>
            ) : (
              selectedRuns.map((run) => (
                <div
                  key={run.id}
                  className="p-3.5 rounded-2xl border border-[#DCEAF4] bg-white space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0D4F83]">
                    <span className="min-w-0 truncate">{run.band}</span>
                    <span className="tabular-nums text-[#1679B9] shrink-0">
                      {run.score}/{run.maxScore} ({run.percent}%)
                    </span>
                  </div>
                  <p className="text-[11px] text-[#47647B]">
                    {new Date(run.submittedAt).toLocaleString('en-IN')}
                  </p>
                  <div className="space-y-1.5 pt-1 border-t border-[#EDF4F9]">
                    {run.answers.map((a, idx) => (
                      <div key={a.questionId} className="text-xs">
                        <p className="font-medium text-[#102A43]">
                          Q{idx + 1}. {a.question}
                        </p>
                        <p className="text-[#059669]">
                          Selected: {a.optionLetter}. {a.optionLabel} ({a.score} pts)
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="Patient Management" onBack={onBack} />
      <div className="px-4 pt-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#47647B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by User ID, name, email, or mobile…"
            className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl border border-[#DCEAF4] bg-white text-sm"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {(['All', 'Active', 'Inactive', 'Disabled'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold shrink-0 ${
                statusFilter === st
                  ? 'bg-[#0D4F83] text-white'
                  : 'bg-white border border-[#DCEAF4] text-[#3D5B73]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-8 text-center text-sm text-[#47647B]">
            No patients match this filter.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((p) => {
              const quizCount = data.submissions.filter((s) => s.uid === p.uid).length;
              return (
                <div
                  key={p.uid}
                  className="bg-white rounded-2xl border border-[#DCEAF4] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-mono text-[#1679B9] font-semibold">
                        {p.uid} · {p.accountStatus}
                      </p>
                      <h3 className="text-base font-bold text-[#0D4F83] mt-0.5 truncate">
                        {p.fullName}
                      </h3>
                      <p className="text-xs text-[#47647B] truncate">
                        {p.email} · {p.mobile}
                      </p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        {quizCount} questionnaire submission(s)
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openPatient(p)}
                      className="flex-1 min-h-[40px] px-3.5 rounded-xl bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold inline-flex items-center justify-center gap-1"
                    >
                      Profile & History
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    {p.accountStatus !== 'Active' ? (
                      <button
                        type="button"
                        onClick={() => adminUpdatePatient(p.uid, { accountStatus: 'Active' })}
                        className="min-h-[40px] px-3.5 rounded-xl bg-[#ECFDF5] text-[#059669] text-xs font-semibold"
                      >
                        Activate
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => adminUpdatePatient(p.uid, { accountStatus: 'Inactive' })}
                        className="min-h-[40px] px-3.5 rounded-xl bg-[#FFFBEB] text-[#B45309] text-xs font-semibold"
                      >
                        Deactivate
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * MODULE 4: PURCHASE MANAGEMENT
 * ========================================================= */
export function AdminPurchasesModule({ onBack }: { onBack?: () => void }) {
  const { data } = useApp();
  const [filter, setFilter] = useState<'All' | 'Course' | 'eBook'>('All');

  const totalCourseRev = data.courses.reduce((s, c) => s + c.price * c.purchasesCount, 0);
  const totalEbookRev = data.ebooks.reduce((s, b) => s + b.price * b.purchasesCount, 0);

  const filteredOrders = data.orders.filter((o) => filter === 'All' || o.itemType === filter);

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="Purchases & Revenue" onBack={onBack} />
      <div className="px-4 pt-4 space-y-4">
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4">
            <p className="text-xs text-[#47647B]">Combined Demo Revenue</p>
            <p className="text-2xl font-extrabold text-[#0D4F83] mt-1 tabular-nums">
              ₹{(totalCourseRev + totalEbookRev).toLocaleString('en-IN')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5">
              <p className="text-[11px] text-[#47647B]">Course Sales</p>
              <p className="text-lg font-extrabold text-[#1679B9] mt-1 tabular-nums">
                ₹{totalCourseRev.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5">
              <p className="text-[11px] text-[#47647B]">eBook Sales</p>
              <p className="text-lg font-extrabold text-[#059669] mt-1 tabular-nums">
                ₹{totalEbookRev.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-1.5">
          {(['All', 'Course', 'eBook'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`min-h-[38px] px-4 rounded-xl text-xs font-semibold ${
                filter === f
                  ? 'bg-[#0D4F83] text-white'
                  : 'bg-white border border-[#DCEAF4] text-[#3D5B73]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Patient Orders ({filteredOrders.length})
          </h3>
          {filteredOrders.length === 0 ? (
            <p className="text-xs text-[#47647B]">No orders found.</p>
          ) : (
            <div className="divide-y divide-[#EDF4F9]">
              {filteredOrders.map((ord) => (
                <div key={ord.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#0D4F83] truncate">{ord.itemTitle}</p>
                    <p className="text-xs text-[#47647B] tabular-nums truncate">
                      {ord.patientName} ({ord.uid}) · {ord.itemType}
                    </p>
                    <p className="text-[11px] font-mono text-[#64748B] truncate">
                      {ord.id} · {ord.paymentMethod} ·{' '}
                      {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-[#1679B9] tabular-nums">
                      ₹{ord.amount.toLocaleString('en-IN')}
                    </p>
                    <span className="text-[11px] font-semibold text-[#059669] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Demo Paid
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
