interface PreviewImage {
  readonly src?: string;
  readonly alt: string;
  readonly placeholder: string;
}

interface HomepageImages {
  readonly hero: PreviewImage;
  readonly dayCare: PreviewImage;
  readonly team: PreviewImage;
}

// Approved local photography will replace these empty preview slots.
export const homepageImages: HomepageImages = {
  hero: { alt: '', placeholder: 'Persönliche Pflege' },
  dayCare: { alt: '', placeholder: 'Tagespflege-Erzählcafé' },
  team: { alt: '', placeholder: 'Unser Pflegeteam' },
};
