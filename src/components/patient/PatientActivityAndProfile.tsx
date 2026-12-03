import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Edit3,
  GraduationCap,
  LogOut,
  MapPin,
  MessageSquare,
  Receipt,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PatientAccount, PurchaseOrder } from '../../types/app';
import {
  AndroidExpoGuideModal,
  ConfirmDialog,
  InvoiceModal,
  TopAppBar,
} from '../ui/MobilePrimitives';
import { PatientRoute } from './PatientHome';

export function ActivityTab({
  onNavigate,
  onBack,
}: {
  onNavigate: (route: PatientRoute) => void;
  onBack?: () => void;
}) {
  const { data, currentPatient, hasPurchased, getCourseProgress } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);

  const myOrders = data.orders.filter((o) => o.uid === currentPatient?.uid);
  const myCourses = data.courses.filter((c) => c.published && hasPurchased(c.id));
  const mySubmissions = data.submissions.filter((s) => s.uid === currentPatient?.uid);
  const myEnquiries = data.enquiries.filter(
    (e) => e.uid === currentPatient?.uid || e.email === currentPatient?.email
  );

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar
        title="Activity & Records"
        onBack={onBack}
        rightAction={
          <button
            type="button"
            onClick={() => onNavigate({ name: 'notifications' })}
            aria-label="Notifications"
            className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-[#0D4F83] hover:bg-[#EAF5FC]"
          >
            <Bell className="w-5 h-5" />
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-5">
        {/* Shortcut Strip */}
        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              label: 'Questionnaire',
              icon: ClipboardCheck,
              action: () => onNavigate({ name: 'questionnaire' }),
            },
            {
              label: 'Enquiries',
              icon: MessageSquare,
              action: () => onNavigate({ name: 'enquiries' }),
            },
            {
              label: 'Articles',
              icon: BookOpen,
              action: () => onNavigate({ name: 'articles' }),
            },
            {
              label: 'Testimonials',
              icon: GraduationCap,
              action: () => onNavigate({ name: 'testimonials' }),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="min-h-[54px] p-3 rounded-2xl bg-white border border-[#DCEAF4] hover:border-[#1679B9] flex items-center gap-2.5 text-left"
              >
                <Icon className="w-4 h-4 text-[#1679B9] shrink-0" />
                <span className="text-xs font-bold text-[#0D4F83] truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* My Learning Progress */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
          <h2 className="text-sm font-bold text-[#0D4F83]">
            My Learning Progress ({myCourses.length})
          </h2>
          {myCourses.length === 0 ? (
            <p className="text-xs text-[#47647B]">
              You have not enrolled in any video courses yet.
            </p>
          ) : (
            <div className="space-y-3">
              {myCourses.map((c) => {
                const prog = getCourseProgress(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onNavigate({ name: 'course-detail', courseId: c.id })}
                    className="w-full text-left p-3 rounded-xl bg-[#F8FCFF] border border-[#EDF4F9]"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#0D4F83]">
                      <span className="min-w-0 truncate">{c.title}</span>
                      <span className="text-[#059669] tabular-nums shrink-0">{prog.percent}%</span>
                    </div>
                    <div className="mt-2 h-1.5 bg-[#E4EEF6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981] rounded-full"
                        style={{ width: `${prog.percent}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#47647B] mt-1.5 tabular-nums">
                      {prog.completed} of {prog.total} lessons completed
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Purchase History & Invoices */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
          <h2 className="text-sm font-bold text-[#0D4F83]">
            Purchase History & Invoices ({myOrders.length})
          </h2>
          {myOrders.length === 0 ? (
            <p className="text-xs text-[#47647B]">No purchases recorded yet.</p>
          ) : (
            <div className="divide-y divide-[#EDF4F9]">
              {myOrders.map((ord) => (
                <div key={ord.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#0D4F83] truncate">{ord.itemTitle}</p>
                    <p className="text-xs text-[#47647B] tabular-nums truncate">
                      {ord.itemType} · {ord.id} ·{' '}
                      {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-[#1679B9] tabular-nums">
                      ₹{ord.amount.toLocaleString('en-IN')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(ord)}
                      className="text-xs font-semibold text-[#059669] inline-flex items-center gap-1 mt-0.5"
                    >
                      <Receipt className="w-3.5 h-3.5" /> Invoice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Questionnaire & Enquiries Summary */}
        <div className="space-y-4">
          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0D4F83]">Questionnaire History</h3>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'questionnaire' })}
                className="text-xs font-semibold text-[#1679B9]"
              >
                Take Quiz →
              </button>
            </div>
            {mySubmissions.length === 0 ? (
              <p className="text-xs text-[#47647B]">No submissions yet.</p>
            ) : (
              mySubmissions.slice(0, 3).map((s) => (
                <div
                  key={s.id}
                  className="p-2.5 rounded-xl bg-[#F8FCFF] border border-[#EDF4F9] flex justify-between gap-2 text-xs"
                >
                  <span className="font-medium text-[#102A43] min-w-0 truncate">{s.band}</span>
                  <span className="font-bold text-[#1679B9] tabular-nums shrink-0">{s.percent}%</span>
                </div>
              ))
            )}
          </section>

          <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0D4F83]">Enquiry Updates</h3>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'enquiries' })}
                className="text-xs font-semibold text-[#1679B9]"
              >
                New Enquiry →
              </button>
            </div>
            {myEnquiries.length === 0 ? (
              <p className="text-xs text-[#47647B]">No enquiries yet.</p>
            ) : (
              myEnquiries.slice(0, 3).map((e) => (
                <div
                  key={e.id}
                  className="p-2.5 rounded-xl bg-[#F8FCFF] border border-[#EDF4F9] flex justify-between text-xs gap-2"
                >
                  <span className="font-medium text-[#102A43] min-w-0 truncate">{e.subject}</span>
                  <span className="font-bold text-[#059669] shrink-0">{e.status}</span>
                </div>
              ))
            )}
          </section>
        </div>
      </div>

      <InvoiceModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
}

export function ProfileTab({
  onNavigate,
  onBack,
}: {
  onNavigate: (route: PatientRoute) => void;
  onBack?: () => void;
}) {
  const { data, currentPatient, updatePatientProfile, logout, resetDemoData } = useApp();
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(currentPatient?.fullName || '');
  const [mobile, setMobile] = useState(currentPatient?.mobile || '');
  const [age, setAge] = useState(String(currentPatient?.age || 35));
  const [gender, setGender] = useState<PatientAccount['gender']>(
    currentPatient?.gender || 'Female'
  );
  const [address, setAddress] = useState(currentPatient?.address || '');
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showExpoModal, setShowExpoModal] = useState(false);

  if (!currentPatient) return null;

  const myOrdersCount = data.orders.filter((o) => o.uid === currentPatient.uid).length;
  const myQuizCount = data.submissions.filter((s) => s.uid === currentPatient.uid).length;

  const initials = currentPatient.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePatientProfile(currentPatient.uid, {
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      age: Number(age) || currentPatient.age,
      gender,
      address: address.trim(),
    });
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar title="Edit Profile" onBack={() => setEditing(false)} />
        <form onSubmit={handleSave} className="px-4 pt-4 space-y-3.5">
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Full Name</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Mobile Number
              </label>
              <input
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Mobile Number"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Age</label>
                <input
                  required
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Age"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as PatientAccount['gender'])}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm bg-white"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Address</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Address"
                className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white text-sm font-semibold"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="My Profile" onBack={onBack} />
      <div className="px-4 pt-4 space-y-4">
        {/* Identity Header Card */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0D4F83] to-[#1679B9] text-white font-bold text-base flex items-center justify-center shrink-0">
              {initials || 'PT'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono text-[#1679B9] font-semibold truncate">
                {currentPatient.uid}
              </p>
              <h2 className="text-base font-bold text-[#0D4F83] truncate">
                {currentPatient.fullName}
              </h2>
              <p className="text-xs text-[#47647B] truncate">{currentPatient.email}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(true)}
              aria-label="Edit profile"
              className="min-h-[40px] px-3 rounded-xl bg-[#F1F8FD] text-[#1679B9] text-xs font-semibold inline-flex items-center gap-1 shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>

          <div className="pt-2.5 border-t border-[#EDF4F9] grid grid-cols-2 gap-2 text-xs text-[#47647B]">
            <div className="truncate">Mobile: {currentPatient.mobile}</div>
            <div className="truncate text-right">
              Age {currentPatient.age} · {currentPatient.gender}
            </div>
            <div className="col-span-2 flex items-start gap-1.5 text-[#47647B]">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1679B9]" />
              <span className="leading-snug">{currentPatient.address}</span>
            </div>
          </div>
        </section>

        {/* Learning & Wellness Navigation Rows */}
        <section className="space-y-1.5">
          <p className="text-xs font-semibold text-[#47647B] px-1">Learning & Records</p>
          <div className="bg-white rounded-2xl border border-[#DCEAF4] divide-y divide-[#EDF4F9] overflow-hidden">
            {[
              {
                label: 'My Learning & Courses',
                meta: 'Track video lessons',
                icon: GraduationCap,
                action: () => onNavigate({ name: 'tabs', tab: 'courses' }),
              },
              {
                label: 'My Purchases & Invoices',
                meta: `${myOrdersCount} orders`,
                icon: Receipt,
                action: () => onNavigate({ name: 'tabs', tab: 'activity' }),
              },
              {
                label: 'Questionnaire History',
                meta: `${myQuizCount} submissions`,
                icon: ClipboardCheck,
                action: () => onNavigate({ name: 'questionnaire' }),
              },
              {
                label: 'Counselling & Enquiries',
                meta: 'Ask the institute',
                icon: MessageSquare,
                action: () => onNavigate({ name: 'enquiries' }),
              },
              {
                label: 'Notifications',
                meta: 'Announcements & updates',
                icon: Bell,
                action: () => onNavigate({ name: 'notifications' }),
              },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <button
                  key={row.label}
                  type="button"
                  onClick={row.action}
                  className="w-full min-h-[54px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] active:bg-[#F1F8FD] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#0D4F83] truncate">{row.label}</p>
                    <p className="text-[11px] text-[#47647B] truncate">{row.meta}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* App Tools */}
        <section className="space-y-1.5">
          <p className="text-xs font-semibold text-[#47647B] px-1">App & Device</p>
          <div className="bg-white rounded-2xl border border-[#DCEAF4] divide-y divide-[#EDF4F9] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExpoModal(true)}
              className="w-full min-h-[54px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Expo Android & APK Guide</p>
                <p className="text-[11px] text-[#47647B]">Standalone React Native build steps</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[54px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Reset Demo Data</p>
                <p className="text-[11px] text-[#47647B]">Restore original sample records</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
          </div>
        </section>

        {/* Native Full-Width Sign Out Row */}
        <button
          type="button"
          onClick={() => setConfirmLogout(true)}
          className="w-full min-h-[52px] rounded-2xl bg-white border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEF2F2] font-semibold text-sm flex items-center justify-center gap-2 transition"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset Demo Data?"
        message="This will restore all sample courses, patients, enquiries, and questionnaire records to defaults."
        confirmLabel="Reset"
        destructive
        onConfirm={() => {
          setConfirmReset(false);
          resetDemoData();
        }}
        onCancel={() => setConfirmReset(false)}
      />

      <ConfirmDialog
        open={confirmLogout}
        title="Sign Out?"
        message="Your demo data and progress remain saved locally on this device."
        confirmLabel="Sign Out"
        destructive
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
        }}
        onCancel={() => setConfirmLogout(false)}
      />

      <AndroidExpoGuideModal open={showExpoModal} onClose={() => setShowExpoModal(false)} />
    </div>
  );
}
