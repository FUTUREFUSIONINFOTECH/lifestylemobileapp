import React, { useRef, useState } from 'react';
import { Activity, BookOpen, GraduationCap, Home, User } from 'lucide-react';
import { PatientTab } from '../../types/app';
import { PatientHome, PatientRoute } from './PatientHome';
import { CourseDetailScreen, CoursesTab } from './CoursesModule';
import { EbookDetailScreen, EbooksTab } from './EbooksModule';
import {
  ArticlesScreen,
  CommunityScreen,
  EnquiriesScreen,
  InstituteServicesScreen,
  NotificationsScreen,
  QuestionnaireScreen,
  TestimonialsScreen,
} from './WellnessAndCommunity';
import { ActivityTab, ProfileTab } from './PatientActivityAndProfile';

const NAV_TABS: { id: PatientTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'courses', label: 'Courses', icon: GraduationCap },
  { id: 'ebooks', label: 'eBooks', icon: BookOpen },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'profile', label: 'Profile', icon: User },
];

export function PatientShell() {
  const [route, setRoute] = useState<PatientRoute>({ name: 'tabs', tab: 'home' });
  const [history, setHistory] = useState<PatientRoute[]>([]);
  const mainRef = useRef<HTMLElement>(null);

  const navigate = (next: PatientRoute) => {
    setHistory((prev) => [...prev.slice(-12), route]);
    setRoute(next);
    mainRef.current?.scrollTo({ top: 0 });
  };

  const switchTab = (tab: PatientTab) => {
    if (route.name === 'tabs' && route.tab === tab) return;
    if (tab === 'home') {
      setHistory([]);
    } else {
      setHistory((prev) => [...prev.slice(-12), route]);
    }
    setRoute({ name: 'tabs', tab });
    mainRef.current?.scrollTo({ top: 0 });
  };

  const goBack = () => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setRoute({ name: 'tabs', tab: 'home' });
        return [];
      }
      const nextPrev = [...prev];
      const last = nextPrev.pop()!;
      setRoute(last);
      mainRef.current?.scrollTo({ top: 0 });
      return nextPrev;
    });
  };

  const activeTab: PatientTab = route.name === 'tabs' ? route.tab : 'home';

  const renderScreen = () => {
    switch (route.name) {
      case 'course-detail':
        return <CourseDetailScreen courseId={route.courseId} onBack={goBack} />;
      case 'ebook-detail':
        return <EbookDetailScreen ebookId={route.ebookId} onBack={goBack} />;
      case 'questionnaire':
        return <QuestionnaireScreen onBack={goBack} />;
      case 'articles':
        return (
          <ArticlesScreen
            initialArticleId={route.articleId}
            onBack={goBack}
            onOpenCommunity={() => navigate({ name: 'community' })}
          />
        );
      case 'community':
        return <CommunityScreen onBack={goBack} />;
      case 'testimonials':
        return <TestimonialsScreen onBack={goBack} />;
      case 'enquiries':
        return <EnquiriesScreen defaultType={route.defaultType} onBack={goBack} />;
      case 'notifications':
        return <NotificationsScreen onBack={goBack} />;
      case 'services':
        return (
          <InstituteServicesScreen
            serviceKey={route.serviceKey}
            onBack={goBack}
            onEnquire={(type) => navigate({ name: 'enquiries', defaultType: type })}
          />
        );
      case 'tabs':
      default:
        switch (route.tab) {
          case 'courses':
            return (
              <CoursesTab
                onBack={goBack}
                onOpenCourse={(c) => navigate({ name: 'course-detail', courseId: c.id })}
              />
            );
          case 'ebooks':
            return (
              <EbooksTab
                onBack={goBack}
                onOpenEbook={(b) => navigate({ name: 'ebook-detail', ebookId: b.id })}
              />
            );
          case 'activity':
            return <ActivityTab onBack={goBack} onNavigate={navigate} />;
          case 'profile':
            return <ProfileTab onBack={goBack} onNavigate={navigate} />;
          case 'home':
          default:
            return (
              <PatientHome
                onNavigate={navigate}
                onSelectCourse={(c) => navigate({ name: 'course-detail', courseId: c.id })}
                onSelectEbook={(b) => navigate({ name: 'ebook-detail', ebookId: b.id })}
              />
            );
        }
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#F8FCFF] text-[#102A43] overflow-hidden">
      <main ref={mainRef} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
        {renderScreen()}
      </main>

      {/* Pinned Android Bottom Navigation on root tabs so zero content is ever covered underneath */}
      {route.name === 'tabs' && (
        <nav
          aria-label="Patient Bottom Navigation"
          className="shrink-0 z-30 bg-white border-t border-[#DCEAF4]"
        >
          <div className="grid grid-cols-5 h-16 items-center">
            {NAV_TABS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 transition ${
                    isActive ? 'text-[#1679B9]' : 'text-[#64748B] hover:text-[#0D4F83]'
                  }`}
                >
                  <div
                    className={`px-3 py-1 rounded-full transition ${
                      isActive ? 'bg-[#EAF5FC]' : 'bg-transparent'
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
