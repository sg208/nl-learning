import { KNM_FACTS } from '../knm-facts';
import type { PracticeQuestion } from './types';

export const gezondheidPractice = [
  {
    id: 'gezondheid-01',
    topic: 'gezondheid',
    sourceNote: 'Huisarts',
    question: {
      en: 'You have a health complaint that is not urgent. Who do you contact first?',
      nl: 'U heeft een klacht die niet spoedeisend is. Met wie neemt u eerst contact op?',
    },
    options: [
      { en: 'The hospital emergency department', nl: 'De spoedeisende hulp van het ziekenhuis' },
      { en: 'Your GP (huisarts)', nl: 'Uw huisarts' },
      { en: 'The pharmacy', nl: 'De apotheek' },
      { en: 'The number 112', nl: 'Het nummer 112' },
    ],
    answer: 1,
    explanation: {
      en: 'The GP is the first contact for complaints that are not urgent. The GP refers you to a specialist when needed.',
      nl: 'De huisarts is het eerste contact bij klachten die niet spoedeisend zijn. De huisarts verwijst u door naar een specialist als dat nodig is.',
    },
  },
  {
    id: 'gezondheid-02',
    topic: 'gezondheid',
    sourceNote: '112 vs 113 vs Huisarts',
    question: {
      en: 'When do you call 112?',
      nl: 'Wanneer belt u 112?',
    },
    options: [
      { en: 'When you have a high fever', nl: 'Als u hoge koorts heeft' },
      { en: 'When you have a headache', nl: 'Als u hoofdpijn heeft' },
      { en: 'When someone is in danger of dying', nl: 'Als iemand in levensgevaar is' },
      { en: 'To make a GP appointment', nl: 'Om een afspraak bij de huisarts te maken' },
    ],
    answer: 2,
    explanation: {
      en: '112 is only for life-threatening emergencies. Fever or a headache is not a reason to call 112.',
      nl: '112 is alleen voor levensgevaar. Koorts of hoofdpijn is geen reden om 112 te bellen.',
    },
  },
  {
    id: 'gezondheid-03',
    topic: 'gezondheid',
    sourceNote: '112 vs 113 vs Huisarts',
    question: {
      en: 'You need urgent care in the evening, but it is not life-threatening. Where do you go?',
      nl: 'U heeft ’s avonds dringend zorg nodig, maar het is geen levensgevaar. Waar gaat u heen?',
    },
    options: [
      { en: 'The out-of-hours GP service (huisartsenpost)', nl: 'De huisartsenpost (HAP)' },
      { en: 'The number 112', nl: 'Het nummer 112' },
      { en: 'The consultatiebureau', nl: 'Het consultatiebureau' },
      { en: 'The drugstore (drogist)', nl: 'De drogist' },
    ],
    answer: 0,
    explanation: {
      en: 'The huisartsenpost (HAP) is for urgent care outside office hours. You do not call 112 for this.',
      nl: 'De huisartsenpost (HAP) is voor spoed buiten kantooruren. Daarvoor belt u geen 112.',
    },
  },
  {
    id: 'gezondheid-04',
    topic: 'gezondheid',
    sourceNote: 'Zorgverzekering',
    question: {
      en: 'Do you have to take out basic health insurance (basisverzekering)?',
      nl: 'Moet u een basisverzekering voor zorg afsluiten?',
    },
    options: [
      { en: 'No, it is optional', nl: 'Nee, dat is vrijwillig' },
      { en: 'Only if you have a job', nl: 'Alleen als u werk heeft' },
      { en: 'Only for children', nl: 'Alleen voor kinderen' },
      { en: 'Yes, it is required by law', nl: 'Ja, dat is wettelijk verplicht' },
    ],
    answer: 3,
    explanation: {
      en: 'Basic health insurance is required by law in the Netherlands.',
      nl: 'De basisverzekering is in Nederland wettelijk verplicht.',
    },
  },
  {
    id: 'gezondheid-05',
    topic: 'gezondheid',
    sourceNote: 'Zorgverzekering',
    question: {
      en: `How much is the yearly deductible (eigen risico) in ${KNM_FACTS.year}?`,
      nl: `Hoe hoog is het eigen risico in ${KNM_FACTS.year}?`,
    },
    options: [
      { en: '€ 100', nl: '€ 100' },
      { en: KNM_FACTS.eigenRisicoFormatted, nl: KNM_FACTS.eigenRisicoFormatted },
      { en: '€ 885', nl: '€ 885' },
      { en: 'Nothing, there is no deductible', nl: 'Niets, er is geen eigen risico' },
    ],
    answer: 1,
    explanation: {
      en: `The eigen risico is ${KNM_FACTS.eigenRisicoFormatted} in ${KNM_FACTS.year}. GP visits and the child health clinic do not count toward it.`,
      nl: `Het eigen risico is ${KNM_FACTS.eigenRisicoFormatted} in ${KNM_FACTS.year}. De huisarts en het consultatiebureau vallen er niet onder.`,
    },
  },
  {
    id: 'gezondheid-06',
    topic: 'gezondheid',
    sourceNote: 'Zorgverzekering',
    question: {
      en: 'You have a low income. Who pays the healthcare allowance (zorgtoeslag)?',
      nl: 'U heeft een laag inkomen. Wie betaalt de zorgtoeslag?',
    },
    options: [
      { en: 'Your health insurer', nl: 'Uw zorgverzekeraar' },
      { en: 'The municipality', nl: 'De gemeente' },
      { en: 'The Tax Authority (Belastingdienst)', nl: 'De Belastingdienst' },
      { en: 'Your GP', nl: 'Uw huisarts' },
    ],
    answer: 2,
    explanation: {
      en: 'Zorgtoeslag for lower incomes comes from the Tax Authority (Belastingdienst).',
      nl: 'Zorgtoeslag voor lagere inkomens komt van de Belastingdienst.',
    },
  },
  {
    id: 'gezondheid-07',
    topic: 'gezondheid',
    sourceNote: 'Apotheek',
    question: {
      en: 'Your doctor gives you a prescription. Where do you get the medicine?',
      nl: 'U krijgt een recept van de dokter. Waar haalt u het medicijn?',
    },
    options: [
      { en: 'At the pharmacy (apotheek)', nl: 'Bij de apotheek' },
      { en: 'At the drugstore (drogist)', nl: 'Bij de drogist' },
      { en: 'At the consultatiebureau', nl: 'Bij het consultatiebureau' },
      { en: 'At the municipality', nl: 'Bij de gemeente' },
    ],
    answer: 0,
    explanation: {
      en: 'Prescription medicines are only available at the pharmacy. The pharmacist also checks how medicines work together.',
      nl: 'Receptmedicijnen krijgt u alleen bij de apotheek. De apotheker controleert ook of medicijnen goed samengaan.',
    },
  },
  {
    id: 'gezondheid-08',
    topic: 'gezondheid',
    sourceNote: 'Tandarts',
    question: {
      en: 'You are an adult and want your dental care covered. What do you need?',
      nl: 'U bent volwassen en wilt dat de tandarts vergoed wordt. Wat heeft u nodig?',
    },
    options: [
      { en: 'Nothing, it is in the basic package', nl: 'Niets, het zit in het basispakket' },
      { en: 'Supplementary insurance', nl: 'Een aanvullende verzekering' },
      { en: 'A letter from the municipality', nl: 'Een brief van de gemeente' },
    ],
    answer: 1,
    explanation: {
      en: 'For children under 18, dental care is in the basic package. Adults need supplementary insurance.',
      nl: 'Voor kinderen tot 18 jaar zit de tandarts in het basispakket. Volwassenen hebben een aanvullende verzekering nodig.',
    },
  },
  {
    id: 'gezondheid-09',
    topic: 'gezondheid',
    sourceNote: 'Consultatiebureau',
    question: {
      en: 'What does the consultatiebureau offer?',
      nl: 'Wat biedt het consultatiebureau?',
    },
    options: [
      { en: 'Dental care for adults', nl: 'Tandartszorg voor volwassenen' },
      { en: 'Prescription medicines', nl: 'Receptmedicijnen' },
      { en: 'Help with your rent', nl: 'Hulp bij uw huur' },
      {
        en: 'Free check-ups and vaccinations for children aged 0 to 4',
        nl: 'Gratis controles en vaccinaties voor kinderen van 0 tot 4 jaar',
      },
    ],
    answer: 3,
    explanation: {
      en: 'The consultatiebureau gives free check-ups and vaccinations to children aged 0 to 4. It is not compulsory, but it is strongly recommended.',
      nl: 'Het consultatiebureau geeft gratis controles en vaccinaties aan kinderen van 0 tot 4 jaar. Het is niet verplicht, maar wel sterk aangeraden.',
    },
  },
  {
    id: 'gezondheid-10',
    topic: 'gezondheid',
    sourceNote: 'Mentale gezondheid (GGZ)',
    question: {
      en: 'You have mental health complaints. Who do you go to first?',
      nl: 'U heeft psychische klachten. Naar wie gaat u eerst?',
    },
    options: [
      { en: 'The pharmacy', nl: 'De apotheek' },
      { en: 'Your GP (huisarts)', nl: 'Uw huisarts' },
      { en: 'The municipality', nl: 'De gemeente' },
    ],
    answer: 1,
    explanation: {
      en: 'For mental health complaints you go to your GP first. The GP can refer you to the GGZ or to a practice nurse (POH-GGZ).',
      nl: 'Bij psychische klachten gaat u eerst naar de huisarts. De huisarts kan u doorverwijzen naar de GGZ of de POH-GGZ.',
    },
  },
] as const satisfies readonly PracticeQuestion<'gezondheid'>[];
