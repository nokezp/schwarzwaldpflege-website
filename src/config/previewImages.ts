interface PreviewImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

function photo(name: string, alt: string, width: number, height: number): PreviewImage {
  return { src: `/images/preview/${name}.webp`, alt, width, height };
}

// AI-generated symbolic photography and original decorative botanical artwork for the demo.
export const previewImages = {
  'home-care': photo(
    'home-care',
    'Eine Pflegekraft und eine Seniorin im hellen Wohnraum',
    1672,
    941,
  ),
  'spring-botanical': photo('spring-botanical', '', 900, 1200),
  'day-care-coffee': photo(
    'day-care-coffee',
    'Ältere Gäste unterhalten sich bei Kaffee am Tisch',
    1536,
    1024,
  ),
  'care-team': photo(
    'care-team',
    'Eine Gruppe von Pflegekräften in einem Gemeinschaftsraum',
    1672,
    941,
  ),
  'ambulatory-care': photo(
    'ambulatory-care',
    'Eine Pflegekraft im Gespräch mit einem Senior zu Hause',
    1536,
    1024,
  ),
  'day-care-room': photo(
    'day-care-room',
    'Ein heller Gemeinschaftsraum mit älteren Gästen',
    1536,
    940,
  ),
  'day-care-activities': photo(
    'day-care-activities',
    'Gemeinsame Gespräche und Begegnungen am Tisch',
    1350,
    1012,
  ),
  'about-care': photo(
    'about-care',
    'Eine Pflegekraft begleitet eine Seniorin mit Gehstock im Flur',
    1536,
    1024,
  ),
  'company-history': photo(
    'company-history',
    'Eine Pflegekraft und eine Seniorin im Gespräch',
    1672,
    941,
  ),
  'black-forest': photo(
    'black-forest',
    'Ein frühlingshafter Garten vor bewaldeten Hügeln',
    1672,
    941,
  ),
  'careers-team': photo(
    'careers-team',
    'Eine Pflegekraft begleitet einen Senior bei einem Spaziergang',
    1672,
    941,
  ),
  'careers-colleagues': photo(
    'careers-colleagues',
    'Pflegekräfte in einem Gemeinschaftsraum',
    1352,
    941,
  ),
  'care-advice': photo(
    'care-advice',
    'Eine Pflegekraft bespricht Unterlagen mit einem älteren Paar',
    1536,
    1024,
  ),
  'care-team-wide': photo(
    'care-team-wide',
    'Eine Gruppe von Pflegekräften in einem Gemeinschaftsraum',
    1672,
    941,
  ),
} as const;

export type PreviewImageKey = keyof typeof previewImages;

export const homepageImages = {
  hero: { asset: 'home-care', placeholder: 'Persönliche Pflege' },
  dayCare: { asset: 'day-care-coffee', placeholder: 'Tagespflege-Erzählcafé' },
  team: { asset: 'care-team', placeholder: 'Unser Pflegeteam' },
} as const satisfies Record<string, { asset: PreviewImageKey; placeholder: string }>;
