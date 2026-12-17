interface PreviewImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

function photo(name: string, alt: string, width: number, height: number): PreviewImage {
  return { src: `/images/preview/${name}.webp`, alt, width, height };
}

// Symbolic preview imagery extracted from the user-supplied Stitch reference screenshots.
export const previewImages = {
  'home-care': photo('home-care', 'Eine Pflegekraft und eine Seniorin auf einer Veranda', 466, 231),
  'spring-botanical': photo('spring-botanical', '', 129, 175),
  'day-care-coffee': photo('day-care-coffee', 'Gemeinsame Kaffeerunde am Holztisch', 259, 189),
  'care-team': photo('care-team', 'Eine Gruppe von Pflegekräften im Garten', 368, 271),
  'ambulatory-care': photo('ambulatory-care', 'Eine Pflegekraft unterstützt einen Senior', 441, 325),
  'day-care-room': photo('day-care-room', 'Ein heller gemeinschaftlicher Tagesraum', 247, 182),
  'day-care-activities': photo('day-care-activities', 'Gemeinsames kreatives Gestalten', 198, 144),
  'about-care': photo('about-care', 'Pflegekräfte im Gespräch mit einer Seniorin', 251, 184),
  'company-history': photo('company-history', 'Zwei Menschen im Gespräch am Holztisch', 201, 146),
  'black-forest': photo('black-forest', 'Hügel und Weinberge im Frühling', 301, 161),
  'careers-team': photo('careers-team', 'Drei Pflegekräfte gehen gemeinsam durch einen Ort', 287, 210),
  'careers-colleagues': photo('careers-colleagues', 'Zwei Kolleginnen im Gespräch', 231, 169),
  'care-advice': photo('care-advice', 'Ein persönliches Beratungsgespräch am Tisch', 306, 226),
  'care-team-wide': photo('care-team-wide', 'Eine Gruppe von Pflegekräften im Garten', 549, 235),
} as const;

export type PreviewImageKey = keyof typeof previewImages;

export const homepageImages = {
  hero: { asset: 'home-care', placeholder: 'Persönliche Pflege' },
  dayCare: { asset: 'day-care-coffee', placeholder: 'Tagespflege-Erzählcafé' },
  team: { asset: 'care-team', placeholder: 'Unser Pflegeteam' },
} as const satisfies Record<string, { asset: PreviewImageKey; placeholder: string }>;
