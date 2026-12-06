import {
  checkAnswer,
  createSession,
  getCurrentId,
  goToNext,
  isFinished,
  isLastQuestion,
  type PracticeSession,
} from './practice-session';
import { fillTemplate, getPracticeDom, type PracticeDom } from './practice-dom';
import { markOptions, resetQuestion, revealAnswer } from './practice-question';

const ALL_TOPICS = 'all';

const startPractice = (dom: PracticeDom): void => {
  const { copy } = dom;
  let session: PracticeSession = createSession([]);

  // The status region is visually hidden, except for the "pick an answer" error: a sighted user needs it too.
  const announce = (message: string, isVisible = false): void => {
    dom.feedback.classList.toggle('sr-only', !isVisible);
    dom.feedback.classList.toggle('practice__error', isVisible);
    dom.feedback.textContent = message;
  };

  const getArticle = (id: string | null): HTMLElement | undefined =>
    dom.articles.find((article) => article.dataset.questionId === id);

  const showOnly = (currentId: string | null): void => {
    for (const article of dom.articles) article.hidden = article.dataset.questionId !== currentId;
    for (const section of dom.sections) {
      section.hidden = !dom.articles.some(
        (article) => !article.hidden && section.contains(article),
      );
    }
  };

  const showQuestion = (): void => {
    const currentId = getCurrentId(session);
    showOnly(currentId);
    const article = getArticle(currentId);
    if (article) resetQuestion(article);
    dom.progress.textContent = fillTemplate(copy.progress, {
      n: session.index + 1,
      total: session.questionIds.length,
    });
    dom.action.textContent = copy.check;
    dom.controls.hidden = false;
    dom.score.hidden = true;
  };

  const showScore = (): void => {
    showOnly(null);
    dom.controls.hidden = true;
    dom.progress.textContent = '';
    dom.scoreText.textContent = fillTemplate(copy.scoreText, {
      n: session.correctCount,
      total: session.questionIds.length,
    });
    dom.score.hidden = false;
    dom.scoreHeading.focus();
  };

  const startDeck = (topic: string): void => {
    const deck = dom.articles.filter(
      (article) => topic === ALL_TOPICS || article.dataset.topic === topic,
    );
    session = createSession(deck.map((article) => article.dataset.questionId ?? ''));
    showQuestion();
  };

  const handleCheck = (article: HTMLElement): void => {
    const selected = article.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    if (!selected) {
      announce(copy.pickFirst, true);
      article.querySelector<HTMLInputElement>('input[type="radio"]')?.focus();
      return;
    }
    const answerIndex = Number(article.dataset.answer);
    const isCorrect = Number(selected.value) === answerIndex;
    session = checkAnswer(session, isCorrect);
    markOptions(article, Number(selected.value), answerIndex, copy);
    announce(revealAnswer(article, isCorrect, copy));
    dom.action.textContent = isLastQuestion(session) ? copy.seeScore : copy.next;
  };

  const handleNext = (): void => {
    session = goToNext(session);
    if (isFinished(session)) {
      showScore();
      return;
    }
    showQuestion();
    announce(dom.progress.textContent ?? '');
    getArticle(getCurrentId(session))?.querySelector<HTMLElement>('legend')?.focus();
  };

  const handleAction = (): void => {
    const article = getArticle(getCurrentId(session));
    if (!article) return;
    if (session.isChecked) handleNext();
    else handleCheck(article);
  };

  const handleTopicChange = (): void => {
    const topic = dom.topicSelect.value;
    const hash = topic === ALL_TOPICS ? '' : `#topic-${topic}`;
    history.replaceState(null, '', `${window.location.pathname}${hash}`);
    startDeck(topic);
    const label = dom.topicSelect.selectedOptions[0]?.textContent ?? '';
    const topicName = topic === ALL_TOPICS ? label.toLowerCase() : label;
    const count = session.questionIds.length;
    announce(fillTemplate(copy.deckAnnouncement, { count, topic: topicName }));
  };

  const handleRadioEnter = (event: KeyboardEvent): void => {
    const target = event.target as HTMLElement;
    if (event.key !== 'Enter' || !target.matches('input[type="radio"]')) return;
    event.preventDefault();
    const wasChecked = session.isChecked;
    handleAction();
    if (!wasChecked && session.isChecked) dom.action.focus();
  };

  dom.action.addEventListener('click', handleAction);
  dom.again.addEventListener('click', () => {
    startDeck(dom.topicSelect.value);
    getArticle(getCurrentId(session))?.querySelector<HTMLElement>('legend')?.focus();
  });
  dom.topicSelect.addEventListener('change', handleTopicChange);
  dom.root.addEventListener('keydown', handleRadioEnter);

  const topicFromHash = window.location.hash.replace(/^#topic-/, '');
  const hasTopicOption = [...dom.topicSelect.options].some((o) => o.value === topicFromHash);
  dom.topicSelect.value = hasTopicOption ? topicFromHash : ALL_TOPICS;
  startDeck(dom.topicSelect.value);
};

const dom = getPracticeDom();
if (dom) startPractice(dom);
