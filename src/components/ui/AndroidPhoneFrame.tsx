import React, { useEffect, useState } from 'react';
import { BatteryCharging, Signal, Wifi } from 'lucide-react';

const FRAME_LOGICAL_WIDTH = 382;
const FRAME_LOGICAL_HEIGHT = 812;

export function AndroidPhoneFrame({ children }: { children: React.ReactNode }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (typeof window === 'undefined') return;
      if (window.innerWidth < 640) {
        setScale(1);
        return;
      }
      const availH = window.innerHeight - 36;
      const availW = window.innerWidth - 36;
      const s = Math.min(1, availH / FRAME_LOGICAL_HEIGHT, availW / FRAME_LOGICAL_WIDTH);
      setScale(Math.max(0.68, Number(s.toFixed(3))));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#E6EFF8] via-[#EEF5FB] to-[#E2EDF7] flex flex-col items-center justify-center sm:p-4 overflow-hidden">
      {/* Desktop/tablet wrapper scales the tall 9:19.2 Android chassis proportionally so it never squishes into a tablet */}
      <div
        className="w-full h-screen sm:w-auto sm:h-auto flex items-center justify-center"
        style={
          scale < 1
            ? {
                width: `${Math.round(FRAME_LOGICAL_WIDTH * scale)}px`,
                height: `${Math.round(FRAME_LOGICAL_HEIGHT * scale)}px`,
              }
            : undefined
        }
      >
        <div
          style={
            scale < 1
              ? {
                  width: `${FRAME_LOGICAL_WIDTH}px`,
                  height: `${FRAME_LOGICAL_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'center center',
                }
              : undefined
          }
          className="w-full h-full sm:w-[382px] sm:h-[812px] sm:rounded-[48px] sm:bg-gradient-to-b sm:from-[#263140] sm:via-[#151C26] sm:to-[#1E2734] sm:p-[11px] sm:shadow-[0_30px_80px_rgba(13,79,131,0.28),0_4px_18px_rgba(15,23,42,0.2)] sm:ring-1 sm:ring-white/25 flex flex-col relative shrink-0"
        >
          {/* Android Hardware Side Keys (Power & Volume Rocker) */}
          <div className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-16 bg-[#364354] rounded-l-sm" />
          <div className="hidden sm:block absolute -left-[3px] top-56 w-[3px] h-10 bg-[#364354] rounded-l-sm" />
          <div className="hidden sm:block absolute -right-[3px] top-44 w-[3px] h-14 bg-[#364354] rounded-r-sm" />

          {/* Top Earpiece Speaker Slit */}
          <div className="hidden sm:flex absolute top-[5px] left-1/2 -translate-x-1/2 w-16 h-[3px] rounded-full bg-[#0D131A] z-50" />

          {/* Android Screen Container: transform creates containing block for fixed sheets/dialogs inside the phone */}
          <div
            style={{ transform: 'translateZ(0)' }}
            className="flex-1 w-full h-full min-h-0 bg-[#F8FCFF] sm:rounded-[37px] overflow-hidden flex flex-col relative"
          >
            {/* Android System Status Bar */}
            <div className="hidden sm:flex h-8 shrink-0 bg-white border-b border-[#EDF4F9] px-5 items-center justify-between text-[11px] font-semibold text-[#0D4F83] select-none relative z-40">
              <span className="tabular-nums tracking-tight">9:41</span>
              {/* Punch-Hole Front Camera */}
              <div className="w-3.5 h-3.5 rounded-full bg-[#121820] ring-2 ring-[#E2E8F0] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F]" />
              </div>
              <div className="flex items-center gap-1.5 text-[#0D4F83]">
                <span className="text-[10px] font-bold">5G</span>
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <BatteryCharging className="w-4 h-4 text-[#059669]" />
              </div>
            </div>

            {/* App Root Area (shells manage scrolling & pinned bottom tabs cleanly so nothing hides underneath) */}
            <div className="flex-1 min-h-0 flex flex-col relative overflow-hidden bg-[#F8FCFF]">
              {children}
            </div>

            {/* Android Bottom Gesture Pill Bar */}
            <div className="hidden sm:flex h-4 shrink-0 bg-white border-t border-[#EDF4F9] items-center justify-center z-40">
              <div className="w-28 h-1 rounded-full bg-[#CBD5E1]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
