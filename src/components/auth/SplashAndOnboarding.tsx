import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronRight, GraduationCap, HeartPulse, ShieldCheck } from 'lucide-react';

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(65), 350);
    const t2 = window.setTimeout(() => setProgress(100), 900);
    const t3 = window.setTimeout(onFinish, 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onFinish]);

  return (
    <div className="h-full w-full overflow-y-auto bg-gradient-to-b from-[#FFFFFF] via-[#F4FAFE] to-[#E6F4FC] flex flex-col items-center justify-center px-6 py-8 text-center">
      <div className="w-24 h-24 rounded-3xl bg-white shadow-lg shadow-[#1679B9]/15 border border-[#DCEAF4] p-2.5 flex items-center justify-center animate-screen-in">
        <img
          src={`${import.meta.env.BASE_URL}institute-logo.webp`}
          alt="Diabetes Reversal Lifestyle Institute logo"
          className="w-full h-full object-contain rounded-2xl"
        />
      </div>

      <h1 className="mt-6 text-2xl font-extrabold text-[#0D4F83] tracking-tight max-w-xs">
        Diabetes Reversal Lifestyle Institute
      </h1>
      <p className="mt-2 text-sm text-[#47647B] max-w-xs">
        Evidence-informed lifestyle education, courses, eBooks, and guided wellbeing support
      </p>

      <div className="mt-8 w-48 h-1.5 bg-[#DCEAF4] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#1679B9] to-[#10B981] transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

const SLIDES = [
  {
    icon: ShieldCheck,
    accent: 'text-[#1679B9] bg-[#EAF5FC]',
    title: 'Welcome to the Institute',
    subtitle: 'Healthy Lifestyle Institute',
    body: 'Access structured educational courses, digital eBooks, wellness reflections, and counselling enquiries in one dedicated Android-first experience.',
  },
  {
    icon: HeartPulse,
    accent: 'text-[#059669] bg-[#ECFDF5]',
    title: 'Healthy Lifestyle Education',
    subtitle: 'Food · Movement · Sleep · Stress',
    body: 'Learn sustainable everyday routines covering balanced plates, gentle post-meal movement, sleep consistency, and stress management.',
  },
  {
    icon: GraduationCap,
    accent: 'text-[#1679B9] bg-[#EAF5FC]',
    title: 'Diabetes Awareness & Support',
    subtitle: 'Self-Reflection & Counselling',
    body: 'Complete our interactive 5-option Wellness Questionnaire for self-reflection and connect with institute counsellors. Educational support alongside clinical care.',
  },
  {
    icon: BookOpen,
    accent: 'text-[#059669] bg-[#ECFDF5]',
    title: 'Courses & Digital eBooks',
    subtitle: 'Learn at Your Own Pace',
    body: 'Stream structured video lessons, track completed modules, and read institute eBooks anytime with persistent progress across sessions.',
  },
];

export function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="h-full w-full overflow-y-auto bg-white flex flex-col justify-between px-6 py-6 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}institute-logo.webp`}
            alt="Institute Logo"
            className="w-9 h-9 rounded-xl object-contain border border-[#DCEAF4]"
          />
          <span className="text-sm font-bold text-[#0D4F83]">DRLI Mobile</span>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="min-h-[44px] px-3 text-sm font-semibold text-[#47647B] hover:text-[#1679B9]"
        >
          Skip
        </button>
      </div>

      <div key={step} className="my-auto py-8 flex flex-col items-center text-center animate-screen-in">
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center ${current.accent}`}>
          <Icon className="w-10 h-10" />
        </div>
        <p className="mt-6 text-xs font-semibold text-[#059669] tracking-wide">
          {current.subtitle}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0D4F83] tracking-tight">
          {current.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#47647B] leading-relaxed max-w-sm">
          {current.body}
        </p>
      </div>

      <div className="space-y-5">
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setStep(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === step ? 'w-7 bg-[#1679B9]' : 'w-2 bg-[#DCEAF4]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="min-h-[48px] px-5 rounded-2xl border border-[#DCEAF4] text-sm font-semibold text-[#3D5B73]"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={() => (isLast ? onDone() : setStep((s) => s + 1))}
            className="flex-1 min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
          >
            {isLast ? 'Get Started' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
