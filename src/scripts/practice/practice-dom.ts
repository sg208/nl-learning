export type PracticeScriptCopy = {
  readonly check: string;
  readonly next: string;
  readonly seeScore: string;
  readonly pickFirst: string;
  readonly correct: string;
  readonly notQuite: string;
  readonly rightAnswerIs: string;
  readonly rightAnswerMark: string;
  readonly yourAnswerMark: string;
  readonly progress: string;
  readonly deckAnnouncement: string;
  readonly scoreText: string;
  readonly allTopics: string;
};

export type PracticeDom = {
  readonly root: HTMLElement;
  readonly copy: PracticeScriptCopy;
  readonly articles: readonly HTMLElement[];
  readonly sections: readonly HTMLElement[];
  readonly topicSelect: HTMLSelectElement;
  readonly progress: HTMLElement;
  readonly controls: HTMLElement;
  readonly feedback: HTMLElement;
  readonly action: HTMLButtonElement;
  readonly score: HTMLElement;
  readonly scoreHeading: HTMLElement;
  readonly scoreText: HTMLElement;
  readonly again: HTMLButtonElement;
};

export const fillTemplate = (template: string, values: Record<string, string | number>): string =>
  Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );

/**
 * Turns the no-JS page (every question, each with a "show the answer" disclosure) into the
 * one-at-a-time runner. The answer panel leaves its `<details>` so it can be shown after Check.
 */
const enhanceMarkup = (root: HTMLElement, articles: readonly HTMLElement[]): void => {
  for (const article of articles) {
    const details = article.querySelector<HTMLDetailsElement>('[data-answer-details]');
    const reveal = details?.querySelector<HTMLElement>('[data-reveal]');
    if (!details || !reveal) continue;
    reveal.hidden = true;
    // The verdict line names the right answer after Check, so the plain answer line is no-JS only.
    reveal.querySelector<HTMLElement>('.pq__answer')?.setAttribute('hidden', '');
    details.replaceWith(reveal);
  }
  const noJsOnly = root.querySelectorAll<HTMLElement>(
    '[data-practice-toc], [data-topic-heading], [data-question-number]',
  );
  for (const element of noJsOnly) element.hidden = true;
  root.querySelector<HTMLElement>('[data-practice-runner]')?.removeAttribute('hidden');
};

export const getPracticeDom = (): PracticeDom | null => {
  const root = document.querySelector<HTMLElement>('[data-practice]');
  if (!root?.dataset.copy) return null;

  const find = <T extends HTMLElement>(selector: string): T | null =>
    root.querySelector<T>(selector);
  const topicSelect = find<HTMLSelectElement>('[data-practice-topic]');
  const progress = find('[data-practice-progress]');
  const controls = find('[data-practice-controls]');
  const feedback = find('[data-practice-feedback]');
  const action = find<HTMLButtonElement>('[data-practice-action]');
  const score = find('[data-practice-score]');
  const scoreHeading = score?.querySelector<HTMLElement>('h2') ?? null;
  const scoreText = find('[data-practice-score-text]');
  const again = find<HTMLButtonElement>('[data-practice-again]');
  const parts = [topicSelect, progress, controls, feedback, action, score, scoreHeading];
  if (parts.includes(null) || !scoreText || !again) return null;

  const articles = [...root.querySelectorAll<HTMLElement>('[data-question-id]')];
  const sections = [...root.querySelectorAll<HTMLElement>('[data-topic-section]')];
  enhanceMarkup(root, articles);

  return {
    root,
    copy: JSON.parse(root.dataset.copy) as PracticeScriptCopy,
    articles,
    sections,
    topicSelect: topicSelect as HTMLSelectElement,
    progress: progress as HTMLElement,
    controls: controls as HTMLElement,
    feedback: feedback as HTMLElement,
    action: action as HTMLButtonElement,
    score: score as HTMLElement,
    scoreHeading: scoreHeading as HTMLElement,
    scoreText,
    again,
  };
};
