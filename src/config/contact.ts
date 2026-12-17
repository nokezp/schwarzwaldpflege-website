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
  phone: null,
  fax: null,
  email: null,
  careersEmail: null,
};
