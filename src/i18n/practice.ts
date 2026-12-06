import type { Locale } from '~/lib/i18n';

type PracticeCopy = {
  readonly title: string;
  readonly description: string;
  readonly eyebrow: string;
  readonly lead: string;
  readonly aiNoticeTitle: string;
  readonly aiNotice: string;
  readonly officialNote: string;
  readonly topicsNavLabel: string;
  readonly topicSelectLabel: string;
  readonly allTopics: string;
  readonly questionCount: (count: number) => string;
  readonly showAnswer: string;
  readonly answerLabel: string;
  readonly fromNote: string;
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
  readonly scoreTitle: string;
  readonly scoreText: string;
  readonly scoreHint: string;
  readonly again: string;
};

/** `{n}`, `{total}`, `{count}`, `{topic}` are filled in by the practice script. */
export const practiceCopy: Record<Locale, PracticeCopy> = {
  en: {
    title: 'Practice questions',
    description:
      'Short KNM practice questions, one at a time, each linked to the study note it comes from.',
    eyebrow: 'KNM practice by topic',
    lead: 'Answer one question at a time and see the explanation straight away. Every answer links to the study note it comes from, so you can read more.',
    aiNoticeTitle: 'Drafted by AI, checked by a person',
    aiNotice:
      'These questions were drafted by AI from the study notes on this site. A person is still checking them. If a question and its note disagree, trust the note and the official sources.',
    officialNote:
      'This is practice, not an official DUO or government product. The mock exams stay on the KNM practice page.',
    topicsNavLabel: 'Topics',
    topicSelectLabel: 'Choose a topic',
    allTopics: 'All topics',
    questionCount: (count) => `${count} questions`,
    showAnswer: 'Show the answer',
    answerLabel: 'Answer',
    fromNote: 'From the note',
    check: 'Check answer',
    next: 'Next question',
    seeScore: 'See your score',
    pickFirst: 'Pick an answer first.',
    correct: 'Correct.',
    notQuite: 'Not quite.',
    rightAnswerIs: 'The right answer is',
    rightAnswerMark: 'right answer',
    yourAnswerMark: 'your answer',
    progress: 'Question {n} of {total}',
    deckAnnouncement: '{count} questions about {topic}. Question 1 is ready.',
    scoreTitle: 'Your score',
    scoreText: 'You got {n} of {total} right.',
    scoreHint: 'Read the notes for the ones you missed, then try again or pick another topic.',
    again: 'Practise again',
  },
  nl: {
    title: 'Oefenvragen',
    description:
      'Korte KNM-oefenvragen, één voor één, elk gekoppeld aan de studienotitie waar de vraag uit komt.',
    eyebrow: 'KNM oefenen per thema',
    lead: 'Beantwoord één vraag tegelijk en zie meteen de uitleg. Bij elk antwoord staat een link naar de studienotitie, zodat je verder kunt lezen.',
    aiNoticeTitle: 'Opgesteld door AI, gecontroleerd door een mens',
    aiNotice:
      'Deze vragen zijn door AI opgesteld op basis van de studienotities op deze site. Een mens controleert ze nog. Zeggen een vraag en de notitie iets anders? Ga dan uit van de notitie en de officiële bronnen.',
    officialNote:
      'Dit is oefenmateriaal, geen officieel DUO- of overheidsproduct. De oefenexamens blijven op de pagina KNM Oefenen.',
    topicsNavLabel: 'Thema’s',
    topicSelectLabel: 'Kies een thema',
    allTopics: 'Alle thema’s',
    questionCount: (count) => `${count} vragen`,
    showAnswer: 'Toon het antwoord',
    answerLabel: 'Antwoord',
    fromNote: 'Uit de notitie',
    check: 'Controleer antwoord',
    next: 'Volgende vraag',
    seeScore: 'Bekijk je score',
    pickFirst: 'Kies eerst een antwoord.',
    correct: 'Goed.',
    notQuite: 'Niet helemaal.',
    rightAnswerIs: 'Het goede antwoord is',
    rightAnswerMark: 'goede antwoord',
    yourAnswerMark: 'jouw antwoord',
    progress: 'Vraag {n} van {total}',
    deckAnnouncement: '{count} vragen over {topic}. Vraag 1 staat klaar.',
    scoreTitle: 'Je score',
    scoreText: 'Je had er {n} van de {total} goed.',
    scoreHint:
      'Lees de notities bij de vragen die je miste. Probeer het daarna opnieuw of kies een ander thema.',
    again: 'Opnieuw oefenen',
  },
};
