
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreens } from './components/auth/AuthScreens';
import { PatientShell } from './components/patient/PatientShell';
import { AdminShell } from './components/admin/AdminShell';
import { AndroidPhoneFrame } from './components/ui/AndroidPhoneFrame';

function AppRoot() {
  const { session, currentPatient, toastMessage } = useApp();

  const renderMain = () => {
    if (session.role === 'admin') {
      return <AdminShell />;
    }

    if (session.role === 'patient' && currentPatient) {
      return <PatientShell />;
    }

    // Always display login for guest users
    return <AuthScreens />;
  };

  return (
    <AndroidPhoneFrame>
      {renderMain()}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[332px] bg-[#0D4F83] text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
          <span className="flex-1 min-w-0 leading-snug">
            {toastMessage}
          </span>
        </div>
      )}
    </AndroidPhoneFrame>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoot />
    </AppProvider>
  );
}
