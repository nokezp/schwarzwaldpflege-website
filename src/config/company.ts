interface CompanyConfig {
  readonly name: string;
  readonly legalName: string | null;
  readonly foundedYear: number | null;
  readonly formerName: string;
  readonly dayCareSince: number;
  readonly tagline: string;
  readonly address: {
    readonly street: string | null;
    readonly postalCode: string | null;
    readonly city: string;
    readonly countryCode: string;
  };
  readonly legal: {
    readonly representative: string | null;
    readonly registrationNumber: string | null;
    readonly registerCourt: string | null;
    readonly vatId: string | null;
  };
}

export const company: CompanyConfig = {
  name: 'Schwarzwaldpflege Offenburg',
  legalName: 'Pflegedienst Schwarzwaldpflege Offenburg GmbH',
  foundedYear: 1991,
  formerName: 'Küderle',
  dayCareSince: 2017,
  tagline: 'Sanfte Pflege für Ihre Liebsten',
  address: {
    street: 'Lehbergstraße 1',
    postalCode: '77656',
    city: 'Offenburg-Zunsweier',
    countryCode: 'DE',
  },
  legal: {
    representative: 'Dominic Hippert',
    registrationNumber: 'HRB 720391',
    registerCourt: 'Freiburg',
    vatId: null,
  },
};
