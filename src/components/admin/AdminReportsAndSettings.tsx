import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Terminal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AndroidExpoGuideModal, ConfirmDialog, TopAppBar } from '../ui/MobilePrimitives';

/* =========================================================
 * MODULE 9: REPORTS (6 Reports + CSV Export)
 * ========================================================= */
export function AdminReportsModule({ onBack }: { onBack?: () => void }) {
  const { data, showToast } = useApp();
  const [activeReport, setActiveReport] = useState<
    'patients' | 'courses' | 'ebooks' | 'purchases' | 'enquiries' | 'questionnaire'
  >('patients');

  const exportCsv = (filename: string, headers: string[], rows: (string | number)[][]) => {
    const csv = [
      headers.join(','),
      ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`);
  };

  const handleExportCurrent = () => {
    if (activeReport === 'patients') {
      exportCsv(
        'patient-registration-report.csv',
        ['UID', 'Full Name', 'Email', 'Mobile', 'Age', 'Gender', 'Status', 'Registered On'],
        data.patients.map((p) => [
          p.uid,
          p.fullName,
          p.email,
          p.mobile,
          p.age,
          p.gender,
          p.accountStatus,
          p.createdAt,
        ])
      );
    } else if (activeReport === 'courses') {
      exportCsv(
        'course-sales-report.csv',
        ['Course', 'Category', 'Price', 'Purchases', 'Revenue'],
        data.courses.map((c) => [c.title, c.category, c.price, c.purchasesCount, c.price * c.purchasesCount])
      );
    } else if (activeReport === 'ebooks') {
      exportCsv(
        'ebook-sales-report.csv',
        ['eBook', 'Author', 'Price', 'Purchases', 'Revenue'],
        data.ebooks.map((b) => [b.title, b.author, b.price, b.purchasesCount, b.price * b.purchasesCount])
      );
    } else if (activeReport === 'purchases') {
      exportCsv(
        'purchase-report.csv',
        ['Order ID', 'Patient UID', 'Item', 'Type', 'Amount', 'Method', 'Date'],
        data.orders.map((o) => [o.id, o.uid, o.itemTitle, o.itemType, o.amount, o.paymentMethod, o.createdAt])
      );
    } else if (activeReport === 'enquiries') {
      exportCsv(
        'enquiry-report.csv',
        ['Name', 'Type', 'Subject', 'Email', 'Phone', 'Status', 'Date'],
        data.enquiries.map((e) => [e.name, e.type, e.subject, e.email, e.phone, e.status, e.createdAt])
      );
    } else {
      exportCsv(
        'questionnaire-participation-report.csv',
        ['Patient UID', 'Patient Name', 'Score', 'Max Score', 'Percent', 'Band', 'Submitted At'],
        data.submissions.map((s) => [s.uid, s.patientName, s.score, s.maxScore, s.percent, s.band, s.submittedAt])
      );
    }
  };

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar
        title="Institute Reports"
        onBack={onBack}
        rightAction={
          <button
            type="button"
            onClick={handleExportCurrent}
            className="min-h-[38px] px-3 rounded-xl bg-[#1679B9] text-white text-xs font-semibold inline-flex items-center gap-1"
          >
            <Download className="w-4 h-4" /> CSV
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-4">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'patients', label: 'Patient Registration' },
              { id: 'courses', label: 'Course Sales' },
              { id: 'ebooks', label: 'eBook Sales' },
              { id: 'purchases', label: 'Purchases' },
              { id: 'enquiries', label: 'Enquiries' },
              { id: 'questionnaire', label: 'Questionnaire' },
            ] as const
          ).map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveReport(r.id)}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                activeReport === r.id
                  ? 'bg-[#0D4F83] text-white'
                  : 'bg-white border border-[#DCEAF4] text-[#3D5B73]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-1">
          {activeReport === 'patients' &&
            data.patients.map((p) => (
              <div
                key={p.uid}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">
                    {p.fullName} ({p.uid})
                  </p>
                  <p className="text-[#47647B] truncate">
                    {p.email} · Age {p.age}
                  </p>
                </div>
                <span className="font-semibold text-[#059669] shrink-0">{p.accountStatus}</span>
              </div>
            ))}

          {activeReport === 'courses' &&
            data.courses.map((c) => (
              <div
                key={c.id}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">{c.title}</p>
                  <p className="text-[#47647B]">
                    {c.purchasesCount} sales × ₹{c.price}
                  </p>
                </div>
                <span className="font-bold text-[#1679B9] tabular-nums shrink-0">
                  ₹{(c.price * c.purchasesCount).toLocaleString('en-IN')}
                </span>
              </div>
            ))}

          {activeReport === 'ebooks' &&
            data.ebooks.map((b) => (
              <div
                key={b.id}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">{b.title}</p>
                  <p className="text-[#47647B]">
                    {b.purchasesCount} sales × ₹{b.price}
                  </p>
                </div>
                <span className="font-bold text-[#059669] tabular-nums shrink-0">
                  ₹{(b.price * b.purchasesCount).toLocaleString('en-IN')}
                </span>
              </div>
            ))}

          {activeReport === 'purchases' &&
            data.orders.map((o) => (
              <div
                key={o.id}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">{o.itemTitle}</p>
                  <p className="text-[#47647B] font-mono truncate">
                    {o.id} · {o.uid}
                  </p>
                </div>
                <span className="font-bold text-[#1679B9] tabular-nums shrink-0">
                  ₹{o.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}

          {activeReport === 'enquiries' &&
            data.enquiries.map((e) => (
              <div
                key={e.id}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">{e.subject}</p>
                  <p className="text-[#47647B] truncate">
                    {e.name} · {e.type}
                  </p>
                </div>
                <span className="font-semibold text-[#1679B9] shrink-0">{e.status}</span>
              </div>
            ))}

          {activeReport === 'questionnaire' &&
            data.submissions.map((s) => (
              <div
                key={s.id}
                className="py-2.5 border-b last:border-0 border-[#EDF4F9] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#0D4F83] truncate">
                    {s.patientName} ({s.uid})
                  </p>
                  <p className="text-[#47647B] truncate">
                    {s.band} · {new Date(s.submittedAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <span className="font-bold text-[#059669] tabular-nums shrink-0">
                  {s.percent}%
                </span>
              </div>
            ))}
        </section>
      </div>
    </div>
  );
}

/* =========================================================
 * MODULE 10: ADMIN SETTINGS (Native Android Grouped Settings)
 * ========================================================= */
type SettingsSubView = 'main' | 'institute' | 'contact' | 'password';

export function AdminSettingsModule({
  onBack,
  onOpenReports,
  onOpenPurchases,
}: {
  onBack?: () => void;
  onOpenReports: () => void;
  onOpenPurchases: () => void;
}) {
  const { data, adminUpdateSettings, logout, resetDemoData, showToast } = useApp();
  const [subView, setSubView] = useState<SettingsSubView>('main');

  const [instituteName, setInstituteName] = useState(data.settings.instituteName);
  const [tagline, setTagline] = useState(data.settings.tagline);
  const [banner, setBanner] = useState(data.settings.announcementBanner);
  const [supportEmail, setSupportEmail] = useState(data.settings.supportEmail);
  const [supportPhone, setSupportPhone] = useState(data.settings.supportPhone);
  const [disclaimer, setDisclaimer] = useState(data.settings.medicalDisclaimer);
  const [adminDisplayName, setAdminDisplayName] = useState(data.settings.adminDisplayName);

  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [confirmLogout, setConfirmLogout] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showExpoModal, setShowExpoModal] = useState(false);

  const handleSaveInstitute = (e: React.FormEvent) => {
    e.preventDefault();
    adminUpdateSettings({
      instituteName,
      adminDisplayName,
      tagline,
      announcementBanner: banner,
    });
    setSubView('main');
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    adminUpdateSettings({
      supportEmail,
      supportPhone,
      medicalDisclaimer: disclaimer,
    });
    setSubView('main');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdminPass.length < 6) {
      showToast('Admin password must be at least 6 characters.');
      return;
    }
    if (newAdminPass !== confirmAdminPass) {
      showToast('Passwords do not match.');
      return;
    }
    adminUpdateSettings({ adminPassword: newAdminPass });
    setNewAdminPass('');
    setConfirmAdminPass('');
    setSubView('main');
  };

  if (subView === 'institute') {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar title="Institute Info & Banner" onBack={() => setSubView('main')} />
        <form onSubmit={handleSaveInstitute} className="px-4 pt-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Institute Name
              </label>
              <input
                required
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                placeholder="Diabetes Reversal Lifestyle Institute"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Admin Display Name
              </label>
              <input
                required
                value={adminDisplayName}
                onChange={(e) => setAdminDisplayName(e.target.value)}
                placeholder="Super Administrator"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                App Tagline
              </label>
              <input
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Tagline"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Home Announcement Banner
              </label>
              <textarea
                rows={3}
                value={banner}
                onChange={(e) => setBanner(e.target.value)}
                placeholder="Displayed on the patient home screen…"
                className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white text-sm font-semibold"
          >
            Save Institute Details
          </button>
        </form>
      </div>
    );
  }

  if (subView === 'contact') {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar title="Contact & Disclaimer" onBack={() => setSubView('main')} />
        <form onSubmit={handleSaveContact} className="px-4 pt-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Support Email
              </label>
              <input
                required
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                placeholder="support@institute.org"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Support Phone
              </label>
              <input
                required
                value={supportPhone}
                onChange={(e) => setSupportPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Medical & Educational Disclaimer
              </label>
              <textarea
                rows={4}
                value={disclaimer}
                onChange={(e) => setDisclaimer(e.target.value)}
                placeholder="Disclaimer shown to patients…"
                className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm leading-relaxed"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white text-sm font-semibold"
          >
            Save Contact & Notice
          </button>
        </form>
      </div>
    );
  }

  if (subView === 'password') {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar title="Change Admin Password" onBack={() => setSubView('main')} />
        <form onSubmit={handleChangePassword} className="px-4 pt-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3.5">
            <p className="text-xs text-[#47647B] leading-relaxed">
              Update the local Super Admin sign-in password for this Android app session.
            </p>
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPass ? 'text' : 'password'}
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full min-h-[44px] pl-3 pr-10 rounded-xl border border-[#DCEAF4] text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-1 top-1 min-h-[36px] min-w-[36px] flex items-center justify-center text-[#47647B]"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Confirm New Password
              </label>
              <input
                required
                type={showPass ? 'text' : 'password'}
                value={confirmAdminPass}
                onChange={(e) => setConfirmAdminPass(e.target.value)}
                placeholder="Re-enter password"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#0D4F83] hover:bg-[#09385E] text-white text-sm font-semibold"
          >
            Update Admin Password
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="Settings" onBack={onBack} />
      <div className="px-4 pt-4 space-y-5">
        {/* Admin Identity Card */}
        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0D4F83] to-[#1679B9] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#059669]">Super Administrator</p>
            <h2 className="text-base font-bold text-[#0D4F83] truncate">
              {data.settings.adminDisplayName}
            </h2>
            <p className="text-xs text-[#47647B] truncate">{data.settings.instituteName}</p>
          </div>
        </section>

        {/* Management & Analytics Group */}
        <section className="space-y-1.5">
          <p className="text-xs font-semibold text-[#47647B] px-1">Management & Analytics</p>
          <div className="bg-white rounded-2xl border border-[#DCEAF4] divide-y divide-[#EDF4F9] overflow-hidden">
            <button
              type="button"
              onClick={onOpenPurchases}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAF5FC] text-[#1679B9] flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Purchases & Revenue</p>
                <p className="text-[11px] text-[#47647B]">{data.orders.length} patient orders</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenReports}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Institute Reports & CSV</p>
                <p className="text-[11px] text-[#47647B]">6 downloadable summary reports</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
          </div>
        </section>

        {/* Institute Configuration Group */}
        <section className="space-y-1.5">
          <p className="text-xs font-semibold text-[#47647B] px-1">Institute Configuration</p>
          <div className="bg-white rounded-2xl border border-[#DCEAF4] divide-y divide-[#EDF4F9] overflow-hidden">
            <button
              type="button"
              onClick={() => setSubView('institute')}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Institute Info & Banner</p>
                <p className="text-[11px] text-[#47647B] truncate">{data.settings.tagline}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setSubView('contact')}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Contact & Disclaimer</p>
                <p className="text-[11px] text-[#47647B] truncate">{data.settings.supportEmail}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setSubView('password')}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#0D4F83] flex items-center justify-center shrink-0">
                <KeyRound className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Admin Password & Security</p>
                <p className="text-[11px] text-[#47647B]">Change Super Admin credentials</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
          </div>
        </section>

        {/* Tools & Data Group */}
        <section className="space-y-1.5">
          <p className="text-xs font-semibold text-[#47647B] px-1">App Tools & Data</p>
          <div className="bg-white rounded-2xl border border-[#DCEAF4] divide-y divide-[#EDF4F9] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExpoModal(true)}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F1F8FD] text-[#1679B9] flex items-center justify-center shrink-0">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0D4F83]">Expo Android & APK Guide</p>
                <p className="text-[11px] text-[#47647B]">Standalone React Native build instructions</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[56px] px-3.5 flex items-center gap-3 text-left hover:bg-[#F8FCFF] transition"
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

        {/* Native Full-Width Sign Out Button */}
        <button
          type="button"
          onClick={() => setConfirmLogout(true)}
          className="w-full min-h-[52px] rounded-2xl bg-white border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEF2F2] font-semibold text-sm flex items-center justify-center gap-2 transition"
        >
          <LogOut className="w-4 h-4" />
          Sign Out of Super Admin
        </button>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset Demo Data?"
        message="This will restore all sample courses, patients, enquiries, and questionnaire submissions to defaults."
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
        title="Sign Out of Super Admin?"
        message="You will return to the mobile login screen. All edits remain saved locally."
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
