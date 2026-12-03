import React, { useRef, useState } from 'react';
import { BookOpen, Layers, LayoutDashboard, Settings, Users } from 'lucide-react';
import { AdminTab } from '../../types/app';
import {
  AdminDashboard,
  AdminPatientsModule,
  AdminPurchasesModule,
} from './AdminDashboardAndPatients';
import { AdminCatalogModule } from './AdminCatalog';
import { AdminOperationsModule } from './AdminOperations';
import { AdminReportsModule, AdminSettingsModule } from './AdminReportsAndSettings';

type AdminSubRoute = 'none' | 'purchases' | 'reports';

interface AdminRouteState {
  tab: AdminTab;
  subRoute: AdminSubRoute;
}

const ADMIN_TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'catalog', label: 'Catalog', icon: BookOpen },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'operations', label: 'Operations', icon: Layers },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AdminShell() {
  const [route, setRoute] = useState<AdminRouteState>({ tab: 'dashboard', subRoute: 'none' });
  const [history, setHistory] = useState<AdminRouteState[]>([]);
  const [opsInitialTab, setOpsInitialTab] = useState<
    'enquiries' | 'content' | 'testimonials' | 'questionnaire'
  >('enquiries');
  const mainRef = useRef<HTMLElement>(null);

  const navigate = (next: AdminRouteState) => {
    setHistory((prev) => [...prev.slice(-12), route]);
    setRoute(next);
    mainRef.current?.scrollTo({ top: 0 });
  };

  const switchTab = (nextTab: AdminTab) => {
    if (route.subRoute === 'none' && route.tab === nextTab) return;
    if (nextTab === 'dashboard') {
      setHistory([]);
    } else {
      setHistory((prev) => [...prev.slice(-12), route]);
    }
    setRoute({ tab: nextTab, subRoute: 'none' });
    mainRef.current?.scrollTo({ top: 0 });
  };

  const goBack = () => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setRoute({ tab: 'dashboard', subRoute: 'none' });
        return [];
      }
      const copy = [...prev];
      const last = copy.pop()!;
      setRoute(last);
      mainRef.current?.scrollTo({ top: 0 });
      return copy;
    });
  };

  const renderContent = () => {
    if (route.subRoute === 'purchases') {
      return <AdminPurchasesModule onBack={goBack} />;
    }
    if (route.subRoute === 'reports') {
      return <AdminReportsModule onBack={goBack} />;
    }

    switch (route.tab) {
      case 'catalog':
        return <AdminCatalogModule onBack={goBack} />;
      case 'patients':
        return <AdminPatientsModule onBack={goBack} />;
      case 'operations':
        return <AdminOperationsModule initialSubTab={opsInitialTab} onBack={goBack} />;
      case 'settings':
        return (
          <AdminSettingsModule
            onBack={goBack}
            onOpenPurchases={() => navigate({ tab: route.tab, subRoute: 'purchases' })}
            onOpenReports={() => navigate({ tab: route.tab, subRoute: 'reports' })}
          />
        );
      case 'dashboard':
      default:
        return (
          <AdminDashboard
            onJump={(target) => {
              if (target === 'purchases') navigate({ tab: route.tab, subRoute: 'purchases' });
              else if (target === 'reports') navigate({ tab: route.tab, subRoute: 'reports' });
              else if (target === 'enquiries') {
                setOpsInitialTab('enquiries');
                navigate({ tab: 'operations', subRoute: 'none' });
              } else if (target === 'catalog') navigate({ tab: 'catalog', subRoute: 'none' });
              else if (target === 'patients') navigate({ tab: 'patients', subRoute: 'none' });
              else if (target === 'settings') navigate({ tab: 'settings', subRoute: 'none' });
            }}
          />
        );
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#F8FCFF] text-[#102A43] overflow-hidden">
      <main ref={mainRef} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
        {renderContent()}
      </main>

      {/* Pinned Super Admin Bottom Navigation on root tabs */}
      {route.subRoute === 'none' && (
        <nav
          aria-label="Super Admin Bottom Navigation"
          className="shrink-0 z-30 bg-[#0D4F83] text-white border-t border-[#1A629B]"
        >
          <div className="grid grid-cols-5 h-16 items-center">
            {ADMIN_TABS.map((item) => {
              const Icon = item.icon;
              const isActive = route.tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 transition ${
                    isActive ? 'text-white' : 'text-[#A8D2F0] hover:text-white'
                  }`}
                >
                  <div
                    className={`px-3 py-1 rounded-full transition ${
                      isActive ? 'bg-white/20' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] leading-none ${isActive ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
