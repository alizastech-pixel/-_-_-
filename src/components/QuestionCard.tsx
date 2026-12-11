import React from 'react';
import { Check } from 'lucide-react';
import { QuestionItem } from '../types/sugya';

interface QuestionCardProps {
  question: QuestionItem;
  answers: Record<string, string>;
  onAnswerChange: (key: string, value: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  answers,
  onAnswerChange,
}) => {
  const renderAnswerInput = (answerKey: string, labelForAria: string, rows = 3) => {
    const val = answers[answerKey] || '';
    const isSaved = val.trim().length > 0;

    return (
      <div className="mt-2.5">
        <div className="mb-1.5 flex items-center justify-between text-xs text-[#5A635A] dark:text-[#9AA59A]">
          <label htmlFor={`input-${answerKey}`} className="font-medium">
            תשובה:
          </label>
          {isSaved && (
            <span className="inline-flex items-center gap-1 text-[#4B6435] dark:text-[#8FB36C]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>נשמר בדפדפן</span>
            </span>
          )}
        </div>
        <textarea
          id={`input-${answerKey}`}
          aria-label={labelForAria}
          rows={rows}
          value={val}
          onChange={(e) => onAnswerChange(answerKey, e.target.value)}
          placeholder="כתוב כאן את תשובתך..."
          className="w-full resize-y rounded-lg border border-[#D4DAD0] bg-[#FAFBF9] px-3.5 py-2.5 text-[0.95rem] leading-relaxed text-[#1C211C] placeholder:text-[#8A948A] transition-colors focus:border-[#4B6435] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B6435]/30 dark:border-[#323931] dark:bg-[#171B17] dark:text-[#E6EAE5] dark:placeholder:text-[#6C776C] dark:focus:border-[#8FB36C] dark:focus:bg-[#1C211C] dark:focus-visible:ring-[#8FB36C]/30"
        />
      </div>
    );
  };

  return (
    <div className="print-break-avoid rounded-xl border border-[#DCE1D9] bg-white p-5 dark:border-[#2C322B] dark:bg-[#1B1F1B]">
      <div className="flex items-start gap-3">
        <span className="tabular-nums mt-0.5 inline-flex min-w-[1.75rem] shrink-0 items-center justify-center rounded-md bg-[#EBF0E5] px-1.5 py-0.5 text-sm font-semibold text-[#3C5229] dark:bg-[#242E1E] dark:text-[#9EC07C]">
          {question.number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="whitespace-pre-line text-[0.98rem] font-medium leading-[1.7] text-[#1C211C] dark:text-[#E8ECE7]">
            {question.prompt}
          </div>

          {question.quoteBox && (
            <div className="my-3.5 whitespace-pre-line rounded-lg border border-[#D7DDD3] bg-[#F1F3EE] px-4 py-3 font-torah text-[1.06rem] leading-[1.85] text-[#1F261F] dark:border-[#2E352D] dark:bg-[#222722] dark:text-[#E2E7E1]">
              {question.quoteBox}
            </div>
          )}

          {/* Direct question without sub-questions or table */}
          {!question.subQuestions && !question.table && (
            <div className="mt-2">
              {renderAnswerInput(question.id, `תשובה לשאלה ${question.number}`)}
            </div>
          )}

          {/* Sub-questions */}
          {question.subQuestions && question.subQuestions.length > 0 && (
            <div className="mt-4 space-y-4 border-t border-[#ECEFE9] pt-4 dark:border-[#262C25]">
              {question.subQuestions.map((sub) => (
                <div key={sub.id} className="space-y-2">
                  <div className="flex items-start gap-2 text-[0.96rem] leading-[1.7] text-[#262C26] dark:text-[#DCE1DC]">
                    <span className="font-semibold text-[#4B6435] dark:text-[#8FB36C] shrink-0">
                      {sub.label}
                    </span>
                    <span className="whitespace-pre-line">{sub.prompt}</span>
                  </div>

                  {sub.nested && sub.nested.length > 0 ? (
                    <div className="mr-5 space-y-3.5 pt-1">
                      {sub.nested.map((nest) => (
                        <div key={nest.id}>
                          <div className="flex items-start gap-2 text-[0.94rem] leading-[1.65] text-[#2F372F] dark:text-[#D0D7D0]">
                            <span className="tabular-nums font-semibold text-[#4B6435] dark:text-[#8FB36C] shrink-0">
                              {nest.label}
                            </span>
                            <span>{nest.prompt}</span>
                          </div>
                          {renderAnswerInput(
                            nest.id,
                            `תשובה לשאלה ${question.number} ${nest.label}`,
                            2,
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    renderAnswerInput(
                      sub.id,
                      `תשובה לשאלה ${question.number} סעיף ${sub.label}`,
                      2,
                    )
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Interactive Table Question */}
          {question.table && (
            <div className="mt-4 space-y-4">
              <div className="overflow-x-auto rounded-lg border border-[#D4DAD0] dark:border-[#30362F]">
                <table className="w-full border-collapse text-right text-[0.92rem]">
                  <thead>
                    <tr className="bg-[#EEF1EB] text-[#1F261F] dark:bg-[#232823] dark:text-[#E5EAE4]">
                      {question.table.columns.map((col, idx) => (
                        <th
                          key={idx}
                          className="border-b border-l last:border-l-0 border-[#D4DAD0] px-3.5 py-2.5 font-semibold dark:border-[#30362F]"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {question.table.rows.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b last:border-b-0 border-[#E4E8E1] dark:border-[#2A3029]"
                      >
                        {question.table!.columns.map((_, colIdx) => {
                          const isEditable = row.editableColIndices.includes(colIdx);
                          const cellKey = `${row.id}-c${colIdx}`;
                          if (isEditable) {
                            return (
                              <td
                                key={colIdx}
                                className="border-l last:border-l-0 border-[#E4E8E1] p-2 align-top dark:border-[#2A3029]"
                              >
                                <textarea
                                  rows={2}
                                  aria-label={`שאלה ${question.number} שורה ${row.id} עמודה ${colIdx + 1}`}
                                  value={answers[cellKey] || ''}
                                  onChange={(e) => onAnswerChange(cellKey, e.target.value)}
                                  placeholder={row.placeholders?.[colIdx] || 'השלם...'}
                                  className="w-full min-w-[140px] resize-y rounded-md border border-[#D4DAD0] bg-[#FAFBF9] px-2.5 py-1.5 text-[0.9rem] text-[#1C211C] placeholder:text-[#8A948A] focus:border-[#4B6435] focus:bg-white focus:outline-none dark:border-[#353C34] dark:bg-[#161A16] dark:text-[#E6EAE5] dark:focus:border-[#8FB36C]"
                                />
                              </td>
                            );
                          }
                          return (
                            <td
                              key={colIdx}
                              className="border-l last:border-l-0 border-[#E4E8E1] px-3.5 py-2.5 align-top leading-relaxed text-[#252B25] dark:border-[#2A3029] dark:text-[#D9DFD8]"
                            >
                              {row.fixedCells[colIdx] || ''}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {question.table.followUp && (
                <div className="border-t border-[#ECEFE9] pt-3.5 dark:border-[#262C25]">
                  <div className="flex items-start gap-2 text-[0.95rem] leading-[1.7]">
                    <span className="font-semibold text-[#4B6435] dark:text-[#8FB36C] shrink-0">
                      {question.table.followUp.label}
                    </span>
                    <span className="whitespace-pre-line">
                      {question.table.followUp.prompt}
                    </span>
                  </div>
                  {renderAnswerInput(
                    question.table.followUp.id,
                    `תשובה לשאלה ${question.number} ${question.table.followUp.label}`,
                    2,
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
