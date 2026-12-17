interface CompanyConfig {
  readonly name: string;
  readonly legalName: string | null;
  readonly foundedYear: number | null;
  readonly address: {
    readonly street: string | null;
    readonly postalCode: string | null;
    readonly city: string;
    readonly countryCode: string;
  };
  readonly legal: {
    readonly representative: string | null;
    readonly registrationNumber: string | null;
    readonly vatId: string | null;
  };
}

export const company: CompanyConfig = {
  name: 'Schwarzwaldpflege Offenburg',
  legalName: null,
  foundedYear: null,
  address: {
    street: null,
    postalCode: null,
    city: 'Offenburg',
    countryCode: 'DE',
  },
  legal: {
    representative: null,
    registrationNumber: null,
    vatId: null,
  },
};
