interface PhoneContact {
  readonly display: string;
  readonly international: string;
}

interface ContactConfig {
  readonly phone: PhoneContact | null;
  readonly fax: string | null;
  readonly email: string | null;
  readonly careersEmail: string | null;
}

export const contact: ContactConfig = {
  phone: {
    display: '07 81 – 7 34 64',
    international: '+4978173464',
  },
  fax: '0781 75688',
  email: 'info@schwarzwaldpflege-offenburg.de',
  careersEmail: null,
};
