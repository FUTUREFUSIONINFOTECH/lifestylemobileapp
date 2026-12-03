import React, { useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Shield,
  Terminal,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PatientAccount } from '../../types/app';
import { AndroidExpoGuideModal } from '../ui/MobilePrimitives';

type AuthView = 'login' | 'register' | 'forgot' | 'admin';

export function AuthScreens() {
  const { registerPatient, loginPatient, resetPatientPassword, loginAdmin, showToast } = useApp();
  const [view, setView] = useState<AuthView>('login');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [showExpoModal, setShowExpoModal] = useState(false);

  // Patient login
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // Patient register
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [age, setAge] = useState('38');
  const [gender, setGender] = useState<PatientAccount['gender']>('Female');
  const [address, setAddress] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [consent, setConsent] = useState(false);

  // Forgot password
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');
  const [resetConfirmPass, setResetConfirmPass] = useState('');

  // Admin login
  const [adminUser, setAdminUser] = useState('superadmin');
  const [adminPass, setAdminPass] = useState('Admin@123');

  const switchView = (next: AuthView) => {
    setView(next);
    setError(null);
    setInfo(null);
  };

  const handlePatientLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginPatient(identifier, password);
    if (!res.ok) setError(res.error || 'Login failed.');
    else showToast('Signed in to Patient Portal.');
  };

  const fillDemoPatient = () => {
    setIdentifier('DRLI98765432');
    setPassword('Patient@123');
    setError(null);
    setInfo('Demo patient credentials filled. Tap Sign In to continue.');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (regPass.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (regPass !== regConfirm) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    const res = registerPatient({
      fullName,
      email,
      mobile,
      age: Number(age),
      gender,
      address,
      password: regPass,
      consentAccepted: consent,
    });
    if (!res.ok) {
      setError(res.error || 'Could not complete registration.');
      return;
    }
    showToast(`Registered! Your User ID is ${res.patient?.uid}`);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (resetNewPass.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (resetNewPass !== resetConfirmPass) {
      setError('New passwords do not match.');
      return;
    }
    const res = resetPatientPassword(resetIdentifier, resetNewPass);
    if (!res.ok) {
      setError(res.error || 'Unable to reset password.');
      return;
    }
    setInfo('Demo password updated locally. You can now sign in with your new password.');
    setView('login');
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginAdmin(adminUser, adminPass);
    if (!res.ok) setError(res.error || 'Invalid credentials.');
    else showToast('Signed in to Super Admin workspace.');
  };

  return (
    <div className="h-full w-full overflow-y-auto overflow-x-hidden bg-[#F8FCFF] px-3.5 py-4 flex flex-col">
      <div className="w-full my-auto mx-auto bg-white rounded-3xl border border-[#DCEAF4] p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2.5 pb-3.5 border-b border-[#EDF4F9]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={`${import.meta.env.BASE_URL}institute-logo.webp`}
              alt="Diabetes Reversal Lifestyle Institute"
              className="w-10 h-10 rounded-xl object-contain border border-[#DCEAF4] shrink-0"
            />
            <div>
              <h1 className="text-base font-bold text-[#0D4F83] leading-tight">
                Diabetes Reversal Lifestyle Institute
              </h1>
              <p className="text-xs text-[#47647B]">Android Mobile Demo Portal</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowExpoModal(true)}
            title="View Android APK & Expo Code"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#F1F8FD] text-[#1679B9] hover:bg-[#EAF5FC]"
          >
            <Terminal className="w-4 h-4" />
          </button>
        </div>

        {/* Role Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 p-1 bg-[#F1F8FD] rounded-xl border border-[#DCEAF4]">
          <button
            type="button"
            onClick={() => switchView('login')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
              view !== 'admin'
                ? 'bg-white text-[#0D4F83] shadow-xs'
                : 'text-[#47647B] hover:text-[#0D4F83]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Patient App
          </button>
          <button
            type="button"
            onClick={() => switchView('admin')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
              view === 'admin'
                ? 'bg-[#0D4F83] text-white shadow-xs'
                : 'text-[#47647B] hover:text-[#0D4F83]'
            }`}
          >
            <Shield className="w-4 h-4" />
            Super Admin
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] font-medium">
            {error}
          </div>
        )}
        {info && (
          <div className="mt-4 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] font-medium">
            {info}
          </div>
        )}

        {view === 'login' && (
          <form onSubmit={handlePatientLogin} className="mt-5 space-y-3.5 animate-screen-in">
            <div>
              <h2 className="text-lg font-bold text-[#0D4F83]">Patient Sign In</h2>
              <p className="text-xs text-[#47647B] mt-0.5">
                Sign in with your User ID (e.g. DRLI98765432), email, or mobile number.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                User ID / Email / Mobile
              </label>
              <input
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="DRLI98765432 or ananya.rao@example.com"
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#D5E7F3] bg-[#FCFEFF] text-sm focus:outline-none focus:border-[#1679B9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Password</label>
              <div className="relative">
                <input
                  required
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full min-h-[46px] pl-3.5 pr-11 rounded-xl border border-[#D5E7F3] bg-[#FCFEFF] text-sm focus:outline-none focus:border-[#1679B9]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-1 top-1 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#47647B]"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={fillDemoPatient}
                className="min-h-[36px] font-semibold text-[#059669] hover:underline"
              >
                Use Demo Patient Account
              </button>
              <button
                type="button"
                onClick={() => switchView('forgot')}
                className="min-h-[36px] font-semibold text-[#1679B9] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm transition"
            >
              Sign In
            </button>

            <div className="pt-2 border-t border-[#EDF4F9] text-center">
              <button
                type="button"
                onClick={() => switchView('register')}
                className="min-h-[44px] text-sm font-semibold text-[#1679B9] inline-flex items-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" />
                New Patient? Register Account
              </button>
            </div>
          </form>
        )}

        {view === 'register' && (
          <form onSubmit={handleRegister} className="mt-5 space-y-3 animate-screen-in">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => switchView('login')}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#F1F8FD] text-[#0D4F83]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg font-bold text-[#0D4F83]">Patient Registration</h2>
                <p className="text-xs text-[#47647B]">Stored persistently on this device (demo)</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Full Name *</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Suresh Kumar"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Email *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Age *</label>
                <input
                  required
                  type="number"
                  min={12}
                  max={110}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as PatientAccount['gender'])}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#D5E7F3] bg-white text-sm"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Address *</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="City, State"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Password *</label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="Min 6 chars"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                  Confirm Password *
                </label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#1679B9]"
              />
              <span className="text-xs text-[#47647B] leading-relaxed">
                I understand this is a lifestyle education demo app and not medical diagnosis or
                clinical treatment. I consent to storing my profile locally for demo use.
              </span>
            </label>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm"
            >
              Create Patient Account
            </button>
          </form>
        )}

        {view === 'forgot' && (
          <form onSubmit={handleReset} className="mt-5 space-y-3.5 animate-screen-in">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => switchView('login')}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#F1F8FD] text-[#0D4F83]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg font-bold text-[#0D4F83]">Reset Demo Password</h2>
                <p className="text-xs text-[#47647B]">Updates your locally stored account</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Registered Email or User ID
              </label>
              <input
                required
                value={resetIdentifier}
                onChange={(e) => setResetIdentifier(e.target.value)}
                placeholder="DRLI98765432 or email"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                New Password
              </label>
              <input
                required
                type="password"
                minLength={6}
                value={resetNewPass}
                onChange={(e) => setResetNewPass(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Confirm New Password
              </label>
              <input
                required
                type="password"
                minLength={6}
                value={resetConfirmPass}
                onChange={(e) => setResetConfirmPass(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" />
              Reset Password
            </button>
          </form>
        )}

        {view === 'admin' && (
          <form onSubmit={handleAdminLogin} className="mt-5 space-y-3.5 animate-screen-in">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => switchView('login')}
                aria-label="Back to Patient Sign In"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#F1F8FD] text-[#0D4F83] shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-[#0D4F83]">Super Admin Login</h2>
                <p className="text-xs text-[#47647B] mt-0.5">
                  Manage courses, eBooks, patients, enquiries & reports.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Username</label>
              <input
                required
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Password</label>
              <input
                required
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#D5E7F3] text-sm"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#F1F8FD] border border-[#DCEAF4] text-xs text-[#315B7A]">
              Demo Credentials: <span className="font-mono font-semibold">superadmin</span> /{' '}
              <span className="font-mono font-semibold">Admin@123</span>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#0D4F83] hover:bg-[#09385E] text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Open Super Admin Portal
            </button>
          </form>
        )}
      </div>

      <AndroidExpoGuideModal open={showExpoModal} onClose={() => setShowExpoModal(false)} />
    </div>
  );
}
