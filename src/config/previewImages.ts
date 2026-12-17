interface PreviewImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

function photo(name: string, alt: string, width: number, height: number): PreviewImage {
  return { src: `/images/preview/${name}.webp`, alt, width, height };
}

// User-supplied Stitch reference imagery for the private design preview.
export const previewImages = {
  'home-care': photo('home-care', 'Eine Pflegekraft und eine Seniorin auf einer Veranda', 512, 382),
  'spring-botanical': photo('spring-botanical', '', 382, 512),
  'day-care-coffee': photo('day-care-coffee', 'Gemeinsame Kaffeerunde am Holztisch', 512, 382),
  'care-team': photo('care-team', 'Eine Gruppe von Pflegekräften im Garten', 512, 382),
  'ambulatory-care': photo(
    'ambulatory-care',
    'Eine Pflegekraft unterstützt einen Senior beim Aufstehen',
    512,
    382,
  ),
  'day-care-room': photo(
    'day-care-room',
    'Ein heller Gemeinschaftsraum mit älteren Gästen',
    512,
    382,
  ),
  'day-care-activities': photo(
    'day-care-activities',
    'Seniorinnen und eine Betreuungskraft beim gemeinsamen Backen',
    512,
    382,
  ),
  'about-care': photo('about-care', 'Zwei Pflegekräfte im Gespräch mit einer Seniorin', 512, 382),
  'company-history': photo(
    'company-history',
    'Eine Pflegekraft und eine Seniorin im Gespräch am Holztisch',
    512,
    382,
  ),
  'black-forest': photo('black-forest', 'Weinberge und ein Dorf vor bewaldeten Hügeln', 512, 286),
  'careers-team': photo(
    'careers-team',
    'Drei Pflegekräfte gehen gemeinsam durch einen Ort',
    512,
    382,
  ),
  'careers-colleagues': photo(
    'careers-colleagues',
    'Zwei Pflegekräfte im Gespräch bei einer Tasse Kaffee',
    512,
    382,
  ),
  'care-advice': photo(
    'care-advice',
    'Eine Pflegekraft und eine Seniorin im Gespräch am Holztisch',
    512,
    382,
  ),
  'care-team-wide': photo('care-team-wide', 'Eine Gruppe von Pflegekräften im Garten', 512, 382),
} as const;

export type PreviewImageKey = keyof typeof previewImages;

export const homepageImages = {
  hero: { asset: 'home-care', placeholder: 'Persönliche Pflege' },
  dayCare: { asset: 'day-care-coffee', placeholder: 'Tagespflege-Erzählcafé' },
  team: { asset: 'care-team', placeholder: 'Unser Pflegeteam' },
} as const satisfies Record<string, { asset: PreviewImageKey; placeholder: string }>;
