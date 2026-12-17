interface NavigationItem {
  readonly label: string;
  readonly href: string;
}

export const navigation: readonly NavigationItem[] = [
  { label: 'Startseite', href: '/' },
  { label: 'Leistungen', href: '/leistungen/' },
  { label: 'Tagespflege', href: '/tagespflege/' },
  { label: 'Über uns', href: '/ueber-uns/' },
  { label: 'Karriere', href: '/karriere/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const legalNavigation: readonly NavigationItem[] = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
];
