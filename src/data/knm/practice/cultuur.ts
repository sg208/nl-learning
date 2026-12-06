import type { PracticeQuestion } from './types';

export const cultuurPractice = [
  {
    id: 'cultuur-01',
    topic: 'cultuur',
    sourceNote: 'Waarden',
    question: {
      en: 'A colleague openly criticises your plan in a meeting. How is this usually meant?',
      nl: 'Een collega geeft in een vergadering openlijk kritiek op uw plan. Hoe is dat meestal bedoeld?',
    },
    options: [
      { en: 'As a personal attack', nl: 'Als een persoonlijke aanval' },
      { en: 'As normal, direct feedback', nl: 'Als normale, directe feedback' },
      { en: 'As a joke', nl: 'Als een grap' },
    ],
    answer: 1,
    explanation: {
      en: 'Directness is a common Dutch value. Open criticism in a meeting is normal and not meant as a personal attack.',
      nl: 'Directheid is een Nederlandse waarde. Openlijke kritiek in een vergadering is normaal en geen persoonlijke aanval.',
    },
  },
  {
    id: 'cultuur-02',
    topic: 'cultuur',
    sourceNote: 'Waarden',
    question: {
      en: 'What is the polder model (poldermodel)?',
      nl: 'Wat is het poldermodel?',
    },
    options: [
      { en: 'A way to build dikes', nl: 'Een manier om dijken te bouwen' },
      { en: 'A kind of social housing', nl: 'Een soort sociale huurwoning' },
      {
        en: 'Reaching agreement through consultation',
        nl: 'Overeenstemming bereiken door overleg',
      },
    ],
    answer: 2,
    explanation: {
      en: 'The polder model means reaching consensus by talking things through together.',
      nl: 'Het poldermodel betekent consensus bereiken via overleg.',
    },
  },
  {
    id: 'cultuur-03',
    topic: 'cultuur',
    sourceNote: 'Gedogen',
    question: {
      en: 'What does gedogen mean?',
      nl: 'Wat betekent gedogen?',
    },
    options: [
      { en: 'Something is fully allowed by law', nl: 'Iets is wettelijk helemaal toegestaan' },
      {
        en: 'Something is formally prohibited, but tolerated under conditions',
        nl: 'Iets is formeel verboden, maar wordt onder voorwaarden toegestaan',
      },
      { en: 'Something is a public holiday', nl: 'Iets is een feestdag' },
    ],
    answer: 1,
    explanation: {
      en: 'Gedogen means the authorities tolerate something that is formally prohibited, under conditions. An example is soft drugs in coffeeshops.',
      nl: 'Gedogen betekent dat de overheid iets wat formeel verboden is onder voorwaarden toelaat. Een voorbeeld is softdrugs in coffeeshops.',
    },
  },
  {
    id: 'cultuur-04',
    topic: 'cultuur',
    sourceNote: 'Koningsdag & oranje',
    question: {
      en: 'When is King’s Day (Koningsdag)?',
      nl: 'Wanneer is het Koningsdag?',
    },
    options: [
      { en: '5 May', nl: '5 mei' },
      { en: '5 December', nl: '5 december' },
      { en: '27 April', nl: '27 april' },
      { en: '4 May', nl: '4 mei' },
    ],
    answer: 2,
    explanation: {
      en: 'King’s Day is on 27 April, the King’s birthday. There are street parties and markets.',
      nl: 'Koningsdag is op 27 april, de verjaardag van de koning. Er zijn feesten en markten op straat.',
    },
  },
  {
    id: 'cultuur-05',
    topic: 'cultuur',
    sourceNote: 'Koningsdag & oranje',
    question: {
      en: 'Why do many people wear orange on King’s Day?',
      nl: 'Waarom dragen veel mensen oranje op Koningsdag?',
    },
    options: [
      { en: 'The municipality requires it', nl: 'De gemeente verplicht het' },
      {
        en: 'Orange is the colour of the House of Orange-Nassau',
        nl: 'Oranje is de kleur van het Huis van Oranje-Nassau',
      },
      { en: 'It is the colour of the Dutch flag', nl: 'Het is de kleur van de Nederlandse vlag' },
    ],
    answer: 1,
    explanation: {
      en: 'Orange is the colour of the royal House of Orange-Nassau.',
      nl: 'Oranje is de kleur van het koningshuis, het Huis van Oranje-Nassau.',
    },
  },
  {
    id: 'cultuur-06',
    topic: 'cultuur',
    sourceNote: 'Feestdagen',
    question: {
      en: 'On which date is Sinterklaas celebrated?',
      nl: 'Op welke datum wordt Sinterklaas gevierd?',
    },
    options: [
      { en: '25 December', nl: '25 december' },
      { en: '27 April', nl: '27 april' },
      { en: '31 December', nl: '31 december' },
      { en: '5 December', nl: '5 december' },
    ],
    answer: 3,
    explanation: {
      en: 'Sinterklaas is on 5 December. Christmas is on 25 and 26 December.',
      nl: 'Sinterklaas is op 5 december. Kerst is op 25 en 26 december.',
    },
  },
  {
    id: 'cultuur-07',
    topic: 'cultuur',
    sourceNote: 'Omgangsvormen',
    question: {
      en: 'How do people usually greet each other in a business setting?',
      nl: 'Hoe begroeten mensen elkaar meestal zakelijk?',
    },
    options: [
      { en: 'With three kisses', nl: 'Met drie kussen' },
      { en: 'With a handshake', nl: 'Met een handdruk' },
      { en: 'With a hug', nl: 'Met een knuffel' },
    ],
    answer: 1,
    explanation: {
      en: 'In business people shake hands. Three kisses are for friends and family.',
      nl: 'Zakelijk geeft men een handdruk. Drie kussen zijn voor vrienden en familie.',
    },
  },
  {
    id: 'cultuur-08',
    topic: 'cultuur',
    sourceNote: 'Bezoek etiquette',
    question: {
      en: 'You are invited to someone’s home. What is a usual small gift?',
      nl: 'U bent uitgenodigd bij iemand thuis. Wat is een gebruikelijk klein cadeau?',
    },
    options: [
      { en: 'Flowers, wine or chocolates', nl: 'Bloemen, wijn of bonbons' },
      { en: 'Money in an envelope', nl: 'Geld in een envelop' },
      { en: 'An expensive present', nl: 'Een duur cadeau' },
    ],
    answer: 0,
    explanation: {
      en: 'Bring a small token such as flowers, wine or chocolates. It should not be too expensive.',
      nl: 'Neem een kleine attentie mee, zoals bloemen, wijn of bonbons. Niet te duur.',
    },
  },
  {
    id: 'cultuur-09',
    topic: 'cultuur',
    sourceNote: 'Discriminatie',
    question: {
      en: 'Where can you report discrimination?',
      nl: 'Waar kunt u discriminatie melden?',
    },
    options: [
      { en: 'UWV', nl: 'UWV' },
      { en: 'DUO', nl: 'DUO' },
      { en: 'The Huurcommissie', nl: 'De Huurcommissie' },
      {
        en: 'The Anti Discriminatie Bureau (ADB)',
        nl: 'Het Anti Discriminatie Bureau (ADB)',
      },
    ],
    answer: 3,
    explanation: {
      en: 'You can complain to the ADB. Discrimination on grounds such as race, religion, gender or sexual orientation is prohibited by Article 1 of the Constitution.',
      nl: 'U kunt klagen bij het ADB. Discriminatie op grond van onder meer ras, religie, geslacht of seksuele geaardheid is verboden door artikel 1 van de Grondwet.',
    },
  },
  {
    id: 'cultuur-10',
    topic: 'cultuur',
    sourceNote: 'Koninkrijk der Nederlanden',
    question: {
      en: 'Which of these is part of the Kingdom of the Netherlands?',
      nl: 'Welke hoort bij het Koninkrijk der Nederlanden?',
    },
    options: [
      { en: 'Aruba', nl: 'Aruba' },
      { en: 'Belgium', nl: 'België' },
      { en: 'Luxembourg', nl: 'Luxemburg' },
    ],
    answer: 0,
    explanation: {
      en: 'The Kingdom of the Netherlands includes Aruba, Curaçao, Sint Maarten and the Caribbean Netherlands (Bonaire, Saba and Sint Eustatius).',
      nl: 'Het Koninkrijk der Nederlanden omvat ook Aruba, Curaçao, Sint Maarten en Caribisch Nederland (Bonaire, Saba en Sint Eustatius).',
    },
  },
] as const satisfies readonly PracticeQuestion<'cultuur'>[];
