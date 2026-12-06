import { PRACTICE_QUESTIONS } from '~/data/knm/practice';
import type { PracticeQuestion } from '~/data/knm/practice/types';
import { TOPICS } from '~/data/knm/topics';
import { STUDY_HEADING_EN } from '~/data/knm/translations';
import { localizedPath, type Locale } from '~/lib/i18n';

type Topic = (typeof TOPICS)[number];

export type PracticeTopic = Topic & { readonly questions: readonly PracticeQuestion[] };

/** Deep link into the KNM app that opens and scrolls to the cited study note. */
export const getNoteHref = (question: PracticeQuestion, locale: Locale): string => {
  const noteHash = `#topics/${question.topic}/${encodeURIComponent(question.sourceNote)}`;
  return localizedPath(`/knm${noteHash}`, locale);
};

const getTopicLabel = (topicId: PracticeQuestion['topic'], locale: Locale): string => {
  const topic = TOPICS.find((item) => item.id === topicId);
  if (!topic) return topicId;
  return locale === 'en' ? topic.labelEn : topic.label;
};

export const getNoteLabel = (question: PracticeQuestion, locale: Locale): string => {
  const heading =
    locale === 'en'
      ? (STUDY_HEADING_EN[question.sourceNote] ?? question.sourceNote)
      : question.sourceNote;
  return `${getTopicLabel(question.topic, locale)}, ${heading}`;
};

export const getPracticeTopics = (): PracticeTopic[] =>
  TOPICS.map((topic) => ({
    ...topic,
    questions: PRACTICE_QUESTIONS.filter((question) => question.topic === topic.id),
  }));
