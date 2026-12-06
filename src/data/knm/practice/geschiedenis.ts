import type { PracticeQuestion } from './types';

export const geschiedenisPractice = [
  {
    id: 'geschiedenis-01',
    topic: 'geschiedenis',
    sourceNote: 'Dodenherdenking',
    question: {
      en: 'What happens in the Netherlands on 4 May at 8 in the evening?',
      nl: 'Wat gebeurt er in Nederland op 4 mei om 20.00 uur?',
    },
    options: [
      { en: 'Two minutes of silence', nl: 'Twee minuten stilte' },
      { en: 'Fireworks', nl: 'Vuurwerk' },
      { en: 'Street markets for King’s Day', nl: 'Straatmarkten voor Koningsdag' },
    ],
    answer: 0,
    explanation: {
      en: 'On 4 May, Remembrance Day, there are two minutes of silence at 20.00.',
      nl: 'Op 4 mei, bij de Dodenherdenking, is er om 20.00 uur twee minuten stilte.',
    },
  },
  {
    id: 'geschiedenis-02',
    topic: 'geschiedenis',
    sourceNote: 'Dodenherdenking',
    question: {
      en: 'What does the Netherlands celebrate on 5 May?',
      nl: 'Wat viert Nederland op 5 mei?',
    },
    options: [
      { en: 'The King’s birthday', nl: 'De verjaardag van de koning' },
      {
        en: 'Liberation Day, the end of the German occupation in 1945',
        nl: 'Bevrijdingsdag, het einde van de Duitse bezetting in 1945',
      },
      { en: 'Sinterklaas', nl: 'Sinterklaas' },
    ],
    answer: 1,
    explanation: {
      en: '5 May is Liberation Day. It marks the end of the German occupation in 1945.',
      nl: '5 mei is Bevrijdingsdag. Het markeert het einde van de Duitse bezetting in 1945.',
    },
  },
  {
    id: 'geschiedenis-03',
    topic: 'geschiedenis',
    sourceNote: 'WO2 & Bezetting',
    question: {
      en: 'When did Germany invade the Netherlands?',
      nl: 'Wanneer viel Duitsland Nederland binnen?',
    },
    options: [
      { en: '5 May 1945', nl: '5 mei 1945' },
      { en: '1 February 1953', nl: '1 februari 1953' },
      { en: '10 May 1940', nl: '10 mei 1940' },
    ],
    answer: 2,
    explanation: {
      en: 'Germany invaded on 10 May 1940. The occupation lasted until 1945.',
      nl: 'Duitsland viel binnen op 10 mei 1940. De bezetting duurde tot 1945.',
    },
  },
  {
    id: 'geschiedenis-04',
    topic: 'geschiedenis',
    sourceNote: 'Gouden Eeuw',
    question: {
      en: 'Which century is called the Golden Age (Gouden Eeuw)?',
      nl: 'Welke eeuw heet de Gouden Eeuw?',
    },
    options: [
      { en: 'The 15th century', nl: 'De 15e eeuw' },
      { en: 'The 17th century', nl: 'De 17e eeuw' },
      { en: 'The 19th century', nl: 'De 19e eeuw' },
      { en: 'The 20th century', nl: 'De 20e eeuw' },
    ],
    answer: 1,
    explanation: {
      en: 'The Golden Age is the 17th century. Think of the VOC (1602), trade and painters such as Rembrandt and Vermeer.',
      nl: 'De Gouden Eeuw is de 17e eeuw. Denk aan de VOC (1602), handel en schilders zoals Rembrandt en Vermeer.',
    },
  },
  {
    id: 'geschiedenis-05',
    topic: 'geschiedenis',
    sourceNote: 'Deltawerken',
    question: {
      en: 'Why were the Delta Works (Deltawerken) built?',
      nl: 'Waarom zijn de Deltawerken gebouwd?',
    },
    options: [
      { en: 'To drain the Zuiderzee', nl: 'Om de Zuiderzee droog te leggen' },
      {
        en: 'To protect against flooding from the sea after the 1953 flood',
        nl: 'Om te beschermen tegen overstromingen uit zee na de ramp van 1953',
      },
      { en: 'For trade with Asia', nl: 'Voor handel met Azië' },
    ],
    answer: 1,
    explanation: {
      en: 'The Delta Works came after the North Sea Flood of 1 February 1953, when about 1,800 people died. They protect against flooding from the sea.',
      nl: 'De Deltawerken kwamen na de Watersnoodramp van 1 februari 1953, met ongeveer 1.800 doden. Ze beschermen tegen overstromingen uit zee.',
    },
  },
  {
    id: 'geschiedenis-06',
    topic: 'geschiedenis',
    sourceNote: 'Vader des Vaderlands',
    question: {
      en: 'Who is called the Father of the Fatherland (Vader des Vaderlands)?',
      nl: 'Wie wordt de Vader des Vaderlands genoemd?',
    },
    options: [
      { en: 'Rembrandt', nl: 'Rembrandt' },
      { en: 'Vermeer', nl: 'Vermeer' },
      { en: 'William of Orange (Willem van Oranje)', nl: 'Willem van Oranje' },
    ],
    answer: 2,
    explanation: {
      en: 'William of Orange, also called William the Silent, led the revolt against Spain. He was murdered in Delft in 1584.',
      nl: 'Willem van Oranje, ook Willem de Zwijger, leidde de opstand tegen Spanje. Hij werd in 1584 in Delft vermoord.',
    },
  },
  {
    id: 'geschiedenis-07',
    topic: 'geschiedenis',
    sourceNote: 'Hoofdstad & regeringszetel',
    question: {
      en: 'In which city do parliament and the government sit?',
      nl: 'In welke stad zitten het parlement en de regering?',
    },
    options: [
      { en: 'Amsterdam', nl: 'Amsterdam' },
      { en: 'Rotterdam', nl: 'Rotterdam' },
      { en: 'Utrecht', nl: 'Utrecht' },
      { en: 'The Hague (Den Haag)', nl: 'Den Haag' },
    ],
    answer: 3,
    explanation: {
      en: 'Amsterdam is the capital, but parliament and the government sit in The Hague.',
      nl: 'Amsterdam is de hoofdstad, maar het parlement en de regering zitten in Den Haag.',
    },
  },
  {
    id: 'geschiedenis-08',
    topic: 'geschiedenis',
    sourceNote: 'Polder',
    question: {
      en: 'What is a polder?',
      nl: 'Wat is een polder?',
    },
    options: [
      { en: 'Reclaimed land surrounded by dikes', nl: 'Drooggelegd land, omringd door dijken' },
      { en: 'A large river', nl: 'Een grote rivier' },
      { en: 'A type of windmill', nl: 'Een soort windmolen' },
    ],
    answer: 0,
    explanation: {
      en: 'A polder is reclaimed land surrounded by dikes. Much of the Netherlands consists of polders.',
      nl: 'Een polder is drooggelegd land, omringd door dijken. Veel van Nederland bestaat uit polders.',
    },
  },
  {
    id: 'geschiedenis-09',
    topic: 'geschiedenis',
    sourceNote: 'Polder',
    question: {
      en: 'Which is the youngest province of the Netherlands?',
      nl: 'Wat is de jongste provincie van Nederland?',
    },
    options: [
      { en: 'Utrecht', nl: 'Utrecht' },
      { en: 'Flevoland', nl: 'Flevoland' },
      { en: 'Zeeland', nl: 'Zeeland' },
    ],
    answer: 1,
    explanation: {
      en: 'Flevoland became a province in 1986, after the Zuiderzee was drained.',
      nl: 'Flevoland werd in 1986 een provincie, na de inpoldering van de Zuiderzee.',
    },
  },
  {
    id: 'geschiedenis-10',
    topic: 'geschiedenis',
    sourceNote: 'Geografie',
    question: {
      en: 'How many provinces does the Netherlands have?',
      nl: 'Hoeveel provincies heeft Nederland?',
    },
    options: [
      { en: '8', nl: '8' },
      { en: '10', nl: '10' },
      { en: '12', nl: '12' },
      { en: '14', nl: '14' },
    ],
    answer: 2,
    explanation: {
      en: 'The Netherlands has 12 provinces. The Randstad is the area around Amsterdam, Rotterdam, The Hague and Utrecht.',
      nl: 'Nederland heeft 12 provincies. De Randstad is het gebied rond Amsterdam, Rotterdam, Den Haag en Utrecht.',
    },
  },
] as const satisfies readonly PracticeQuestion<'geschiedenis'>[];
