/** Pure state for the one-question-at-a-time practice runner. No DOM here. */
export type PracticeSession = {
  readonly questionIds: readonly string[];
  readonly index: number;
  readonly correctCount: number;
  readonly isChecked: boolean;
};

export const createSession = (questionIds: readonly string[]): PracticeSession => ({
  questionIds,
  index: 0,
  correctCount: 0,
  isChecked: false,
});

export const isFinished = (session: PracticeSession): boolean =>
  session.index >= session.questionIds.length;

export const getCurrentId = (session: PracticeSession): string | null =>
  session.questionIds[session.index] ?? null;

export const isLastQuestion = (session: PracticeSession): boolean =>
  session.index === session.questionIds.length - 1;

export const checkAnswer = (session: PracticeSession, isCorrect: boolean): PracticeSession => {
  if (session.isChecked || isFinished(session)) return session;
  const correctCount = isCorrect ? session.correctCount + 1 : session.correctCount;
  return { ...session, correctCount, isChecked: true };
};

export const goToNext = (session: PracticeSession): PracticeSession => {
  if (!session.isChecked) return session;
  return { ...session, index: session.index + 1, isChecked: false };
};
