import type { PracticeQuestion } from './types';

export const werkPractice = [
  {
    id: 'werk-01',
    topic: 'werk',
    sourceNote: 'Arbeidscontract',
    question: {
      en: 'How long can a probation period (proeftijd) last at most?',
      nl: 'Hoe lang mag een proeftijd maximaal duren?',
    },
    options: [
      { en: '2 weeks', nl: '2 weken' },
      { en: '2 months', nl: '2 maanden' },
      { en: '6 months', nl: '6 maanden' },
      { en: '1 year', nl: '1 jaar' },
    ],
    answer: 1,
    explanation: {
      en: 'A probation period lasts 2 months at most. The basic terms of your contract must be in writing.',
      nl: 'Een proeftijd duurt maximaal 2 maanden. De basisvoorwaarden van uw contract moeten op papier staan.',
    },
  },
  {
    id: 'werk-02',
    topic: 'werk',
    sourceNote: 'Arbeidscontract',
    question: {
      en: 'How much is holiday pay (vakantiegeld)?',
      nl: 'Hoeveel is het vakantiegeld?',
    },
    options: [
      { en: '8% of your gross salary', nl: '8% van uw brutoloon' },
      { en: '2% of your net salary', nl: '2% van uw nettoloon' },
      { en: 'One extra month of salary', nl: 'Een extra maand loon' },
      { en: 'Nothing, it is up to the employer', nl: 'Niets, dat bepaalt de werkgever' },
    ],
    answer: 0,
    explanation: {
      en: 'Holiday pay is 8% of your gross salary. It is usually paid in May.',
      nl: 'Vakantiegeld is 8% van uw brutoloon. Het wordt meestal in mei uitbetaald.',
    },
  },
  {
    id: 'werk-03',
    topic: 'werk',
    sourceNote: 'Loonstrook',
    question: {
      en: 'What does your monthly payslip (loonstrook) show?',
      nl: 'Wat staat er op uw maandelijkse loonstrook?',
    },
    options: [
      { en: 'Only your net salary', nl: 'Alleen uw nettoloon' },
      { en: 'Your rent allowance', nl: 'Uw huurtoeslag' },
      {
        en: 'Your gross salary, net salary and all deductions',
        nl: 'Uw brutoloon, nettoloon en alle inhoudingen',
      },
      { en: 'Your yearly tax return', nl: 'Uw jaarlijkse belastingaangifte' },
    ],
    answer: 2,
    explanation: {
      en: 'Your employer gives you a payslip every month. It shows gross salary, net salary and deductions such as tax and pension.',
      nl: 'Uw werkgever geeft u elke maand een loonstrook. Daarop staan brutoloon, nettoloon en inhoudingen zoals belasting en pensioen.',
    },
  },
  {
    id: 'werk-04',
    topic: 'werk',
    sourceNote: 'Minimumloon',
    question: {
      en: 'From what age does the adult minimum wage apply?',
      nl: 'Vanaf welke leeftijd geldt het volwassen minimumloon?',
    },
    options: [
      { en: '16', nl: '16' },
      { en: '18', nl: '18' },
      { en: '21', nl: '21' },
      { en: '25', nl: '25' },
    ],
    answer: 2,
    explanation: {
      en: 'The adult minimum wage starts at 21. Younger workers get the youth minimum wage, which is lower and depends on age.',
      nl: 'Het volwassen minimumloon geldt vanaf 21 jaar. Jongere werknemers krijgen het jeugdminimumloon, dat lager is en per leeftijd verschilt.',
    },
  },
  {
    id: 'werk-05',
    topic: 'werk',
    sourceNote: 'Ziekte & loondoorbetaling',
    question: {
      en: 'You are ill and cannot work. How much of your salary does your employer pay at least?',
      nl: 'U bent ziek en kunt niet werken. Hoeveel loon betaalt uw werkgever minimaal door?',
    },
    options: [
      { en: '50%', nl: '50%' },
      { en: '100%', nl: '100%' },
      { en: 'Nothing', nl: 'Niets' },
      { en: '70%', nl: '70%' },
    ],
    answer: 3,
    explanation: {
      en: 'Your employer pays at least 70% of your salary for up to 2 years. After that you may get WIA via UWV.',
      nl: 'Uw werkgever betaalt minimaal 70% van uw loon door, tot 2 jaar. Daarna kunt u WIA krijgen via UWV.',
    },
  },
  {
    id: 'werk-06',
    topic: 'werk',
    sourceNote: 'Eerste stappen',
    question: {
      en: 'You lost your job and you are entitled to WW. Where do you apply?',
      nl: 'U bent uw baan kwijt en u heeft recht op WW. Waar meldt u zich?',
    },
    options: [
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'UWV', nl: 'UWV' },
      { en: 'SVB', nl: 'SVB' },
      { en: 'The Chamber of Commerce (KvK)', nl: 'De Kamer van Koophandel (KvK)' },
    ],
    answer: 1,
    explanation: {
      en: 'With WW entitlement you apply at UWV, not at the municipality.',
      nl: 'Met recht op WW meldt u zich bij UWV, niet bij de gemeente.',
    },
  },
  {
    id: 'werk-07',
    topic: 'werk',
    sourceNote: 'WW-uitkering',
    question: {
      en: 'To get WW, how many of the last 36 weeks must you have worked?',
      nl: 'Hoeveel van de laatste 36 weken moet u gewerkt hebben voor WW?',
    },
    options: [
      { en: '13 weeks', nl: '13 weken' },
      { en: '26 weeks', nl: '26 weken' },
      { en: 'All 36 weeks', nl: 'Alle 36 weken' },
    ],
    answer: 1,
    explanation: {
      en: 'You must have worked 26 of the last 36 weeks. A temporary contract can also give WW rights.',
      nl: 'U moet 26 van de laatste 36 weken gewerkt hebben. Ook een tijdelijk contract kan recht op WW geven.',
    },
  },
  {
    id: 'werk-08',
    topic: 'werk',
    sourceNote: 'Bijstand',
    question: {
      en: 'You have no income and no right to a UWV benefit. Where do you apply for bijstand?',
      nl: 'U heeft geen inkomen en geen recht op een UWV-uitkering. Waar vraagt u bijstand aan?',
    },
    options: [
      { en: 'UWV', nl: 'UWV' },
      { en: 'The Tax Authority (Belastingdienst)', nl: 'De Belastingdienst' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'SVB', nl: 'SVB' },
    ],
    answer: 2,
    explanation: {
      en: 'Bijstand is the social minimum benefit from the municipality. WW comes from UWV, bijstand from the municipality.',
      nl: 'Bijstand is de sociale minimumuitkering van de gemeente. WW komt van UWV, bijstand van de gemeente.',
    },
  },
  {
    id: 'werk-09',
    topic: 'werk',
    sourceNote: 'AOW & SVB',
    question: {
      en: 'Who pays the state pension (AOW)?',
      nl: 'Wie betaalt de AOW uit?',
    },
    options: [
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'UWV', nl: 'UWV' },
      { en: 'Your employer', nl: 'Uw werkgever' },
      { en: 'SVB', nl: 'De SVB' },
    ],
    answer: 3,
    explanation: {
      en: 'The state pension (AOW) is paid by SVB. A supplementary pension may come through your employer.',
      nl: 'De AOW wordt uitbetaald door de SVB. Een aanvullend pensioen kan via uw werkgever lopen.',
    },
  },
  {
    id: 'werk-10',
    topic: 'werk',
    sourceNote: 'ZZP / KvK',
    question: {
      en: 'You want to work for yourself as a ZZP worker. Where do you register?',
      nl: 'U wilt als zzp’er voor uzelf werken. Waar schrijft u zich in?',
    },
    options: [
      { en: 'The Chamber of Commerce (KvK)', nl: 'De Kamer van Koophandel (KvK)' },
      { en: 'UWV', nl: 'UWV' },
      { en: 'DUO', nl: 'DUO' },
      { en: 'The municipality', nl: 'De gemeente' },
    ],
    answer: 0,
    explanation: {
      en: 'Self-employed workers register at the KvK and file their own VAT return. They have no automatic right to WW or sick pay.',
      nl: 'Zzp’ers schrijven zich in bij de KvK en doen zelf hun btw-aangifte. Ze hebben geen automatisch recht op WW of doorbetaling bij ziekte.',
    },
  },
] as const satisfies readonly PracticeQuestion<'werk'>[];
