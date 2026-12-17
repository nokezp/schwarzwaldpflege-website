import { routes } from '../config/navigation.ts';

export interface ServiceSummary {
  readonly slug: string;
  readonly title: string;
  readonly flower: string;
  readonly meaning: string;
  readonly description: string;
  readonly href: string;
  readonly tint: 'green' | 'blue' | 'pink';
  readonly iconPath: string;
}

export const services: readonly ServiceSummary[] = [
  {
    slug: 'pflegeberatung',
    title: 'Beratung',
    flower: 'Gänseblümchen',
    meaning: 'Vertrauen & Treue',
    description:
      'Wir hören Ihnen aufmerksam zu und finden gemeinsam die passende Lösung für Ihre Situation.',
    href: routes.careAdvice,
    tint: 'green',
    iconPath:
      'M12 4.5V7.5M12 12.5V21M7 7l2 1.8M17 7l-2 1.8M5.5 11.5h3M15.5 11.5h3M8.5 15l1.8-2M15.5 15l-1.8-2M14.2 10a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0',
  },
  {
    slug: 'ambulante-pflege',
    title: 'Ambulante Pflege',
    flower: 'Stiefmütterchen',
    meaning: 'Fürsorglichkeit & Kraft',
    description: 'Einfühlsame medizinische und pflegerische Hilfe im eigenen Zuhause.',
    href: routes.ambulatoryCare,
    tint: 'blue',
    iconPath:
      'M12 13v8M12 13c-3 0-5.5-2-5.5-4.5S9 5 12 7c3-2 5.5 0 5.5 2.5S15 13 12 13ZM9 11.5c-1.5 1-2.5 2.5-1.5 4M15 11.5c1.5 1 2.5 2.5 1.5 4',
  },
  {
    slug: 'tagespflege',
    title: 'Tagespflege',
    flower: 'Krokus',
    meaning: 'Lebensfreude & Heiterkeit',
    description:
      'Liebevolle Betreuung außerhalb der eigenen Wohnung mit abwechslungsreichem Alltag und Hol- und Bring-Service.',
    href: routes.dayCare,
    tint: 'pink',
    iconPath:
      'M12 14v7M12 14c-3.5-1-5-4.5-3.5-8.5C10 7 11 9 12 11c1-2 2-4 3.5-5.5C17 9.5 15.5 13 12 14Z',
  },
  {
    slug: 'langzeitbetreuung',
    title: 'Langzeitbetreuung',
    flower: 'Azalee',
    meaning: 'Bescheidenheit & Geduld',
    description:
      'Betreuung im vertrauten Zuhause, abgestimmt auf Ihre persönliche Lebenssituation.',
    href: routes.longTermCare,
    tint: 'green',
    iconPath:
      'M12 13v8M12 13c-2.5 0-4.5-1.8-4.5-4s2-4 4.5-4 4.5 1.8 4.5 4-2 4-4.5 4ZM12 9c0-2 1.5-3.5 3.5-3.5M12 9c0-2-1.5-3.5-3.5-3.5',
  },
  {
    slug: 'alltagsbegleitung',
    title: 'Alltagsbegleitung',
    flower: 'Kirschblüte',
    meaning: 'Freundlichkeit & Sanftmut',
    description:
      'Individuelle Beschäftigung, Spaziergänge, Cafébesuche oder Arztbegleitung – für einen lebendigen Alltag.',
    href: routes.dailySupport,
    tint: 'pink',
    iconPath:
      'M5 19c4-4 8-7 14-11M12 12c0-2.5 1.5-4.5 3.5-5M10 14c-2.5 0-4.5-1.5-5-3.5M17 7a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',
  },
  {
    slug: 'hauswirtschaft',
    title: 'Hauswirtschaft',
    flower: 'Narzisse',
    meaning: 'Respekt & Hinwendung',
    description:
      'Waschen, bügeln, putzen, kochen und Einkäufe erledigen – damit Ihr Alltag wieder leichter wird.',
    href: routes.housekeeping,
    tint: 'blue',
    iconPath:
      'M12 13v8M12 5c-2 0-3.5 1.8-3.5 4s1.5 4 3.5 4 3.5-1.8 3.5-4-1.5-4-3.5-4ZM7.5 8.5c-1.5.5-2.5 2-1.5 3.5M16.5 8.5c1.5.5 2.5 2 1.5 3.5',
  },
];
