export interface TextSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
}

export interface ParagraphBlock {
  type: 'paragraph' | 'quote' | 'list';
  segments?: TextSegment[];
  items?: TextSegment[][];
}

export interface SubQuestion {
  id: string;
  label: string;
  prompt: string;
  nested?: {
    id: string;
    label: string;
    prompt: string;
  }[];
}

export interface TableQuestionConfig {
  columns: string[];
  rows: {
    id: string;
    fixedCells: Record<number, string>;
    editableColIndices: number[];
    placeholders?: Record<number, string>;
  }[];
  followUp?: {
    id: string;
    label: string;
    prompt: string;
  };
}

export interface QuestionItem {
  number: number;
  id: string;
  prompt: string;
  quoteBox?: string;
  subQuestions?: SubQuestion[];
  table?: TableQuestionConfig;
}

export interface SourceItem {
  id: string;
  label: string;
  preText?: ParagraphBlock[];
  sourceTitle?: string;
  sourceParagraphs?: ParagraphBlock[];
  midText?: ParagraphBlock[];
  splitAfterQuestionNumber?: number;
  continuationTitle?: string;
  continuationParagraphs?: ParagraphBlock[];
  questions?: QuestionItem[];
}

export interface SugyaSection {
  id: string;
  title: string;
  introParagraphs?: ParagraphBlock[];
  sources: SourceItem[];
}

export interface SummaryBlock {
  heading?: string;
  subheading?: string;
  paragraphs: ParagraphBlock[];
}

export interface SugyaData {
  id: number;
  hebrewNumber: string;
  title: string;
  shortTitle: string;
  dafRef: string;
  introParagraphs: ParagraphBlock[];
  outlineItems?: {
    title: string;
    body?: string;
    bullets?: { label: string; text: string }[];
  }[];
  sections: SugyaSection[];
  summaryTitle?: string;
  summaryIntro?: ParagraphBlock[];
  summaryBlocks: SummaryBlock[];
  reflectionTitle?: string;
  reflectionBlocks: SummaryBlock[];
  extensions?: {
    title: string;
    items: string[];
  };
}
