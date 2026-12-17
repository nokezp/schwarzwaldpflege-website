export interface ServiceDetail {
  readonly slug: string;
  readonly headline: string;
  readonly paragraphs: readonly string[];
  readonly features: readonly string[];
}

export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: 'ambulante-pflege',
    headline: 'Sanfte Pflege für Ihre Liebsten in vertrauter Umgebung.',
    paragraphs: [
      'Wir unterstützen Sie direkt zu Hause, damit Sie so selbstbestimmt wie möglich leben können.',
      'Mit Geduld, Ruhe und fachlicher Erfahrung stehen wir Ihnen und Ihren Angehörigen zur Seite.',
    ],
    features: [
      'Hilfe für mehr Alltagserleichterung in den eigenen vier Wänden',
      'Einfühlsame Pflege im vertrauten Umfeld',
      'Mehr Lebensfreude und Sicherheit im Alltag',
      'Entlastung und persönliche Begleitung für Angehörige',
    ],
  },
  {
    slug: 'langzeitbetreuung',
    headline: 'Das eigene Zuhause bleibt ein vertrauter Ort.',
    paragraphs: [
      'Vertraute Räume, Gewohnheiten und persönliche Bedürfnisse stehen im Mittelpunkt der Betreuung.',
      'Wir besprechen mit Ihnen, welche Unterstützung zu Ihrer Situation passt.',
    ],
    features: [
      'Betreuung im vertrauten Zuhause',
      'Abstimmung auf persönliche Bedürfnisse',
      'Begleitung im Alltag',
      'Gemeinsame Beratung mit Angehörigen',
    ],
  },
  {
    slug: 'alltagsbegleitung',
    headline: 'Kleine gemeinsame Momente, die den Alltag bereichern.',
    paragraphs: [
      'Spaziergänge, Gespräche und individuelle Beschäftigung schaffen Raum für schöne Begegnungen.',
      'Wir orientieren uns an Ihren Interessen und Ihrem persönlichen Tempo.',
    ],
    features: [
      'Individuelle Beschäftigung und Gespräche',
      'Spaziergänge und Cafébesuche',
      'Begleitung zu Arztbesuchen',
      'Unterstützung bei alltäglichen Aktivitäten',
    ],
  },
  {
    slug: 'hauswirtschaft',
    headline: 'Ein leichterer Alltag in den eigenen vier Wänden.',
    paragraphs: [
      'Wir unterstützen Sie bei alltäglichen Aufgaben im Haushalt und berücksichtigen Ihre Gewohnheiten.',
      'Gemeinsam besprechen wir, welche Tätigkeiten Ihnen besonders helfen.',
    ],
    features: [
      'Waschen und Bügeln',
      'Reinigung im Haushalt',
      'Kochen',
      'Unterstützung bei Einkäufen',
    ],
  },
];
