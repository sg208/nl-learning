import type { PracticeQuestion } from './types';

export const politiekPractice = [
  {
    id: 'politiek-01',
    topic: 'politiek',
    sourceNote: 'Constitutionele Monarchie',
    question: {
      en: 'What is the role of the King?',
      nl: 'Wat is de rol van de koning?',
    },
    options: [
      { en: 'Head of state with a ceremonial role', nl: 'Staatshoofd met een ceremoniële rol' },
      { en: 'Leader of the cabinet', nl: 'Leider van het kabinet' },
      { en: 'Chair of the Tweede Kamer', nl: 'Voorzitter van de Tweede Kamer' },
    ],
    answer: 0,
    explanation: {
      en: 'The King is head of state with a ceremonial role. Real power lies with the government and parliament.',
      nl: 'De koning is staatshoofd met een ceremoniële rol. De echte macht ligt bij regering en parlement.',
    },
  },
  {
    id: 'politiek-02',
    topic: 'politiek',
    sourceNote: 'Staten-Generaal',
    question: {
      en: 'How many members does the Tweede Kamer (House of Representatives) have?',
      nl: 'Hoeveel leden heeft de Tweede Kamer?',
    },
    options: [
      { en: '75', nl: '75' },
      { en: '100', nl: '100' },
      { en: '150', nl: '150' },
      { en: '225', nl: '225' },
    ],
    answer: 2,
    explanation: {
      en: 'The Tweede Kamer has 150 members, chosen directly. The Eerste Kamer has 75 members.',
      nl: 'De Tweede Kamer heeft 150 leden, direct gekozen. De Eerste Kamer heeft 75 leden.',
    },
  },
  {
    id: 'politiek-03',
    topic: 'politiek',
    sourceNote: 'Staten-Generaal',
    question: {
      en: 'How are the members of the Eerste Kamer (Senate) chosen?',
      nl: 'Hoe worden de leden van de Eerste Kamer gekozen?',
    },
    options: [
      { en: 'Directly by all voters', nl: 'Direct door alle kiezers' },
      {
        en: 'Indirectly, via the Provincial Councils (Provinciale Staten)',
        nl: 'Indirect, via de Provinciale Staten',
      },
      { en: 'By the King', nl: 'Door de koning' },
      { en: 'By the cabinet', nl: 'Door het kabinet' },
    ],
    answer: 1,
    explanation: {
      en: 'The Eerste Kamer is chosen indirectly via the Provincial Councils. Together with the Tweede Kamer it holds legislative power.',
      nl: 'De Eerste Kamer wordt indirect gekozen via de Provinciale Staten. Samen met de Tweede Kamer vormt zij de wetgevende macht.',
    },
  },
  {
    id: 'politiek-04',
    topic: 'politiek',
    sourceNote: 'Minister-President & kabinet',
    question: {
      en: 'Who leads the Council of Ministers (ministerraad)?',
      nl: 'Wie leidt de ministerraad?',
    },
    options: [
      { en: 'The King', nl: 'De koning' },
      { en: 'The chair of the Tweede Kamer', nl: 'De voorzitter van de Tweede Kamer' },
      { en: 'The mayor of Amsterdam', nl: 'De burgemeester van Amsterdam' },
      { en: 'The Prime Minister (Minister-President)', nl: 'De minister-president' },
    ],
    answer: 3,
    explanation: {
      en: 'The Prime Minister leads the Council of Ministers and is in practice the head of government.',
      nl: 'De minister-president leidt de ministerraad en is feitelijk de regeringsleider.',
    },
  },
  {
    id: 'politiek-05',
    topic: 'politiek',
    sourceNote: 'Verkiezingen',
    question: {
      en: 'How often are Tweede Kamer elections normally held?',
      nl: 'Hoe vaak zijn er normaal Tweede Kamerverkiezingen?',
    },
    options: [
      { en: 'Every 2 years', nl: 'Elke 2 jaar' },
      { en: 'Every 4 years', nl: 'Elke 4 jaar' },
      { en: 'Every 7 years', nl: 'Elke 7 jaar' },
    ],
    answer: 1,
    explanation: {
      en: 'Tweede Kamer elections are held every 4 years. Coalition governments are the norm.',
      nl: 'Tweede Kamerverkiezingen zijn elke 4 jaar. Coalitieregeringen zijn normaal.',
    },
  },
  {
    id: 'politiek-06',
    topic: 'politiek',
    sourceNote: 'Verkiezingen',
    question: {
      en: 'Who may vote in Tweede Kamer elections?',
      nl: 'Wie mag stemmen bij de Tweede Kamerverkiezingen?',
    },
    options: [
      { en: 'Everyone who lives in the Netherlands', nl: 'Iedereen die in Nederland woont' },
      { en: 'Everyone aged 16 and over', nl: 'Iedereen vanaf 16 jaar' },
      { en: 'Dutch citizens aged 18 and over', nl: 'Nederlandse staatsburgers vanaf 18 jaar' },
    ],
    answer: 2,
    explanation: {
      en: 'Voting for the Tweede Kamer is for Dutch citizens aged 18 and over.',
      nl: 'Stemmen voor de Tweede Kamer mogen Nederlandse staatsburgers vanaf 18 jaar.',
    },
  },
  {
    id: 'politiek-07',
    topic: 'politiek',
    sourceNote: 'Gemeenteraad & B&W',
    question: {
      en: 'Who monitors the board of mayor and aldermen (college van B&W)?',
      nl: 'Wie controleert het college van burgemeester en wethouders (B&W)?',
    },
    options: [
      { en: 'The municipal council (gemeenteraad)', nl: 'De gemeenteraad' },
      { en: 'The King', nl: 'De koning' },
      { en: 'The Eerste Kamer', nl: 'De Eerste Kamer' },
      { en: 'The Huurcommissie', nl: 'De Huurcommissie' },
    ],
    answer: 0,
    explanation: {
      en: 'The municipal council sets local policy and monitors the board of mayor and aldermen.',
      nl: 'De gemeenteraad stelt lokaal beleid vast en controleert het college van B&W.',
    },
  },
  {
    id: 'politiek-08',
    topic: 'politiek',
    sourceNote: 'Grondwet',
    question: {
      en: 'Where are fundamental rights such as freedom of expression laid down?',
      nl: 'Waar staan grondrechten zoals vrijheid van meningsuiting?',
    },
    options: [
      { en: 'In the collective agreement (cao)', nl: 'In de cao' },
      { en: 'In the BRP', nl: 'In de BRP' },
      { en: 'In the Constitution (Grondwet)', nl: 'In de Grondwet' },
    ],
    answer: 2,
    explanation: {
      en: 'The Grondwet guarantees fundamental rights such as freedom of expression, freedom of religion, equal treatment and privacy.',
      nl: 'De Grondwet garandeert grondrechten zoals vrijheid van meningsuiting, godsdienstvrijheid, gelijke behandeling en privacy.',
    },
  },
  {
    id: 'politiek-09',
    topic: 'politiek',
    sourceNote: 'Trias Politica',
    question: {
      en: 'In the trias politica, which power belongs to the courts?',
      nl: 'Welke macht hebben de rechters in de trias politica?',
    },
    options: [
      { en: 'Legislative power', nl: 'De wetgevende macht' },
      { en: 'Executive power', nl: 'De uitvoerende macht' },
      { en: 'Judicial power', nl: 'De rechterlijke macht' },
    ],
    answer: 2,
    explanation: {
      en: 'Parliament is legislative, the cabinet is executive and the courts are judicial. Judges decide disputes independently.',
      nl: 'Het parlement is wetgevend, het kabinet uitvoerend en de rechters zijn de rechterlijke macht. Rechters beoordelen geschillen onafhankelijk.',
    },
  },
  {
    id: 'politiek-10',
    topic: 'politiek',
    sourceNote: 'Referendum',
    question: {
      en: 'How often does the Netherlands use a referendum?',
      nl: 'Hoe vaak gebruikt Nederland een referendum?',
    },
    options: [
      { en: 'Before every new law', nl: 'Voor elke nieuwe wet' },
      { en: 'Rarely and in a limited way', nl: 'Zelden en beperkt' },
      { en: 'Every year', nl: 'Elk jaar' },
    ],
    answer: 1,
    explanation: {
      en: 'In a referendum citizens vote directly on one issue. In the Netherlands this is rare and used in a limited way.',
      nl: 'Bij een referendum stemmen burgers direct over één onderwerp. In Nederland is dat zeldzaam en beperkt gebruikt.',
    },
  },
] as const satisfies readonly PracticeQuestion<'politiek'>[];
