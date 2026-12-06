import type { PracticeQuestion } from './types';

export const wonenPractice = [
  {
    id: 'wonen-01',
    topic: 'wonen',
    sourceNote: 'Sociale Huurwoning',
    question: {
      en: 'Who rents out social housing (sociale huurwoningen)?',
      nl: 'Wie verhuurt sociale huurwoningen?',
    },
    options: [
      { en: 'Private landlords', nl: 'Particuliere verhuurders' },
      { en: 'Housing associations (woningcorporaties)', nl: 'Woningcorporaties' },
      { en: 'The Tax Authority (Belastingdienst)', nl: 'De Belastingdienst' },
      { en: 'The Huurcommissie', nl: 'De Huurcommissie' },
    ],
    answer: 1,
    explanation: {
      en: 'Social housing is rented out by housing associations. Waiting lists are long, so register early.',
      nl: 'Sociale huurwoningen worden verhuurd door woningcorporaties. De wachtlijsten zijn lang, dus schrijf u vroeg in.',
    },
  },
  {
    id: 'wonen-02',
    topic: 'wonen',
    sourceNote: 'Sociale Huurwoning',
    question: {
      en: 'From what age does your registration time for social housing count?',
      nl: 'Vanaf welke leeftijd telt uw inschrijfduur voor een sociale huurwoning?',
    },
    options: [
      { en: '16', nl: '16' },
      { en: '21', nl: '21' },
      { en: '18', nl: '18' },
      { en: '25', nl: '25' },
    ],
    answer: 2,
    explanation: {
      en: 'Registration time counts from age 18. Waiting lists are long, so it helps to register early.',
      nl: 'De inschrijfduur telt vanaf 18 jaar. De wachtlijsten zijn lang, dus vroeg inschrijven helpt.',
    },
  },
  {
    id: 'wonen-03',
    topic: 'wonen',
    sourceNote: 'Vrije Sector Huur',
    question: {
      en: 'You rent from a private landlord in the private sector (vrije sector). Can you get rent allowance?',
      nl: 'U huurt in de vrije sector van een particuliere verhuurder. Kunt u huurtoeslag krijgen?',
    },
    options: [
      { en: 'Yes, always', nl: 'Ja, altijd' },
      { en: 'Only in the first year', nl: 'Alleen het eerste jaar' },
      { en: 'No, there is no rent allowance', nl: 'Nee, er is geen huurtoeslag' },
    ],
    answer: 2,
    explanation: {
      en: 'Private-sector rent is above the rent price ceiling. There is no rent allowance for it.',
      nl: 'Vrije sector huur ligt boven de huurprijsgrens. Daarvoor is er geen huurtoeslag.',
    },
  },
  {
    id: 'wonen-04',
    topic: 'wonen',
    sourceNote: 'Huurtoeslag',
    question: {
      en: 'Where do you apply for rent allowance (huurtoeslag)?',
      nl: 'Waar vraagt u huurtoeslag aan?',
    },
    options: [
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'Your housing association', nl: 'Uw woningcorporatie' },
      { en: 'The Huurcommissie', nl: 'De Huurcommissie' },
      { en: 'The Tax Authority (Belastingdienst)', nl: 'De Belastingdienst' },
    ],
    answer: 3,
    explanation: {
      en: 'Rent allowance comes from the Tax Authority (Toeslagen), not from the municipality or the housing association.',
      nl: 'Huurtoeslag komt van de Belastingdienst (Toeslagen), niet van de gemeente of de woningcorporatie.',
    },
  },
  {
    id: 'wonen-05',
    topic: 'wonen',
    sourceNote: 'Huurcontract',
    question: {
      en: 'How much is the deposit (borg) for a rental home usually?',
      nl: 'Hoe hoog is de borg voor een huurwoning meestal?',
    },
    options: [
      { en: '1 to 2 months of bare rent', nl: '1 tot 2 maanden kale huur' },
      { en: '6 months of rent', nl: '6 maanden huur' },
      { en: 'One week of rent', nl: 'Een week huur' },
    ],
    answer: 0,
    explanation: {
      en: 'The deposit is usually 1 to 2 months of bare rent. The rental contract is in writing.',
      nl: 'De borg is meestal 1 tot 2 maanden kale huur. Het huurcontract is schriftelijk.',
    },
  },
  {
    id: 'wonen-06',
    topic: 'wonen',
    sourceNote: 'Kale huur & servicekosten',
    question: {
      en: 'What is bare rent (kale huur)?',
      nl: 'Wat is kale huur?',
    },
    options: [
      {
        en: 'Rent including gas, water and electricity',
        nl: 'Huur inclusief gas, water en elektra',
      },
      {
        en: 'Rent only, without utilities and service charges',
        nl: 'Alleen de huur, zonder gas, water, elektra en servicekosten',
      },
      { en: 'The deposit you pay at the start', nl: 'De borg die u aan het begin betaalt' },
    ],
    answer: 1,
    explanation: {
      en: 'Bare rent is the rent only. Gas, water, electricity and service charges are not included. Service charges are listed separately.',
      nl: 'Kale huur is alleen de huur. Gas, water, elektra en servicekosten zitten er niet in. Servicekosten staan apart op de factuur.',
    },
  },
  {
    id: 'wonen-07',
    topic: 'wonen',
    sourceNote: 'Huurcommissie',
    question: {
      en: 'You have a dispute with your landlord. What do you do first?',
      nl: 'U heeft een conflict met uw verhuurder. Wat doet u eerst?',
    },
    options: [
      { en: 'Go to the Huurcommissie right away', nl: 'Direct naar de Huurcommissie' },
      { en: 'Stop paying rent', nl: 'Stoppen met huur betalen' },
      { en: 'Complain to the landlord in writing', nl: 'Schriftelijk klagen bij de verhuurder' },
      { en: 'Call the police', nl: 'De politie bellen' },
    ],
    answer: 2,
    explanation: {
      en: 'First complain in writing to the landlord. If it is not solved, the independent Huurcommissie handles the dispute.',
      nl: 'Klaag eerst schriftelijk bij de verhuurder. Is het niet opgelost, dan behandelt de onafhankelijke Huurcommissie het geschil.',
    },
  },
  {
    id: 'wonen-08',
    topic: 'wonen',
    sourceNote: 'Huurverhoging & onderverhuur',
    question: {
      en: 'You want to sublet your rental home. What do you almost always need?',
      nl: 'U wilt uw huurwoning onderverhuren. Wat heeft u bijna altijd nodig?',
    },
    options: [
      {
        en: 'Written permission from the landlord',
        nl: 'Schriftelijke toestemming van de verhuurder',
      },
      { en: 'Nothing, it is always allowed', nl: 'Niets, het mag altijd' },
      { en: 'Permission from your neighbours', nl: 'Toestemming van de buren' },
    ],
    answer: 0,
    explanation: {
      en: 'Subletting almost always needs written permission from the landlord.',
      nl: 'Voor onderverhuur is bijna altijd schriftelijke toestemming van de verhuurder nodig.',
    },
  },
  {
    id: 'wonen-09',
    topic: 'wonen',
    sourceNote: 'Onderhoud huurwoning',
    question: {
      en: 'The central heating boiler (CV-ketel) in your rental home breaks. Who has to repair it?',
      nl: 'De CV-ketel in uw huurwoning gaat kapot. Wie moet die repareren?',
    },
    options: [
      { en: 'You, the tenant', nl: 'U, de huurder' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'The landlord', nl: 'De verhuurder' },
    ],
    answer: 2,
    explanation: {
      en: 'Major maintenance such as the boiler or the roof is for the landlord. Minor maintenance such as light bulbs is for the tenant.',
      nl: 'Groot onderhoud zoals de CV of het dak is voor de verhuurder. Klein onderhoud zoals lampen is voor de huurder.',
    },
  },
  {
    id: 'wonen-10',
    topic: 'wonen',
    sourceNote: 'Kopen: hypotheek & notaris',
    question: {
      en: 'You buy a house. Who draws up the deed and registers it in the Land Registry (Kadaster)?',
      nl: 'U koopt een huis. Wie stelt de akte op en registreert die in het Kadaster?',
    },
    options: [
      { en: 'The bank', nl: 'De bank' },
      { en: 'The notary (notaris)', nl: 'De notaris' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'The VvE', nl: 'De VvE' },
    ],
    answer: 1,
    explanation: {
      en: 'You usually get a mortgage from a bank. The notary draws up the deed and registers it in the Kadaster.',
      nl: 'De hypotheek komt meestal van een bank. De notaris stelt de akte op en registreert die in het Kadaster.',
    },
  },
] as const satisfies readonly PracticeQuestion<'wonen'>[];
