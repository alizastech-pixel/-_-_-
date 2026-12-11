import React from 'react';
import { ArrowLeft, BookMarked, BookOpen, CheckCircle2, FileText, TrendingUp } from 'lucide-react';
import {
  ALL_SUGYOT,
  getSugyaProgress,
  getSugyaQuestionCount,
  getSugyaSourceCount,
} from '../data';
import { getSugyaIcon } from './sugyaIcons';

interface HomePageProps {
  answers: Record<string, string>;
  lastSugyaId: number | null;
  onNavigate: (route: 'home' | 'summaries' | number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  answers,
  lastSugyaId,
  onNavigate,
}) => {
  const sugyaStats = ALL_SUGYOT.map((s) => ({
    sugya: s,
    progress: getSugyaProgress(s, answers),
    questionsCount: getSugyaQuestionCount(s),
    sourcesCount: getSugyaSourceCount(s),
  }));

  const totalAnswered = sugyaStats.reduce((acc, item) => acc + item.progress.answered, 0);
  const totalAnswerFields = sugyaStats.reduce((acc, item) => acc + item.progress.total, 0);
  const completionPercent =
    totalAnswerFields > 0 ? Math.round((totalAnswered / totalAnswerFields) * 100) : 0;

  const continueSugya =
    (lastSugyaId ? ALL_SUGYOT.find((s) => s.id === lastSugyaId) : undefined) ||
    ALL_SUGYOT[0];

  const getIntroPreview = (sugyaIndex: number): string => {
    const s = ALL_SUGYOT[sugyaIndex];
    const firstBlock = s.introParagraphs[0];
    if (!firstBlock || !firstBlock.segments) return '';
    return firstBlock.segments.map((seg) => seg.text).join('');
  };

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="border-b border-[#DCE1D9] pb-10 dark:border-[#2B312A]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#556055] dark:text-[#9AA59A]">
          <span>בגרות בתלמוד</span>
          <span aria-hidden="true">·</span>
          <span>מסכת סוכה</span>
          <span aria-hidden="true">·</span>
          <span>שאלון 6281</span>
        </div>

        <h1 className="mt-3 max-w-3xl font-torah text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.2] text-[#171D17] dark:text-[#EDF1EC]">
          סוגיות בעיון – מסכת סוכה
        </h1>

        <p className="mt-4 max-w-[66ch] text-[1.05rem] leading-[1.75] text-[#3A423A] dark:text-[#C5CDC4]">
          מרחב לימוד מסודר הכולל את ששת הסוגיות לבגרות במלואן: המקורות הראשוניים בגופן תורני
          בהיר, סיכומי מהלך הלימוד, מדורי "על הסוגיה" ושאלות חזרה אינטראקטיביות עם שמירה
          אוטומטית בדפדפן.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate(continueSugya.id)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#4B6435] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B5029] dark:bg-[#6E8E50] dark:hover:bg-[#5E7B43]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>
              {lastSugyaId
                ? `המשך לימוד: סוגיה ${continueSugya.hebrewNumber}`
                : 'התחל לימוד: סוגיה א׳'}
            </span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('summaries')}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CED5C9] bg-white px-5 py-2.5 text-sm font-medium text-[#252B25] transition-colors hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#1C201C] dark:text-[#DCE1DC] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]"
          >
            <BookMarked className="h-4 w-4" aria-hidden="true" />
            <span>דף 6 הסיכומים</span>
          </button>
        </div>

        {/* Full-Width 3-Column Progress Strip */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#DCE1D9] bg-white px-5 py-4 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
            <div className="flex items-center justify-between text-xs text-[#5A635A] dark:text-[#9AA59A]">
              <span>היקף התוכנית</span>
              <FileText className="h-4 w-4 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            </div>
            <div className="tabular-nums mt-1 text-2xl font-semibold text-[#1C211C] dark:text-[#EDF1EC]">
              6 סוגיות בעיון
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE1D9] bg-white px-5 py-4 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
            <div className="flex items-center justify-between text-xs text-[#5A635A] dark:text-[#9AA59A]">
              <span>סעיפי שאלות שנענו</span>
              <CheckCircle2 className="h-4 w-4 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            </div>
            <div className="tabular-nums mt-1 text-2xl font-semibold text-[#1C211C] dark:text-[#EDF1EC]">
              {totalAnswered} / {totalAnswerFields}
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE1D9] bg-white px-5 py-4 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
            <div className="flex items-center justify-between text-xs text-[#5A635A] dark:text-[#9AA59A]">
              <span>התקדמות שמורה בדפדפן</span>
              <TrendingUp className="h-4 w-4 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            </div>
            <div className="tabular-nums mt-1 text-2xl font-semibold text-[#4B6435] dark:text-[#98BA76]">
              {completionPercent}%
            </div>
          </div>
        </div>
      </section>

      {/* 6 Sugyot Directory Grid */}
      <section className="mt-10" aria-labelledby="sugyot-directory-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="sugyot-directory-heading"
            className="font-torah text-[1.75rem] font-bold text-[#1C211C] dark:text-[#EDF1EC]"
          >
            ששת הסוגיות לבגרות
          </h2>
          <span className="text-xs text-[#5A635A] dark:text-[#9AA59A]">
            בחר סוגיה לפתיחת דף הלימוד המלא
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sugyaStats.map(({ sugya, progress, questionsCount, sourcesCount }, index) => {
            const pct =
              progress.total > 0
                ? Math.round((progress.answered / progress.total) * 100)
                : 0;
            const numPrefix = String(sugya.id).padStart(2, '0');
            const Icon = getSugyaIcon(sugya.id);

            return (
              <button
                key={sugya.id}
                type="button"
                onClick={() => onNavigate(sugya.id)}
                className="group flex flex-col justify-between rounded-xl border border-[#DCE1D9] bg-white p-6 text-right transition-colors hover:border-[#4B6435] dark:border-[#2C322B] dark:bg-[#1A1E1A] dark:hover:border-[#8FB36C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5A635A] dark:text-[#9AA59A]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-[#4B6435] dark:text-[#8FB36C]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{numPrefix}. סוגיה {sugya.hebrewNumber}</span>
                    </span>
                    <span>{sugya.dafRef}</span>
                  </div>

                  <h3 className="mt-2.5 font-torah text-[1.35rem] font-bold leading-snug text-[#171D17] transition-colors group-hover:text-[#3B5029] dark:text-[#EDF1EC] dark:group-hover:text-[#A3C482]">
                    {sugya.shortTitle}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#464F46] dark:text-[#B4BEB4]">
                    {getIntroPreview(index)}
                  </p>
                </div>

                <div className="mt-6 w-full pt-4 border-t border-[#ECEFE9] dark:border-[#262C25]">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#556055] dark:text-[#9AA59A]">
                    <span className="tabular-nums">
                      {sourcesCount} מקורות · {questionsCount} שאלות
                    </span>
                    <span className="tabular-nums font-medium text-[#4B6435] dark:text-[#8FB36C]">
                      {progress.answered}/{progress.total} נענו
                    </span>
                  </div>

                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E8ECE5] dark:bg-[#262C25]">
                    <div
                      className="h-full rounded-full bg-[#4B6435] transition-[width] duration-200 dark:bg-[#8FB36C]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
