import { describe, expect, it } from 'vitest';

import { PRACTICE_QUESTIONS } from '~/data/knm/practice';
import { parseKnmHash } from '~/lib/knm-route';

import { getNoteHref, getNoteLabel, getPracticeTopics } from './practice';

const hashOf = (href: string): string => href.slice(href.indexOf('#'));

describe('practice helpers', () => {
  it('links every question to its study note in the KNM app', () => {
    for (const question of PRACTICE_QUESTIONS) {
      const route = parseKnmHash(hashOf(getNoteHref(question, 'en')));
      expect(route?.tab, question.id).toBe('topics');
      expect(route?.selectedTopicId, question.id).toBe(question.topic);
      expect(route?.scrollToNoteHeading, question.id).toBe(question.sourceNote);
    }
  });

  it('keeps the note link in the reader language', () => {
    const question = PRACTICE_QUESTIONS.find((item) => item.sourceNote === 'Huurtoeslag');
    if (!question) throw new Error('expected a question about Huurtoeslag');
    expect(getNoteHref(question, 'en')).toBe('/knm#topics/wonen/Huurtoeslag');
    expect(getNoteHref(question, 'nl')).toBe('/nl/knm#topics/wonen/Huurtoeslag');
  });

  it('names the note in English or Dutch', () => {
    const question = PRACTICE_QUESTIONS.find((item) => item.sourceNote === 'Huurtoeslag');
    if (!question) throw new Error('expected a question about Huurtoeslag');
    expect(getNoteLabel(question, 'en')).toBe('Housing, Rent allowance');
    expect(getNoteLabel(question, 'nl')).toBe('Wonen, Huurtoeslag');
  });

  it('groups questions by topic in study order', () => {
    const topics = getPracticeTopics();
    expect(topics.map((topic) => topic.id)).toEqual([
      'gezondheid',
      'werk',
      'overheid',
      'wonen',
      'onderwijs',
      'politiek',
      'geschiedenis',
      'cultuur',
    ]);
    const total = topics.reduce((sum, topic) => sum + topic.questions.length, 0);
    expect(total).toBe(PRACTICE_QUESTIONS.length);
  });
});
