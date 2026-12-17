import { routes } from '../config/navigation.ts';

export interface JobProfile {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly qualification: string;
  readonly workScope: string | null;
}

export const employerBenefits = [
  {
    title: 'Unbefristete Arbeitsverträge',
    description: 'Eine langfristige berufliche Perspektive in einem regionalen Pflegeunternehmen.',
  },
  {
    title: 'Dienstwagen – auch zur privaten Nutzung',
    description: 'Ein Dienstfahrzeug, nach Vereinbarung auch für private Fahrten.',
  },
  {
    title: 'Fort- und Weiterbildungen',
    description: 'Möglichkeiten, deine fachlichen und persönlichen Fähigkeiten weiterzuentwickeln.',
  },
  {
    title: 'Betriebliche Altersvorsorge',
    description: 'Zusätzliche Unterstützung für deine Zukunft.',
  },
  {
    title: 'Wertschätzung und Teamkultur',
    description: 'Ein respektvolles Miteinander und gemeinsame Mitarbeiterevents.',
  },
] as const;

// These profiles are advertised on the existing site; current availability is unconfirmed.
export const jobProfiles: readonly JobProfile[] = [
  {
    slug: 'pflegefachkraft',
    title: 'Pflegefachkraft (m/w/d) – 1- oder 3-jährig examiniert',
    description:
      'Begleite pflegebedürftige Menschen im Raum Offenburg in ihrem vertrauten Zuhause.',
    qualification: '1- oder 3-jährige examinierte Ausbildung laut bestehender Ausschreibung.',
    workScope: null,
  },
  {
    slug: 'hauswirtschaftskraft',
    title: 'Hauswirtschaftskraft (m/w/d)',
    description: 'Unterstütze Menschen bei alltäglichen Aufgaben im Haushalt und beim Einkauf.',
    qualification: 'Die konkreten Anforderungen klären wir im persönlichen Gespräch.',
    workScope: 'Aushilfe oder bis zu 75 % laut bestehender Ausschreibung',
  },
];

export function jobPath(slug: string): string {
  return `${routes.careers}${slug}/`;
}
