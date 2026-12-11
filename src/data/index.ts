import { QuestionItem, SugyaData } from '../types/sugya';
import { CUSTOM_SUMMARIES } from './customSummaries';
import { sugya1 } from './sugya1';
import { sugya2 } from './sugya2';
import { sugya3 } from './sugya3';
import { sugya4 } from './sugya4';
import { sugya5 } from './sugya5';
import { sugya6 } from './sugya6';

export const ALL_SUGYOT: SugyaData[] = [sugya1, sugya2, sugya3, sugya4, sugya5, sugya6];
export { CUSTOM_SUMMARIES };

export function getCustomSummary(sugyaId: number): string[] {
  return CUSTOM_SUMMARIES[sugyaId] || [];
}

export function getSugyaById(id: number): SugyaData | undefined {
  return ALL_SUGYOT.find((s) => s.id === id);
}

export function getAnswerKeysForQuestion(q: QuestionItem): string[] {
  const keys: string[] = [];

  if (q.subQuestions && q.subQuestions.length > 0) {
    for (const sub of q.subQuestions) {
      if (sub.nested && sub.nested.length > 0) {
        for (const n of sub.nested) {
          keys.push(n.id);
        }
      } else {
        keys.push(sub.id);
      }
    }
  } else if (q.table) {
    for (const row of q.table.rows) {
      for (const colIdx of row.editableColIndices) {
        keys.push(`${row.id}-c${colIdx}`);
      }
    }
    if (q.table.followUp) {
      keys.push(q.table.followUp.id);
    }
  } else {
    keys.push(q.id);
  }

  return keys;
}

export function getSugyaAnswerKeys(sugya: SugyaData): string[] {
  const keys: string[] = [];
  for (const sec of sugya.sections) {
    for (const src of sec.sources) {
      if (src.questions) {
        for (const q of src.questions) {
          keys.push(...getAnswerKeysForQuestion(q));
        }
      }
    }
  }
  return keys;
}

export function getSugyaProgress(
  sugya: SugyaData,
  answers: Record<string, string>,
): { answered: number; total: number } {
  const keys = getSugyaAnswerKeys(sugya);
  let answered = 0;
  for (const k of keys) {
    if (answers[k] && answers[k].trim().length > 0) {
      answered++;
    }
  }
  return { answered, total: keys.length };
}

export function getSugyaQuestionCount(sugya: SugyaData): number {
  let count = 0;
  for (const sec of sugya.sections) {
    for (const src of sec.sources) {
      if (src.questions) {
        count += src.questions.length;
      }
    }
  }
  return count;
}

export function getSugyaSourceCount(sugya: SugyaData): number {
  let count = 0;
  for (const sec of sugya.sections) {
    count += sec.sources.length;
  }
  return count;
}
