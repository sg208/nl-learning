import { cultuurPractice } from './cultuur';
import { geschiedenisPractice } from './geschiedenis';
import { gezondheidPractice } from './gezondheid';
import { onderwijsPractice } from './onderwijs';
import { overheidPractice } from './overheid';
import { politiekPractice } from './politiek';
import type { PracticeQuestion } from './types';
import { werkPractice } from './werk';
import { wonenPractice } from './wonen';

export type { LocalizedText, NoteHeading, PracticeQuestion } from './types';

/**
 * AI-drafted practice questions, built only from the KNM study notes in this repo.
 * Separate from the mock exam bank in `../questions/`. A person still checks them,
 * see `docs/question-review.md`.
 */
export const PRACTICE_QUESTIONS: readonly PracticeQuestion[] = [
  ...gezondheidPractice,
  ...werkPractice,
  ...overheidPractice,
  ...wonenPractice,
  ...onderwijsPractice,
  ...politiekPractice,
  ...geschiedenisPractice,
  ...cultuurPractice,
];
