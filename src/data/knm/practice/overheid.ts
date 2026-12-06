import type { PracticeQuestion } from './types';

export const overheidPractice = [
  {
    id: 'overheid-01',
    topic: 'overheid',
    sourceNote: 'Gemeente',
    question: {
      en: 'You move to a new home. Within how many days do you register at the municipality?',
      nl: 'U verhuist. Binnen hoeveel dagen schrijft u zich in bij de gemeente?',
    },
    options: [
      { en: '5 days', nl: '5 dagen' },
      { en: '30 days', nl: '30 dagen' },
      { en: '3 months', nl: '3 maanden' },
      { en: 'There is no deadline', nl: 'Daar is geen termijn voor' },
    ],
    answer: 0,
    explanation: {
      en: 'You register at the municipality within 5 days of moving. The municipality keeps the BRP register.',
      nl: 'U schrijft zich binnen 5 dagen na de verhuizing in bij de gemeente. De gemeente houdt de BRP bij.',
    },
  },
  {
    id: 'overheid-02',
    topic: 'overheid',
    sourceNote: 'BSN',
    question: {
      en: 'What do you get when you register in the BRP?',
      nl: 'Wat krijgt u als u zich inschrijft in de BRP?',
    },
    options: [
      { en: 'A DigiD', nl: 'Een DigiD' },
      { en: 'Health insurance', nl: 'Een zorgverzekering' },
      { en: 'A BSN (citizen service number)', nl: 'Een BSN (burgerservicenummer)' },
      { en: 'A rental home', nl: 'Een huurwoning' },
    ],
    answer: 2,
    explanation: {
      en: 'You get a BSN when you register in the BRP. You need it for work, healthcare, the bank and tax.',
      nl: 'U krijgt een BSN bij inschrijving in de BRP. U heeft het nodig voor werk, zorg, de bank en belasting.',
    },
  },
  {
    id: 'overheid-03',
    topic: 'overheid',
    sourceNote: 'BSN',
    question: {
      en: 'What is the difference between your BSN and your DigiD?',
      nl: 'Wat is het verschil tussen uw BSN en uw DigiD?',
    },
    options: [
      { en: 'They are the same thing', nl: 'Ze zijn hetzelfde' },
      {
        en: 'DigiD is your personal number and BSN is your login',
        nl: 'DigiD is uw persoonsnummer en BSN is uw login',
      },
      {
        en: 'BSN is your personal number and DigiD is your login',
        nl: 'BSN is uw persoonsnummer en DigiD is uw login',
      },
    ],
    answer: 2,
    explanation: {
      en: 'Your BSN is your personal number. DigiD is your login for government websites. They are two different things.',
      nl: 'Uw BSN is uw persoonsnummer. DigiD is uw login voor overheidswebsites. Dat zijn twee verschillende dingen.',
    },
  },
  {
    id: 'overheid-04',
    topic: 'overheid',
    sourceNote: 'DigiD',
    question: {
      en: 'You apply for DigiD at DigiD.nl. How do you get the activation code?',
      nl: 'U vraagt DigiD aan via DigiD.nl. Hoe krijgt u de activatiecode?',
    },
    options: [
      { en: 'By text message right away', nl: 'Direct per sms' },
      { en: 'From your employer', nl: 'Van uw werkgever' },
      { en: 'At the town hall desk', nl: 'Aan de balie van het gemeentehuis' },
      { en: 'By post within a few days', nl: 'Per post binnen enkele dagen' },
    ],
    answer: 3,
    explanation: {
      en: 'The DigiD activation code arrives by post within a few days.',
      nl: 'De activatiecode van DigiD komt binnen enkele dagen per post.',
    },
  },
  {
    id: 'overheid-05',
    topic: 'overheid',
    sourceNote: 'BRP & bezwaar',
    question: {
      en: 'You disagree with a decision of the municipality. What do you do first?',
      nl: 'U bent het niet eens met een besluit van de gemeente. Wat doet u eerst?',
    },
    options: [
      { en: 'Go straight to court', nl: 'Direct naar de rechter gaan' },
      {
        en: 'Send a written objection (bezwaar) to the municipality',
        nl: 'Schriftelijk bezwaar maken bij de gemeente',
      },
      { en: 'Call 112', nl: '112 bellen' },
      { en: 'Ask the Huurcommissie', nl: 'Naar de Huurcommissie gaan' },
    ],
    answer: 1,
    explanation: {
      en: 'First send a written objection to the municipality. If that does not solve it, you can go to court.',
      nl: 'Maak eerst schriftelijk bezwaar bij de gemeente. Lost dat het niet op, dan kunt u naar de rechter.',
    },
  },
  {
    id: 'overheid-06',
    topic: 'overheid',
    sourceNote: 'SVB',
    question: {
      en: 'Which organisation pays child benefit (kinderbijslag)?',
      nl: 'Welke organisatie betaalt de kinderbijslag?',
    },
    options: [
      { en: 'SVB', nl: 'De SVB' },
      { en: 'DUO', nl: 'DUO' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'UWV', nl: 'UWV' },
    ],
    answer: 0,
    explanation: {
      en: 'SVB handles the AOW state pension, child benefit (kinderbijslag) and the ANW survivor benefit.',
      nl: 'De SVB regelt de AOW, de kinderbijslag en de ANW.',
    },
  },
  {
    id: 'overheid-07',
    topic: 'overheid',
    sourceNote: 'WMO',
    question: {
      en: 'An older neighbour needs help in the household. Where does she ask for WMO support?',
      nl: 'Een oudere buurvrouw heeft hulp nodig in het huishouden. Waar vraagt ze WMO-ondersteuning aan?',
    },
    options: [
      { en: 'UWV', nl: 'UWV' },
      { en: 'Her health insurer', nl: 'Haar zorgverzekeraar' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'SVB', nl: 'De SVB' },
    ],
    answer: 2,
    explanation: {
      en: 'The WMO (Social Support Act) runs through the municipality. It covers household help, transport and day activities for vulnerable residents.',
      nl: 'De WMO loopt via de gemeente. Het gaat om huishoudelijke hulp, vervoer en dagbesteding voor kwetsbare inwoners.',
    },
  },
  {
    id: 'overheid-08',
    topic: 'overheid',
    sourceNote: 'DUO',
    question: {
      en: 'Which organisation runs the civic integration exam (KNM)?',
      nl: 'Welke organisatie regelt het inburgeringsexamen (KNM)?',
    },
    options: [
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'UWV', nl: 'UWV' },
      { en: 'SVB', nl: 'De SVB' },
      { en: 'DUO', nl: 'DUO' },
    ],
    answer: 3,
    explanation: {
      en: 'DUO handles student finance, the student public transport card and the civic integration exam.',
      nl: 'DUO regelt studiefinanciering, de OV-kaart voor studenten en het inburgeringsexamen.',
    },
  },
  {
    id: 'overheid-09',
    topic: 'overheid',
    sourceNote: 'Burgemeester & gemeenteraad',
    question: {
      en: 'What is one task of the mayor (burgemeester)?',
      nl: 'Wat is een taak van de burgemeester?',
    },
    options: [
      { en: 'Keeping public order', nl: 'De openbare orde bewaken' },
      { en: 'Paying unemployment benefit', nl: 'De WW uitbetalen' },
      { en: 'Sending DigiD codes', nl: 'DigiD-codes versturen' },
    ],
    answer: 0,
    explanation: {
      en: 'The mayor is responsible for public order and chairs the municipal council.',
      nl: 'De burgemeester gaat over de openbare orde en is voorzitter van de gemeenteraad.',
    },
  },
  {
    id: 'overheid-10',
    topic: 'overheid',
    sourceNote: 'Stemrecht niet-Nederlanders',
    question: {
      en: 'You are not Dutch and not from the EU. When may you vote in municipal elections?',
      nl: 'U bent geen Nederlander en komt niet uit de EU. Wanneer mag u stemmen voor de gemeenteraad?',
    },
    options: [
      { en: 'Never', nl: 'Nooit' },
      { en: 'After 5 years of legal residence', nl: 'Na 5 jaar legaal verblijf' },
      { en: 'Right after you arrive', nl: 'Direct na aankomst' },
      { en: 'Only after you pass the KNM exam', nl: 'Pas als u het KNM-examen heeft gehaald' },
    ],
    answer: 1,
    explanation: {
      en: 'Non-Dutch residents may vote in municipal elections after 5 years of legal residence. EU citizens can vote sooner. Only Dutch citizens vote for the Tweede Kamer.',
      nl: 'Niet-Nederlanders mogen na 5 jaar legaal verblijf stemmen voor de gemeenteraad. EU-burgers mogen eerder. Voor de Tweede Kamer stemmen alleen Nederlanders.',
    },
  },
] as const satisfies readonly PracticeQuestion<'overheid'>[];
