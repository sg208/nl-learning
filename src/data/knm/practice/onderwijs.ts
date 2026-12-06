import type { PracticeQuestion } from './types';

export const onderwijsPractice = [
  {
    id: 'onderwijs-01',
    topic: 'onderwijs',
    sourceNote: 'Leerplicht',
    question: {
      en: 'From what age is school compulsory (leerplicht)?',
      nl: 'Vanaf welke leeftijd geldt de leerplicht?',
    },
    options: [
      { en: '4', nl: '4' },
      { en: '5', nl: '5' },
      { en: '6', nl: '6' },
      { en: '7', nl: '7' },
    ],
    answer: 1,
    explanation: {
      en: 'Leerplicht runs from 5 to 16. Children may start basisschool at 4, but it becomes compulsory at 5.',
      nl: 'De leerplicht geldt van 5 tot 16 jaar. Kinderen mogen vanaf 4 jaar naar de basisschool, verplicht is het vanaf 5.',
    },
  },
  {
    id: 'onderwijs-02',
    topic: 'onderwijs',
    sourceNote: 'Leerplicht',
    question: {
      en: 'A 17-year-old has no starter qualification (startkwalificatie) yet. What applies?',
      nl: 'Een jongere van 17 heeft nog geen startkwalificatie. Wat geldt er?',
    },
    options: [
      { en: 'Nothing, school ends at 16', nl: 'Niets, school stopt op 16 jaar' },
      { en: 'Only full-time work is allowed', nl: 'Alleen fulltime werken mag' },
      {
        en: 'The qualification obligation (kwalificatieplicht)',
        nl: 'De kwalificatieplicht',
      },
    ],
    answer: 2,
    explanation: {
      en: 'From 16 to 18 the qualification obligation applies until a starter qualification, at least MBO-2, HAVO or VWO.',
      nl: 'Van 16 tot 18 jaar geldt de kwalificatieplicht tot een startkwalificatie, minimaal MBO-2, HAVO of VWO.',
    },
  },
  {
    id: 'onderwijs-03',
    topic: 'onderwijs',
    sourceNote: 'Voortgezet Onderwijs',
    question: {
      en: 'How many years does VWO take?',
      nl: 'Hoeveel jaar duurt het VWO?',
    },
    options: [
      { en: '4 years', nl: '4 jaar' },
      { en: '5 years', nl: '5 jaar' },
      { en: '6 years', nl: '6 jaar' },
    ],
    answer: 2,
    explanation: {
      en: 'VMBO takes 4 years, HAVO 5 years and VWO 6 years.',
      nl: 'VMBO duurt 4 jaar, HAVO 5 jaar en VWO 6 jaar.',
    },
  },
  {
    id: 'onderwijs-04',
    topic: 'onderwijs',
    sourceNote: 'MBO / HBO / WO',
    question: {
      en: 'What is WO?',
      nl: 'Wat is WO?',
    },
    options: [
      { en: 'University', nl: 'Universiteit' },
      { en: 'Vocational education', nl: 'Beroepsonderwijs' },
      { en: 'University of applied sciences', nl: 'Hogeschool' },
      { en: 'Primary school', nl: 'Basisschool' },
    ],
    answer: 0,
    explanation: {
      en: 'MBO is vocational education, HBO is a university of applied sciences and WO is university. Student finance goes through DUO.',
      nl: 'MBO is beroepsonderwijs, HBO is de hogeschool en WO is de universiteit. Studiefinanciering loopt via DUO.',
    },
  },
  {
    id: 'onderwijs-05',
    topic: 'onderwijs',
    sourceNote: 'Bijzonder onderwijs',
    question: {
      en: 'Is a school with a religious basis (bijzonder onderwijs) paid for by the government?',
      nl: 'Wordt een school met een religieuze grondslag (bijzonder onderwijs) door de overheid betaald?',
    },
    options: [
      { en: 'No, parents pay for everything', nl: 'Nee, ouders betalen alles' },
      {
        en: 'Yes, it is also government-funded',
        nl: 'Ja, die wordt ook door de overheid bekostigd',
      },
      { en: 'Only Montessori schools are', nl: 'Alleen Montessorischolen' },
    ],
    answer: 1,
    explanation: {
      en: 'Schools with a religious or teaching-method basis, such as Montessori or Dalton, are also government-funded.',
      nl: 'Scholen met een religieuze of pedagogische grondslag, zoals Montessori of Dalton, worden ook door de overheid bekostigd.',
    },
  },
  {
    id: 'onderwijs-06',
    topic: 'onderwijs',
    sourceNote: 'Kinderopvang',
    question: {
      en: 'Working parents can get childcare benefit (kinderopvangtoeslag). Who pays it?',
      nl: 'Werkende ouders kunnen kinderopvangtoeslag krijgen. Wie betaalt die?',
    },
    options: [
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'DUO', nl: 'DUO' },
      { en: 'The Tax Authority (Belastingdienst)', nl: 'De Belastingdienst' },
      { en: 'The school', nl: 'De school' },
    ],
    answer: 2,
    explanation: {
      en: 'Childcare benefit for day care and after-school care (BSO) comes from the Tax Authority.',
      nl: 'Kinderopvangtoeslag voor dagopvang en BSO komt van de Belastingdienst.',
    },
  },
  {
    id: 'onderwijs-07',
    topic: 'onderwijs',
    sourceNote: 'OV & studentenreisproduct',
    question: {
      en: 'How do students get a public transport card for free or cheaper travel?',
      nl: 'Hoe krijgen studenten een OV-kaart om gratis of met korting te reizen?',
    },
    options: [
      { en: 'Via the municipality', nl: 'Via de gemeente' },
      { en: 'Via UWV', nl: 'Via UWV' },
      { en: 'Via the GP', nl: 'Via de huisarts' },
      { en: 'Via DUO', nl: 'Via DUO' },
    ],
    answer: 3,
    explanation: {
      en: 'Students get a weekday or weekend public transport card via DUO.',
      nl: 'Studenten krijgen via DUO een OV-kaart voor de week of het weekend.',
    },
  },
  {
    id: 'onderwijs-08',
    topic: 'onderwijs',
    sourceNote: 'Studieverlof',
    question: {
      en: 'Do you have an automatic right to study leave from work?',
      nl: 'Heeft u automatisch recht op studieverlof van uw werk?',
    },
    options: [
      { en: 'Yes, always', nl: 'Ja, altijd' },
      {
        en: 'No, it usually depends on the collective agreement (cao) or your employer',
        nl: 'Nee, dat hangt meestal af van de cao of uw werkgever',
      },
      { en: 'Only via DUO', nl: 'Alleen via DUO' },
    ],
    answer: 1,
    explanation: {
      en: 'Study leave is not an automatic right. It usually depends on the cao or the employer’s policy.',
      nl: 'Studieverlof is geen automatisch recht. Het hangt meestal af van de cao of het beleid van de werkgever.',
    },
  },
  {
    id: 'onderwijs-09',
    topic: 'onderwijs',
    sourceNote: 'Inburgering & onderwijs',
    question: {
      en: 'Who runs the civic integration exam, and who often pays for the course?',
      nl: 'Wie regelt het inburgeringsexamen en wie betaalt vaak de cursus?',
    },
    options: [
      { en: 'The municipality does both', nl: 'De gemeente doet allebei' },
      { en: 'DUO does both', nl: 'DUO doet allebei' },
      {
        en: 'The exam is via the municipality, the course via DUO',
        nl: 'Het examen via de gemeente, de cursus via DUO',
      },
      {
        en: 'The exam is via DUO, the course is often paid via the municipality',
        nl: 'Het examen via DUO, de cursus wordt vaak via de gemeente betaald',
      },
    ],
    answer: 3,
    explanation: {
      en: 'The exam is via DUO. Under the 2021 Act the course is often paid via the municipality. They are not the same thing.',
      nl: 'Het examen loopt via DUO. Onder de Wet 2021 wordt de cursus vaak via de gemeente betaald. Dat is niet hetzelfde.',
    },
  },
  {
    id: 'onderwijs-10',
    topic: 'onderwijs',
    sourceNote: 'Leerplichtambtenaar',
    question: {
      en: 'A child often stays away from school without a good reason. Who contacts the parents?',
      nl: 'Een kind blijft vaak zonder goede reden weg van school. Wie spreekt de ouders aan?',
    },
    options: [
      {
        en: 'The leerplichtambtenaar of the municipality',
        nl: 'De leerplichtambtenaar van de gemeente',
      },
      { en: 'DUO', nl: 'DUO' },
      { en: 'The GP', nl: 'De huisarts' },
    ],
    answer: 0,
    explanation: {
      en: 'The municipality checks school attendance. The leerplichtambtenaar contacts parents when a child is absent without permission.',
      nl: 'De gemeente controleert schoolverzuim. De leerplichtambtenaar spreekt ouders aan bij ongeoorloofde afwezigheid.',
    },
  },
] as const satisfies readonly PracticeQuestion<'onderwijs'>[];
