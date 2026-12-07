import React, { useRef } from 'react';
import {
  Map,
  Tag,
  Heart,
  User,
  BarChart2,
  Menu,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { AppMode, BusinessTab, StudentTab } from '../data/sharksipzData';

interface MobileShellProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onOpenPlan: () => void;
  isOnPlan: boolean;
  showBottomBar: boolean;
  activeStudentTab: StudentTab;
  activeBusinessTab: BusinessTab;
  onSelectStudentTab: (tab: StudentTab) => void;
  onSelectBusinessTab: (tab: BusinessTab) => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  toastMessage: string | null;
  children: React.ReactNode;
}

export function MobileShell({
  mode,
  onModeChange,
  onOpenPlan,
  isOnPlan,
  showBottomBar,
  activeStudentTab,
  activeBusinessTab,
  onSelectStudentTab,
  onSelectBusinessTab,
  onSwipeLeft,
  onSwipeRight,
  toastMessage,
  children,
}: MobileShellProps) {
  const startPos = useRef<{ x: number; y: number; time: number } | null>(null);

  const shouldIgnoreTarget = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    return Boolean(target.closest('[data-no-swipe="true"]'));
  };

  const handlePointerStart = (x: number, y: number, target: EventTarget | null) => {
    if (shouldIgnoreTarget(target)) {
      startPos.current = null;
      return;
    }
    startPos.current = { x, y, time: Date.now() };
  };

  const handlePointerEnd = (x: number, y: number) => {
    if (!startPos.current) return;
    const dx = x - startPos.current.x;
    const dy = y - startPos.current.y;
    const dt = Date.now() - startPos.current.time;
    startPos.current = null;

    if (dt > 700) return;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX >= 52 && absX > absY * 1.35) {
      if (dx < 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center sm:py-5 sm:px-4 bg-[#FCF5E8] sm:bg-[#EDE6D8] select-none">
      {/* Desktop / tablet prototype switcher bar above phone frame */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[393px] mb-3 px-1">
        <div className="flex items-center gap-1 p-1 rounded-full bg-white/85 border border-[#16467A]/10 shadow-xs">
          <button
            type="button"
            onClick={() => onModeChange('student')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              mode === 'student'
                ? 'bg-[#16467A] text-white shadow-xs'
                : 'text-[#5B6470] hover:text-[#16467A]'
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => onModeChange('business')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              mode === 'business'
                ? 'bg-[#16467A] text-white shadow-xs'
                : 'text-[#5B6470] hover:text-[#16467A]'
            }`}
          >
            Cafe Owner
          </button>
        </div>

        <div className="flex items-center gap-2">
          {mode === 'business' && !isOnPlan ? (
            <button
              type="button"
              onClick={onOpenPlan}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#D4EBF4] text-[#16467A] hover:bg-[#C3E2EF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Plans
            </button>
          ) : (
            <span className="text-[11px] font-medium text-[#5B6470]">
              Swipe left / right
            </span>
          )}
        </div>
      </div>

      {/* Mobile Viewport Container: full-bleed on mobile, centered iPhone shell on desktop */}
      <div
        className="relative w-full h-[100dvh] sm:w-[393px] sm:h-[min(852px,calc(100dvh-76px))] bg-[#FCF5E8] sm:rounded-[44px] sm:border-[8px] sm:border-[#1E293B] sm:shadow-[0_28px_70px_-15px_rgba(22,70,122,0.28)] overflow-hidden flex flex-col"
        onTouchStart={(e) => {
          const t = e.changedTouches[0];
          if (t) handlePointerStart(t.clientX, t.clientY, e.target);
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0];
          if (t) handlePointerEnd(t.clientX, t.clientY);
        }}
        onMouseDown={(e) => {
          if (e.button === 0) handlePointerStart(e.clientX, e.clientY, e.target);
        }}
        onMouseUp={(e) => {
          if (e.button === 0) handlePointerEnd(e.clientX, e.clientY);
        }}
      >
        {/* iOS Status Bar (shown in desktop frame and compact mobile header) */}
        <div className="hidden sm:flex items-center justify-between px-7 pt-3.5 pb-1.5 bg-[#FCF5E8] shrink-0 z-20">
          <span className="text-[15px] font-bold tracking-tight text-[#16467A] tabular-nums">
            9:41
          </span>
          <div className="flex items-center gap-2 text-[#16467A]" aria-hidden="true">
            {/* Signal bars */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
              <rect x="0" y="7" width="3" height="5" rx="0.8" />
              <rect x="4.5" y="5" width="3" height="7" rx="0.8" />
              <rect x="9" y="2.5" width="3" height="9.5" rx="0.8" />
              <rect x="13.5" y="0" width="3" height="12" rx="0.8" />
            </svg>
            {/* Battery */}
            <div className="flex items-center">
              <div className="w-[23px] h-[12px] rounded-[3.5px] border-[1.5px] border-[#16467A] p-[1.5px] flex items-center">
                <div className="w-full h-full bg-[#16467A] rounded-[1.5px]" />
              </div>
              <div className="w-[2px] h-[4.5px] bg-[#16467A] rounded-r-full ml-[1px]" />
            </div>
          </div>
        </div>

        {/* Main Screen Viewport */}
        <div className="relative flex-1 min-h-0 overflow-hidden flex flex-col">
          {children}
        </div>

        {/* Floating Confirmation Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="absolute left-4 right-4 bottom-[86px] z-50 flex justify-center pointer-events-none"
          >
            <div className="px-4 py-2.5 rounded-2xl bg-[#16467A] text-white text-xs font-semibold shadow-lg tracking-tight">
              {toastMessage}
            </div>
          </div>
        )}

        {/* Fixed Bottom Tab Navigation */}
        {showBottomBar && (
          <nav
            aria-label={mode === 'student' ? 'Student navigation' : 'Business navigation'}
            className="shrink-0 bg-white border-t border-[#16467A]/8 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:pb-2.5 px-2 z-30"
          >
            {mode === 'student' ? (
              <div className="grid grid-cols-4 items-center">
                <TabItem
                  label="Explore"
                  active={activeStudentTab === 'explore'}
                  onClick={() => onSelectStudentTab('explore')}
                  icon={<Map className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="Deals"
                  active={activeStudentTab === 'deals'}
                  onClick={() => onSelectStudentTab('deals')}
                  icon={<Tag className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="Saved"
                  active={activeStudentTab === 'saved'}
                  onClick={() => onSelectStudentTab('saved')}
                  icon={<Heart className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="You"
                  active={activeStudentTab === 'you'}
                  onClick={() => onSelectStudentTab('you')}
                  icon={<User className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
              </div>
            ) : (
              <div className="grid grid-cols-4 items-center">
                <TabItem
                  label="Overview"
                  active={activeBusinessTab === 'overview'}
                  onClick={() => onSelectBusinessTab('overview')}
                  icon={<BarChart2 className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="Campaigns"
                  active={activeBusinessTab === 'campaigns'}
                  onClick={() => onSelectBusinessTab('campaigns')}
                  icon={<Tag className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="Menu"
                  active={activeBusinessTab === 'menu'}
                  onClick={() => onSelectBusinessTab('menu')}
                  icon={<Menu className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
                <TabItem
                  label="Inbox"
                  active={activeBusinessTab === 'inbox'}
                  onClick={() => onSelectBusinessTab('inbox')}
                  icon={<MessageCircle className="w-[20px] h-[20px]" strokeWidth={1.9} />}
                />
              </div>
            )}

            {/* Home indicator bar inside desktop frame */}
            <div className="hidden sm:flex justify-center mt-2">
              <div className="w-[126px] h-[4.5px] rounded-full bg-[#16467A]" />
            </div>
          </nav>
        )}

        {/* Home indicator bar on full-screen pushed routes (Redeem Deal, Campaigns, Choose Plan) */}
        {!showBottomBar && (
          <div className="hidden sm:flex justify-center py-2 bg-[#FCF5E8] shrink-0">
            <div className="w-[126px] h-[4.5px] rounded-full bg-[#16467A]" />
          </div>
        )}
      </div>
    </div>
  );
}

interface TabItemProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}

function TabItem({ label, active, onClick, icon }: TabItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center min-h-[48px] gap-1 cursor-pointer group focus-visible:outline-none"
      aria-current={active ? 'page' : undefined}
    >
      <div
        className={`w-14 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
          active
            ? 'bg-[#E4EEF7] text-[#16467A]'
            : 'text-[#5B6470] group-hover:text-[#16467A]'
        }`}
      >
        {icon}
      </div>
      <span
        className={`text-[11px] leading-none whitespace-nowrap transition-colors ${
          active ? 'font-bold text-[#16467A]' : 'font-medium text-[#5B6470]'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
