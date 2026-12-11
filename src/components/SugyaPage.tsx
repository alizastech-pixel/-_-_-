import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Home,
  ListChecks,
  MessageSquareQuote,
  RotateCcw,
  ScrollText,
} from 'lucide-react';
import {
  ALL_SUGYOT,
  getCustomSummary,
  getSugyaProgress,
  getSugyaQuestionCount,
  getSugyaSourceCount,
} from '../data';
import { SugyaData } from '../types/sugya';
import { QuestionCard } from './QuestionCard';
import { RichText } from './RichText';
import { getSugyaIcon } from './sugyaIcons';

interface SugyaPageProps {
  sugya: SugyaData;
  answers: Record<string, string>;
  hideQuestions: boolean;
  onToggleHideQuestions: () => void;
  onAnswerChange: (key: string, value: string) => void;
  onResetSugyaAnswers: (sugya: SugyaData) => void;
  onNavigate: (route: 'home' | 'summaries' | number) => void;
}

export const SugyaPage: React.FC<SugyaPageProps> = ({
  sugya,
  answers,
  hideQuestions,
  onToggleHideQuestions,
  onAnswerChange,
  onResetSugyaAnswers,
  onNavigate,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showCustomSummary, setShowCustomSummary] = useState(false);

  const progress = getSugyaProgress(sugya, answers);
  const questionCount = getSugyaQuestionCount(sugya);
  const sourceCount = getSugyaSourceCount(sugya);
  const customSummaryParagraphs = getCustomSummary(sugya.id);
  const SugyaIcon = getSugyaIcon(sugya.id);

  const prevSugya = ALL_SUGYOT.find((s) => s.id === sugya.id - 1);
  const nextSugya = ALL_SUGYOT.find((s) => s.id === sugya.id + 1);

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Sugya Header */}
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
            <SugyaIcon className="h-3.5 w-3.5 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            <span>סוגיה {sugya.hebrewNumber}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{sugya.dafRef}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{sourceCount} מקורות</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{questionCount} שאלות חזרה</span>
        </div>

        <h1 className="font-torah text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.25] text-[#171D17] dark:text-[#EDF1EC]">
          {sugya.title}
        </h1>

        {/* Secondary Toolbar: Section Jump Links + Hide/Show Questions */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="ניווט פנימי בסוגיה"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAECE8] p-1 dark:bg-[#1E231E]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('sugya-intro')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-[#374037] transition-colors hover:bg-white hover:text-[#171D17] dark:text-[#C5CDC4] dark:hover:bg-[#293029] dark:hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>מבוא</span>
            </button>
            {sugya.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="inline-flex items-center gap-1.5 max-w-[210px] truncate whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-[#374037] transition-colors hover:bg-white hover:text-[#171D17] dark:text-[#C5CDC4] dark:hover:bg-[#293029] dark:hover:text-white"
              >
                <ScrollText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{sec.title}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('sugya-summary')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-[#374037] transition-colors hover:bg-white hover:text-[#171D17] dark:text-[#C5CDC4] dark:hover:bg-[#293029] dark:hover:text-white"
            >
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              <span>סיכום מהלך הלימוד</span>
            </button>
            {sugya.reflectionBlocks.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToSection('sugya-reflection')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-[#374037] transition-colors hover:bg-white hover:text-[#171D17] dark:text-[#C5CDC4] dark:hover:bg-[#293029] dark:hover:text-white"
              >
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sugya.reflectionTitle || 'על הסוגיה'}</span>
              </button>
            )}
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="tabular-nums text-xs font-medium text-[#4B6435] dark:text-[#8FB36C]">
              הושלמו {progress.answered} מתוך {progress.total} סעיפים
            </span>

            <button
              type="button"
              onClick={onToggleHideQuestions}
              aria-pressed={hideQuestions}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                hideQuestions
                  ? 'border-[#4B6435] bg-[#4B6435] text-white hover:bg-[#3B5029] dark:border-[#6E8E50] dark:bg-[#6E8E50] dark:hover:bg-[#5E7B43]'
                  : 'border-[#CED5C9] bg-white text-[#2A312A] hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#1C201C] dark:text-[#DCE1DC] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]'
              }`}
            >
              {hideQuestions ? (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>הצג שאלות</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>הסתר שאלות</span>
                </>
              )}
            </button>

            {!hideQuestions && progress.answered > 0 && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#CED5C9] bg-white px-3 py-2 text-xs font-medium text-[#5A635A] transition-colors hover:text-[#9A3412] dark:border-[#30372F] dark:bg-[#1C201C] dark:text-[#9AA59A] dark:hover:text-[#F87171]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>איפוס</span>
              </button>
            )}

            {!hideQuestions && confirmReset && (
              <div className="flex items-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-white px-2.5 py-1 text-xs dark:border-[#353C34] dark:bg-[#1E231E]">
                <span className="text-[#525B54] dark:text-[#B4BEB4]">לאפס תשובות?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetSugyaAnswers(sugya);
                    setConfirmReset(false);
                  }}
                  className="font-semibold text-[#B91C1C] hover:underline dark:text-[#F87171]"
                >
                  אשר
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[#525B54] hover:underline dark:text-[#9AA59A]"
                >
                  ביטול
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section id="sugya-intro" className="mb-10 scroll-mt-24">
        <div className="max-w-[72ch] text-[#222822] dark:text-[#DCE1DC]">
          <RichText blocks={sugya.introParagraphs} />
        </div>

        {sugya.outlineItems && sugya.outlineItems.length > 0 && (
          <div className="mt-6 rounded-xl border border-[#DCE1D9] bg-white p-6 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
            <div className="space-y-5 max-w-[72ch]">
              {sugya.outlineItems.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <h2 className="text-[1.03rem] font-semibold text-[#3C5229] dark:text-[#98BA76]">
                    {item.title}
                  </h2>
                  {item.body && (
                    <p className="whitespace-pre-line text-[0.95rem] leading-[1.75] text-[#2C342C] dark:text-[#D5DCD5]">
                      {item.body}
                    </p>
                  )}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="space-y-2 pr-5 list-disc marker:text-[#4B6435] dark:marker:text-[#8FB36C] text-[0.95rem] leading-[1.7] text-[#2C342C] dark:text-[#D5DCD5]">
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx}>
                          <strong className="font-semibold text-[#171D17] dark:text-[#EEF2EE]">
                            {b.label}{' '}
                          </strong>
                          {b.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Main Study Sections */}
      <div className="space-y-12">
        {sugya.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="mb-6 flex items-center gap-2.5 border-b border-[#DCE1D9] pb-3 font-torah text-[1.65rem] font-bold text-[#354925] dark:border-[#2B312A] dark:text-[#A3C482]">
              <ScrollText className="h-5 w-5 shrink-0 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
              <span>{section.title}</span>
            </h2>

            {section.introParagraphs && section.introParagraphs.length > 0 && (
              <div className="mb-7 max-w-[72ch] rounded-xl border border-[#DCE1D9] bg-white p-6 text-[#232923] dark:border-[#2C322B] dark:bg-[#1A1E1A] dark:text-[#DCE1DC]">
                <RichText blocks={section.introParagraphs} />
              </div>
            )}

            <div className="space-y-10">
              {section.sources.map((src) => {
                const allQs = src.questions || [];
                const splitNum = src.splitAfterQuestionNumber;
                const preQuestions = splitNum
                  ? allQs.filter((q) => q.number <= splitNum)
                  : [];
                const postQuestions = splitNum
                  ? allQs.filter((q) => q.number > splitNum)
                  : allQs;

                return (
                  <article key={src.id} className="space-y-4">
                    <h3 className="text-[1.08rem] font-semibold text-[#4B6435] dark:text-[#98BA76]">
                      {src.label}
                    </h3>

                    {src.preText && src.preText.length > 0 && (
                      <div className="max-w-[72ch] text-[#283028] dark:text-[#D8DFD7]">
                        <RichText blocks={src.preText} />
                      </div>
                    )}

                    {src.sourceParagraphs && src.sourceParagraphs.length > 0 && (
                      <div className="rounded-xl border border-[#D4DAD0] bg-[#EEF1EC] px-6 py-5 text-[#1B211B] dark:border-[#2F362E] dark:bg-[#1F251F] dark:text-[#E8ECE7]">
                        <div className="max-w-[70ch]">
                          <RichText blocks={src.sourceParagraphs} torahFont />
                        </div>
                      </div>
                    )}

                    {!hideQuestions && preQuestions.length > 0 && (
                      <div className="space-y-4 pt-1">
                        {preQuestions.map((q) => (
                          <QuestionCard
                            key={q.id}
                            question={q}
                            answers={answers}
                            onAnswerChange={onAnswerChange}
                          />
                        ))}
                      </div>
                    )}

                    {src.continuationParagraphs && src.continuationParagraphs.length > 0 && (
                      <div className="space-y-2.5 pt-2">
                        {src.continuationTitle && (
                          <h4 className="text-[0.98rem] font-semibold text-[#3C463C] dark:text-[#C8D1C7]">
                            {src.continuationTitle}
                          </h4>
                        )}
                        <div className="rounded-xl border border-[#D4DAD0] bg-[#EEF1EC] px-6 py-5 text-[#1B211B] dark:border-[#2F362E] dark:bg-[#1F251F] dark:text-[#E8ECE7]">
                          <div className="max-w-[70ch]">
                            <RichText blocks={src.continuationParagraphs} torahFont />
                          </div>
                        </div>
                      </div>
                    )}

                    {!hideQuestions && postQuestions.length > 0 && (
                      <div className="space-y-4 pt-1">
                        {postQuestions.map((q) => (
                          <QuestionCard
                            key={q.id}
                            question={q}
                            answers={answers}
                            onAnswerChange={onAnswerChange}
                          />
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Summary Section */}
      <section
        id="sugya-summary"
        className="mt-14 scroll-mt-24 border-t border-[#DCE1D9] pt-10 dark:border-[#2B312A]"
      >
        <h2 className="mb-5 flex items-center gap-2.5 font-torah text-[1.75rem] font-bold text-[#354925] dark:text-[#A3C482]">
          <ListChecks className="h-5 w-5 shrink-0 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
          <span>{sugya.summaryTitle || 'סיכום מהלך הלימוד'}</span>
        </h2>

        <div className="rounded-xl border border-[#DCE1D9] bg-white p-6 sm:p-8 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
          <div className="max-w-[72ch] space-y-7 text-[#222822] dark:text-[#DDE2DC]">
            {sugya.summaryIntro && <RichText blocks={sugya.summaryIntro} />}

            {sugya.summaryBlocks.map((block, idx) => (
              <div
                key={idx}
                className={
                  idx > 0
                    ? 'border-t border-[#ECEFE9] pt-6 dark:border-[#272D26]'
                    : ''
                }
              >
                {block.heading && (
                  <h3 className="mb-3 text-[1.15rem] font-bold text-[#2D3D20] dark:text-[#A3C482]">
                    {block.heading}
                  </h3>
                )}
                {block.subheading && (
                  <h4 className="mb-2.5 text-[1.03rem] font-semibold text-[#4B6435] dark:text-[#8FB36C]">
                    {block.subheading}
                  </h4>
                )}
                <RichText blocks={block.paragraphs} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection ("על הסוגיה" / "התבוננות") */}
      {sugya.reflectionBlocks.length > 0 && (
        <section
          id="sugya-reflection"
          className="mt-12 scroll-mt-24 border-t border-[#DCE1D9] pt-10 dark:border-[#2B312A]"
        >
          <h2 className="mb-5 flex items-center gap-2.5 font-torah text-[1.75rem] font-bold text-[#354925] dark:text-[#A3C482]">
            <MessageSquareQuote className="h-5 w-5 shrink-0 text-[#4B6435] dark:text-[#8FB36C]" aria-hidden="true" />
            <span>{sugya.reflectionTitle || 'על הסוגיה'}</span>
          </h2>
          <div className="rounded-xl border border-[#DCE1D9] bg-[#FAFBF9] p-6 sm:p-8 dark:border-[#2C322B] dark:bg-[#181C18]">
            <div className="max-w-[72ch] space-y-5 text-[#242B24] dark:text-[#DCE1DC]">
              {sugya.reflectionBlocks.map((block, idx) => (
                <RichText key={idx} blocks={block.paragraphs} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Extensions ("הרחבות") */}
      {sugya.extensions && (
        <section className="mt-10 rounded-xl border border-[#DCE1D9] bg-white p-6 dark:border-[#2C322B] dark:bg-[#1A1E1A]">
          <h3 className="mb-3 text-[1.08rem] font-bold text-[#354925] dark:text-[#A3C482]">
            {sugya.extensions.title}
          </h3>
          <ul className="space-y-1.5 pr-5 list-disc marker:text-[#4B6435] dark:marker:text-[#8FB36C] text-sm leading-relaxed text-[#384138] dark:text-[#C8D1C7]">
            {sugya.extensions.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Custom Concise Summary Toggle at the End of Each Sugya */}
      {customSummaryParagraphs.length > 0 && (
        <section className="no-print mt-12 border-t border-[#DCE1D9] pt-8 dark:border-[#2B312A]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowCustomSummary((prev) => !prev)}
              aria-expanded={showCustomSummary}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
                showCustomSummary
                  ? 'bg-[#4B6435] text-white hover:bg-[#3B5029] dark:bg-[#6E8E50] dark:hover:bg-[#5E7B43]'
                  : 'border border-[#4B6435] bg-white text-[#3C5229] hover:bg-[#F1F4EE] dark:border-[#8FB36C] dark:bg-[#1C201C] dark:text-[#A3C482] dark:hover:bg-[#242B24]'
              }`}
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>
                {showCustomSummary ? 'הסתר סיכום תמציתי' : 'הצג סיכום תמציתי של הסוגיה'}
              </span>
              {showCustomSummary ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('summaries')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-[#4B6435] hover:underline dark:text-[#8FB36C]"
            >
              <span>לדף כל 6 הסיכומים</span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {showCustomSummary && (
            <div className="mt-5 rounded-xl border border-[#CED5C9] bg-white p-6 sm:p-8 dark:border-[#2E362D] dark:bg-[#1A1E1A]">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4B6435] dark:text-[#8FB36C]">
                <BookMarked className="h-4 w-4" aria-hidden="true" />
                <span>
                  סיכום תמציתי · סוגיה {sugya.hebrewNumber}: {sugya.shortTitle}
                </span>
              </div>
              <div className="max-w-[74ch] space-y-4 text-[0.98rem] leading-[1.85] text-[#222822] dark:text-[#DDE2DC]">
                {customSummaryParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Prev / Next Sugya Footer Navigation */}
      <footer className="no-print mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE1D9] pt-7 dark:border-[#2B312A]">
        <div>
          {prevSugya ? (
            <button
              type="button"
              onClick={() => onNavigate(prevSugya.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#CED5C9] bg-white px-4 py-2.5 text-sm font-medium text-[#222822] transition-colors hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#1C201C] dark:text-[#E2E7E1] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>
                סוגיה {prevSugya.hebrewNumber}: {prevSugya.shortTitle}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#CED5C9] bg-white px-4 py-2.5 text-sm font-medium text-[#222822] transition-colors hover:border-[#4B6435] hover:text-[#4B6435] dark:border-[#30372F] dark:bg-[#1C201C] dark:text-[#E2E7E1] dark:hover:border-[#8FB36C] dark:hover:text-[#8FB36C]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>חזרה לדף הבית</span>
            </button>
          )}
        </div>

        <div>
          {nextSugya && (
            <button
              type="button"
              onClick={() => onNavigate(nextSugya.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4B6435] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B5029] dark:bg-[#6E8E50] dark:hover:bg-[#5E7B43]"
            >
              <span>
                סוגיה {nextSugya.hebrewNumber}: {nextSugya.shortTitle}
              </span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
