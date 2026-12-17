export const iconPaths = {
  check: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z', 'm7 12 3 3 7-7'],
  heart: ['M12 21 3.5 12.5a5 5 0 0 1 7-7L12 7l1.5-1.5a5 5 0 0 1 7 7Z'],
  shield: ['M12 22S3 18 3 8V5l9-3 9 3v3c0 10-9 14-9 14Z', 'm8 12 3 3 5-6'],
  leaf: ['M5 19C3 8 11 4 21 3c-1 10-5 18-16 16Z', 'm3 21 13-13'],
  coffee: [
    'M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z',
    'M17 9h2a3 3 0 1 1 0 6h-2M3 22h18M8 3v2M12 3v2',
  ],
  message: ['M3 4h18v13H9l-6 4Z'],
  activity: ['M2 12h5l3-7 4 14 3-7h5'],
  arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
  phone: [
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 2.1L7.7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.6l2.8.5a2 2 0 0 1 2.1 2.4Z',
  ],
  mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  calendar: ['M3 5h18v16H3z', 'M7 3v4M17 3v4M3 10h18', 'm8 15 3 3 5-5'],
  pin: ['M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z', 'M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],
  briefcase: ['M3 7h18v14H3z', 'M8 7V3h8v4', 'M3 13h18M10 13v2h4v-2'],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
    'M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  ],
  home: ['m3 10 9-7 9 7v11H3Z', 'M9 21v-7h6v7'],
  clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z', 'M12 6v6l4 2'],
} as const;

export type IconName = keyof typeof iconPaths;

export function resolveButtonIcon(href?: string): IconName | undefined {
  if (!href) {
    return undefined;
  }

  if (href.startsWith('tel:')) {
    return 'phone';
  }

  if (href.startsWith('mailto:')) {
    return 'mail';
  }

  if (href.startsWith('https://www.openstreetmap.org/')) {
    return 'pin';
  }

  if (href === '/') {
    return 'home';
  }

  return 'arrow';
}
