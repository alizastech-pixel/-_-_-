import React, { useEffect, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Home,
  Moon,
  ScrollText,
  Sun,
} from 'lucide-react';
import { ALL_SUGYOT } from '../data';
import { getSugyaIcon } from './sugyaIcons';

interface TopNavProps {
  activeRoute: 'home' | 'summaries' | number;
  theme: 'light' | 'dark';
  onNavigate: (route: 'home' | 'summaries' | number) => void;
  onToggleTheme: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeRoute,
  theme,
  onNavigate,
  onToggleTheme,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  const isSugyaActive = typeof activeRoute === 'number';
  const activeSugya = isSugyaActive
    ? ALL_SUGYOT.find((s) => s.id === activeRoute)
    : undefined;
  const ActiveSugyaIcon = activeSugya ? getSugyaIcon(activeSugya.id) : BookOpen;

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideDesktop = desktopContainerRef.current?.contains(target);
      const insideMobile = mobileContainerRef.current?.contains(target);
      if (!insideDesktop && !insideMobile) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleSelectRoute = (route: 'home' | 'summaries' | number) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const renderSugyotPopupList = () => (
    <div role="menu" aria-label="בחירת סוגיה" className="space-y-1">
      <div className="px-3 py-1.5 text-[11px] font-semibold text-[#5A635A] dark:text-[#9AA59A]">
        בחר סוגיה ללימוד
      </div>
      {ALL_SUGYOT.map((s) => {
        const isCurrent = activeRoute === s.id;
        const Icon = getSugyaIcon(s.id);
        return (
          <button
            key={s.id}
            type="button"
            role="menuitem"
            onClick={() => handleSelectRoute(s.id)}
            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-right transition-colors ${
              isCurrent
                ? 'bg-[#EBF0E5] text-[#2D3D20] dark:bg-[#242E1E] dark:text-[#A3C482]'
                : 'text-[#252B25] hover:bg-[#F2F4F0] dark:text-[#DCE1DC] dark:hover:bg-[#232923]'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isCurrent
                    ? 'text-[#4B6435] dark:text-[#8FB36C]'
                    : 'text-[#5A635A] dark:text-[#9AA59A]'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="truncate text-[0.88rem] font-semibold leading-tight">
                  סוגיה {s.hebrewNumber} · {s.shortTitle}
                </div>
                <div className="mt-0.5 text-[11px] text-[#5E675E] dark:text-[#8E998E]">
                  {s.dafRef}
                </div>
              </div>
            </div>
            {isCurrent && (
              <Check
                className="h-4 w-4 shrink-0 text-[#4B6435] dark:text-[#8FB36C]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <header className="no-print sticky top-2.5 sm:top-3 z-40 mx-auto w-full max-w-[1160px] px-3 sm:px-6">
        <div className="flex items-center justify-between gap-4 lg:gap-8 rounded-full border border-[#D4DAD0] bg-white/92 px-3.5 py-1.5 sm:px-5 sm:py-2 shadow-[0_4px_16px_-4px_rgba(28,33,28,0.08)] backdrop-blur-md dark:border-[#2C332B] dark:bg-[#191D19]/92 dark:shadow-[0_4px_18px_-4px_rgba(0,0,0,0.45)]">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelectRoute('home')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-1.5 py-1 font-torah text-[1.08rem] font-bold tracking-tight text-[#1C211C] transition-colors hover:text-[#4B6435] dark:text-[#EDF1EC] dark:hover:text-[#8FB36C]"
          >
            <ScrollText
              className="h-4 w-4 text-[#4B6435] dark:text-[#8FB36C]"
              aria-hidden="true"
            />
            <span>סוכה · 6281</span>
          </button>

          {/* Zone 2: Desktop 3-Item Navigation (Right: Home | Center: Sugyot Popup | Left: Summaries) */}
          <nav
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center justify-center gap-2 lg:gap-3 text-[0.86rem] font-medium"
          >
            {/* 1. Right in RTL: Home */}
            <button
              type="button"
              onClick={() => handleSelectRoute('home')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 transition-colors ${
                activeRoute === 'home'
                  ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                  : 'text-[#4B554D] hover:bg-[#EEF1EB] hover:text-[#1C211C] dark:text-[#A4AFA4] dark:hover:bg-[#242A24] dark:hover:text-[#EDF1EC]'
              }`}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>דף הבית</span>
            </button>

            {/* 2. Center: Sugyot Popup Trigger */}
            <div ref={desktopContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 transition-colors ${
                  isSugyaActive
                    ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                    : menuOpen
                      ? 'bg-[#EEF1EB] text-[#1C211C] dark:bg-[#242A24] dark:text-[#EDF1EC]'
                      : 'text-[#4B554D] hover:bg-[#EEF1EB] hover:text-[#1C211C] dark:text-[#A4AFA4] dark:hover:bg-[#242A24] dark:hover:text-[#EDF1EC]'
                }`}
              >
                <ActiveSugyaIcon className="h-4 w-4" aria-hidden="true" />
                <span>
                  {activeSugya ? `סוגיה ${activeSugya.hebrewNumber}` : 'הסוגיות'}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {menuOpen && (
                <div className="absolute top-full right-1/2 mt-2.5 w-[330px] translate-x-1/2 rounded-2xl border border-[#D4DAD0] bg-white p-2 shadow-[0_14px_34px_-8px_rgba(24,30,24,0.2)] dark:border-[#2E362D] dark:bg-[#191D19] dark:shadow-[0_14px_34px_-8px_rgba(0,0,0,0.6)]">
                  {renderSugyotPopupList()}
                </div>
              )}
            </div>

            {/* 3. Left in RTL: Summaries */}
            <button
              type="button"
              onClick={() => handleSelectRoute('summaries')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 transition-colors ${
                activeRoute === 'summaries'
                  ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                  : 'text-[#4B554D] hover:bg-[#EEF1EB] hover:text-[#1C211C] dark:text-[#A4AFA4] dark:hover:bg-[#242A24] dark:hover:text-[#EDF1EC]'
              }`}
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>סיכומים</span>
            </button>
          </nav>

          {/* Zone 3: Theme Toggle Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'מעבר למצב יום' : 'מעבר למצב לילה'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#CED5C9] bg-[#F6F8F5] px-3 py-1.5 text-xs font-medium text-[#252B25] transition-colors hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#222722] dark:text-[#DCE1DC] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>מצב יום</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>מצב לילה</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom 3-Icon Pill Navigation + Popup */}
      <div ref={mobileContainerRef} className="no-print md:hidden">
        {menuOpen && (
          <div
            role="presentation"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/25 backdrop-blur-[1px]"
          />
        )}

        {menuOpen && (
          <div className="fixed bottom-[72px] inset-x-3 z-50 mx-auto max-w-md rounded-2xl border border-[#D4DAD0] bg-white p-2.5 shadow-[0_14px_34px_-6px_rgba(24,30,24,0.28)] dark:border-[#2E362D] dark:bg-[#191D19] dark:shadow-[0_14px_34px_-6px_rgba(0,0,0,0.7)]">
            {renderSugyotPopupList()}
          </div>
        )}

        <nav
          aria-label="ניווט מהיר במובייל"
          className="fixed bottom-2.5 inset-x-3 z-40 mx-auto max-w-sm rounded-full border border-[#D4DAD0] bg-white/95 px-2 py-1 shadow-[0_6px_22px_-4px_rgba(28,33,28,0.16)] backdrop-blur-md dark:border-[#2C332B] dark:bg-[#191D19]/95 dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.55)]"
        >
          <div className="grid grid-cols-3 items-center gap-1">
            {/* 1. Right in RTL: Home */}
            <button
              type="button"
              onClick={() => handleSelectRoute('home')}
              aria-label="דף הבית"
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                activeRoute === 'home'
                  ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                  : 'text-[#4B554D] hover:bg-[#EEF1EB] dark:text-[#A4AFA4] dark:hover:bg-[#242A24]'
              }`}
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>בית</span>
            </button>

            {/* 2. Center: Sugyot Popup Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="בחר סוגיה"
              className={`flex min-h-[44px] items-center justify-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                isSugyaActive
                  ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                  : menuOpen
                    ? 'bg-[#EEF1EB] text-[#1C211C] dark:bg-[#242A24] dark:text-[#EDF1EC]'
                    : 'text-[#4B554D] hover:bg-[#EEF1EB] dark:text-[#A4AFA4] dark:hover:bg-[#242A24]'
              }`}
            >
              <ActiveSugyaIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {activeSugya ? `סוגיה ${activeSugya.hebrewNumber}` : 'סוגיות'}
              </span>
              <ChevronUp
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {/* 3. Left in RTL: Summaries */}
            <button
              type="button"
              onClick={() => handleSelectRoute('summaries')}
              aria-label="סיכומים"
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                activeRoute === 'summaries'
                  ? 'bg-[#4B6435] text-white dark:bg-[#6E8E50] dark:text-white'
                  : 'text-[#4B554D] hover:bg-[#EEF1EB] dark:text-[#A4AFA4] dark:hover:bg-[#242A24]'
              }`}
            >
              <BookMarked className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>סיכומים</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};
