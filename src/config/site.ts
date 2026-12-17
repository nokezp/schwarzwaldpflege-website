import { company } from './company';

interface SiteConfig {
  readonly name: string;
  readonly locale: string;
  readonly productionUrl: string;
  readonly defaultDescription: string | null;
}

export const site: SiteConfig = {
  name: company.name,
  locale: 'de-DE',
  productionUrl: 'https://www.schwarzwaldpflege-offenburg.de/',
  defaultDescription: null,
};
