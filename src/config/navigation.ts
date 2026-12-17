interface NavigationItem {
  readonly label: string;
  readonly href: string;
}

export const routes = {
  home: '/',
  services: '/leistungen/',
  dayCare: '/tagespflege/',
  about: '/ueber-uns/',
  careers: '/karriere/',
  contact: '/kontakt/',
  imprint: '/impressum/',
  privacy: '/datenschutz/',
} as const;

export const navigation: readonly NavigationItem[] = [
  { label: 'Startseite', href: routes.home },
  { label: 'Leistungen', href: routes.services },
  { label: 'Tagespflege', href: routes.dayCare },
  { label: 'Über uns', href: routes.about },
  { label: 'Karriere', href: routes.careers },
  { label: 'Kontakt', href: routes.contact },
];

export const legalNavigation: readonly NavigationItem[] = [
  { label: 'Impressum', href: routes.imprint },
  { label: 'Datenschutz', href: routes.privacy },
];
