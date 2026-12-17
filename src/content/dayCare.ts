export const dayCareActivities = [
  {
    title: 'Gemeinsame Mahlzeiten',
    icon: 'coffee',
    description: 'Gesellige Kaffeerunden und vertraute Tischrituale.',
  },
  {
    title: 'Gespräche und Begegnungen',
    icon: 'message',
    description: 'Austausch mit Gleichaltrigen und gemeinsames Erinnern.',
  },
  {
    title: 'Kreative Beschäftigung',
    icon: 'leaf',
    description: 'Basteln, singen, spielen, lesen, kochen oder backen.',
  },
  {
    title: 'Bewegung und Aktivität',
    icon: 'activity',
    description: 'Sanfte Bewegung und gemeinsame Aktivitäten.',
  },
  {
    title: 'Entspannung und Ruhe',
    icon: 'heart',
    description: 'Ruhige Rückzugsmomente ganz nach Ihrem Tempo.',
  },
] as const;

export const dayCareBenefits = [
  {
    title: 'Für unsere Gäste',
    items: [
      'Herzliche Gemeinschaft',
      'Förderung von Selbstständigkeit und Lebensfreude',
      'Persönliche Betreuung',
    ],
  },
  {
    title: 'Für Angehörige',
    items: ['Entlastung im Alltag', 'Hol- und Bring-Service', 'Zeit für eigene Bedürfnisse'],
  },
] as const;

export const dayCareGallery = [
  { placeholder: 'Gemeinsame Kaffeerunde', asset: 'day-care-coffee' },
  { placeholder: 'Wohnlicher Tagesraum', asset: 'day-care-room' },
  { placeholder: 'Kreative Beschäftigung', asset: 'day-care-activities' },
] as const;
