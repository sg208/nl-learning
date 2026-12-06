import { describe, expect, it } from 'vitest';

import {
  checkAnswer,
  createSession,
  getCurrentId,
  goToNext,
  isFinished,
  isLastQuestion,
} from './practice-session';

describe('practice session', () => {
  it('starts at the first question with no score', () => {
    const session = createSession(['a', 'b']);
    expect(getCurrentId(session)).toBe('a');
    expect(session.correctCount).toBe(0);
    expect(session.isChecked).toBe(false);
  });

  it('counts a correct answer once', () => {
    const checked = checkAnswer(createSession(['a', 'b']), true);
    expect(checked.correctCount).toBe(1);
    expect(checked.isChecked).toBe(true);
    expect(checkAnswer(checked, true).correctCount).toBe(1);
  });

  it('does not count a wrong answer', () => {
    expect(checkAnswer(createSession(['a']), false).correctCount).toBe(0);
  });

  it('only moves on after the answer is checked', () => {
    const session = createSession(['a', 'b']);
    expect(getCurrentId(goToNext(session))).toBe('a');
    const next = goToNext(checkAnswer(session, true));
    expect(getCurrentId(next)).toBe('b');
    expect(next.isChecked).toBe(false);
  });

  it('finishes after the last checked question', () => {
    const last = checkAnswer(createSession(['a']), false);
    expect(isLastQuestion(last)).toBe(true);
    const done = goToNext(last);
    expect(isFinished(done)).toBe(true);
    expect(getCurrentId(done)).toBeNull();
  });

  it('handles an empty deck', () => {
    const session = createSession([]);
    expect(isFinished(session)).toBe(true);
    expect(getCurrentId(session)).toBeNull();
  });
});
