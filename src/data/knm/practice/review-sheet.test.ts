import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { PRACTICE_QUESTIONS } from './index';

const REVIEW_SHEET = path.resolve(import.meta.dirname, '../../../../docs/question-review.md');
const SAMPLE_SIZE = 50;

const readSampledIds = (): string[] => {
  const markdown = readFileSync(REVIEW_SHEET, 'utf8');
  const rows = markdown.split('\n').filter((line) => line.startsWith('| `'));
  return rows.map((row) => row.split('`')[1] ?? '');
};

describe('human review sheet', () => {
  it(`samples ${SAMPLE_SIZE} unique question ids`, () => {
    const ids = readSampledIds();
    expect(ids).toHaveLength(SAMPLE_SIZE);
    expect(new Set(ids).size).toBe(SAMPLE_SIZE);
  });

  it('only lists ids that exist in the practice bank', () => {
    const knownIds = new Set(PRACTICE_QUESTIONS.map((question) => question.id));
    for (const id of readSampledIds()) {
      expect(knownIds.has(id), id).toBe(true);
    }
  });
});
