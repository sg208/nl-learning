import type { PracticeScriptCopy } from './practice-dom';

const MARK_SELECTOR = '[data-mark]';

const getOptionLabels = (article: HTMLElement): HTMLElement[] => [
  ...article.querySelectorAll<HTMLElement>('[data-option-index]'),
];

export const resetQuestion = (article: HTMLElement): void => {
  const fieldset = article.querySelector('fieldset');
  if (fieldset) fieldset.disabled = false;
  for (const radio of article.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
    radio.checked = false;
  }
  for (const label of getOptionLabels(article)) {
    label.classList.remove('is-correct', 'is-wrong');
    label.querySelector(MARK_SELECTOR)?.remove();
  }
  const reveal = article.querySelector<HTMLElement>('[data-reveal]');
  if (reveal) reveal.hidden = true;
};

const addMark = (label: HTMLElement, className: string, text: string): void => {
  label.classList.add(className);
  const mark = document.createElement('span');
  mark.className = 'pq__mark';
  mark.dataset.mark = '';
  mark.textContent = text;
  label.appendChild(mark);
};

/** Marks the right option, and the chosen one when it is wrong, with text as well as colour. */
export const markOptions = (
  article: HTMLElement,
  chosenIndex: number,
  answerIndex: number,
  copy: PracticeScriptCopy,
): void => {
  for (const label of getOptionLabels(article)) {
    const index = Number(label.dataset.optionIndex);
    if (index === answerIndex) addMark(label, 'is-correct', copy.rightAnswerMark);
    else if (index === chosenIndex) addMark(label, 'is-wrong', copy.yourAnswerMark);
  }
  const fieldset = article.querySelector('fieldset');
  if (fieldset) fieldset.disabled = true;
};

/** Shows the answer panel and returns the sentence to announce in the live region. */
export const revealAnswer = (
  article: HTMLElement,
  isCorrect: boolean,
  copy: PracticeScriptCopy,
): string => {
  const reveal = article.querySelector<HTMLElement>('[data-reveal]');
  const verdict = article.querySelector<HTMLElement>('[data-verdict]');
  const answerText = article.querySelector('.pq__answer span')?.textContent?.trim() ?? '';
  const explanation = article.querySelector('.pq__explanation')?.textContent?.trim() ?? '';
  const verdictText = isCorrect
    ? copy.correct
    : `${copy.notQuite} ${copy.rightAnswerIs} ${answerText}.`;

  if (verdict) {
    verdict.textContent = verdictText;
    verdict.hidden = false;
    verdict.classList.toggle('is-correct', isCorrect);
    verdict.classList.toggle('is-wrong', !isCorrect);
  }
  if (reveal) reveal.hidden = false;
  return `${verdictText} ${explanation}`;
};
