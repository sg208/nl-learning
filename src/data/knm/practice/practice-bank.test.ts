import { describe, expect, it } from 'vitest';

import { STUDY_NOTES } from '~/data/knm/study-notes';
import { TOPICS } from '~/data/knm/topics';

import { PRACTICE_QUESTIONS } from './index';
import type { LocalizedText } from './types';

const LANGUAGES = ['en', 'nl'] as const;
const MIN_PER_TOPIC = 8;
const MAX_PER_TOPIC = 10;

const textsOf = (texts: readonly LocalizedText[], language: 'en' | 'nl'): string[] =>
  texts.map((text) => text[language].trim().toLowerCase());

describe('practice question bank', () => {
  it('has no duplicate ids', () => {
    const ids = PRACTICE_QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('prefixes every id with its topic', () => {
    for (const question of PRACTICE_QUESTIONS) {
      expect(question.id, question.id).toMatch(new RegExp(`^${question.topic}-\\d{2}$`));
    }
  });

  it('cites a study note that exists in the same topic', () => {
    for (const question of PRACTICE_QUESTIONS) {
      const headings = STUDY_NOTES[question.topic].map((note) => note.h);
      expect(headings, `${question.id} cites "${question.sourceNote}"`).toContain(
        question.sourceNote,
      );
    }
  });

  it('has 3 or 4 options and exactly one correct answer', () => {
    for (const question of PRACTICE_QUESTIONS) {
      expect(question.options.length, question.id).toBeGreaterThanOrEqual(3);
      expect(question.options.length, question.id).toBeLessThanOrEqual(4);
      expect(Number.isInteger(question.answer), question.id).toBe(true);
      expect(question.answer, question.id).toBeGreaterThanOrEqual(0);
      expect(question.answer, question.id).toBeLessThan(question.options.length);
    }
  });

  it('has unique options in both languages', () => {
    for (const question of PRACTICE_QUESTIONS) {
      for (const language of LANGUAGES) {
        const options = textsOf(question.options, language);
        expect(new Set(options).size, `${question.id} ${language}`).toBe(options.length);
      }
    }
  });

  it('fills every question, option and explanation in English and Dutch', () => {
    for (const question of PRACTICE_QUESTIONS) {
      const texts = [question.question, question.explanation, ...question.options];
      for (const text of texts) {
        for (const language of LANGUAGES) {
          expect(text[language].trim().length, `${question.id} ${language}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('keeps prose free of semicolons, em dashes and colon breaks', () => {
    for (const question of PRACTICE_QUESTIONS) {
      const texts = [question.question, question.explanation, ...question.options];
      for (const text of texts) {
        for (const language of LANGUAGES) {
          expect(text[language], `${question.id} ${language}`).not.toMatch(/;|—|: /);
        }
      }
    }
  });

  it(`has ${MIN_PER_TOPIC} to ${MAX_PER_TOPIC} questions for every topic`, () => {
    for (const topic of TOPICS) {
      const count = PRACTICE_QUESTIONS.filter((question) => question.topic === topic.id).length;
      expect(count, topic.id).toBeGreaterThanOrEqual(MIN_PER_TOPIC);
      expect(count, topic.id).toBeLessThanOrEqual(MAX_PER_TOPIC);
    }
  });

  it('does not always put the correct answer in the same place', () => {
    const positions = new Set(PRACTICE_QUESTIONS.map((question) => question.answer));
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });
});
