import React from 'react';
import { ArrowLeft, BookMarked, Home } from 'lucide-react';
import { ALL_SUGYOT, getCustomSummary } from '../data';
import { getSugyaIcon } from './sugyaIcons';

interface SummariesPageProps {
  onNavigate: (route: 'home' | 'summaries' | number) => void;
}

export const SummariesPage: React.FC<SummariesPageProps> = ({ onNavigate }) => {
  const scrollToSummary = (sugyaId: number) => {
    const el = document.getElementById(`summary-sugya-${sugyaId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8 border-b border-[#DCE1D9] pb-7 dark:border-[#2B312A]">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#556055] dark:text-[#9AA59A]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1 hover:text-[#4B6435] hover:underline dark:hover:text-[#8FB36C]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>דף הבית</span>
          </button>
          <span aria-hidden="true">/</span>
          <span className="inline-flex items-center gap-1">
            <BookMarked className="h-3.5 w-3.5 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            <span>סיכום ששת הסוגיות</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>מסכת סוכה · שאלון 6281</span>
        </div>

        <h1 className="font-torah text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.25] text-[#171D17] dark:text-[#EDF1EC]">
          סיכום מרוכז – ששת הסוגיות לבגרות
        </h1>

        <p className="mt-3 max-w-[68ch] text-[0.98rem] leading-[1.75] text-[#3A423A] dark:text-[#C5CDC4]">
          סקירה ממוקדת של כל שש הסוגיות במסכת סוכה – שורש הסוגיה בגמרא, מחלוקות הראשונים,
          העמקת האחרונים וההשלכה ההלכתית והערכית – לחזרה מהירה לפני הבחינה.
        </p>

        {/* Quick Jump Toolbar */}
        <nav
          aria-label="קפיצה מהירה לסיכום סוגיה"
          className="no-print mt-6 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAECE8] p-1 dark:bg-[#1E231E]"
        >
          {ALL_SUGYOT.map((s) => {
            const Icon = getSugyaIcon(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSummary(s.id)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-[#374037] transition-colors hover:bg-white hover:text-[#171D17] dark:text-[#C5CDC4] dark:hover:bg-[#293029] dark:hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  סוגיה {s.hebrewNumber}: {s.shortTitle}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* All 6 Summaries */}
      <div className="space-y-8">
        {ALL_SUGYOT.map((sugya) => {
          const paragraphs = getCustomSummary(sugya.id);
          const Icon = getSugyaIcon(sugya.id);
          const numPrefix = String(sugya.id).padStart(2, '0');

          return (
            <article
              key={sugya.id}
              id={`summary-sugya-${sugya.id}`}
              className="scroll-mt-24 rounded-xl border border-[#DCE1D9] bg-white p-6 sm:p-8 dark:border-[#2C322B] dark:bg-[#1A1E1A]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECEFE9] pb-4 dark:border-[#272D26]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#556055] dark:text-[#9AA59A]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-[#4B6435] dark:text-[#8FB36C]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {numPrefix}. סוגיה {sugya.hebrewNumber}
                      </span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{sugya.dafRef}</span>
                  </div>
                  <h2 className="mt-1.5 font-torah text-[1.5rem] font-bold leading-snug text-[#171D17] dark:text-[#EDF1EC]">
                    {sugya.shortTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(sugya.id)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#CED5C9] bg-[#FAFBF9] px-3.5 py-2 text-xs font-medium text-[#2A312A] transition-colors hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#222722] dark:text-[#DCE1DC] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]"
                >
                  <span>לסוגיה המלאה</span>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 max-w-[74ch] space-y-4 text-[0.98rem] leading-[1.85] text-[#232923] dark:text-[#DCE1DC]">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
