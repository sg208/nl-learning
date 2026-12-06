import type { STUDY_NOTES } from '../study-notes';
import type { TopicId } from '../study-notes/types';

export type LocalizedText = { readonly en: string; readonly nl: string };

/** Headings of the study notes in one topic. A note heading is the note's id in `#topics/<topic>/<heading>`. */
export type NoteHeading<T extends TopicId> = (typeof STUDY_NOTES)[T][number]['h'];

/**
 * One AI-drafted practice question. `sourceNote` names the study note the question is built
 * from, so every question can only ask what that note says.
 */
export type PracticeQuestion<T extends TopicId = TopicId> = {
  readonly id: string;
  readonly topic: T;
  readonly sourceNote: NoteHeading<T>;
  readonly question: LocalizedText;
  readonly options: readonly LocalizedText[];
  /** Index into `options` of the one correct answer. */
  readonly answer: number;
  readonly explanation: LocalizedText;
};
