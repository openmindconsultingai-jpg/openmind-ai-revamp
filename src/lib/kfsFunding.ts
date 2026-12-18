/** Shared KFS funding facts, paths and rules for the app and the static prerender. */
export const FUNDING_PATH = '/szkolenia-ai-z-dofinansowaniem';
export const FUNDING_CONTACT_PATH = '/contact?temat=dofinansowanie#contact';
export const FUNDING_TOPIC = 'dofinansowanie';

/** KFS ceilings: up to 90% for employers with up to 9 people, up to 70% for larger ones. */
export const KFS_RATE_SMALL = 0.9;
export const KFS_RATE_LARGE = 0.7;

export type CompanySize = 'small' | 'large';

export interface FundingEstimate {
  total: number;
  rate: number;
  funding: number;
  ownContribution: number;
}

const toAmount = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

export function calculateKfsFunding(input: {
  people: number;
  pricePerPerson: number;
  size: CompanySize;
}): FundingEstimate {
  const people = Math.floor(toAmount(input.people));
  const total = Math.round(people * toAmount(input.pricePerPerson) * 100) / 100;
  const rate = input.size === 'small' ? KFS_RATE_SMALL : KFS_RATE_LARGE;
  const funding = Math.round(total * rate * 100) / 100;
  return { total, rate, funding, ownContribution: Math.round((total - funding) * 100) / 100 };
}

/** Training pages that carry the KFS box and the KFS title suffix. */
export const isKfsTrainingSlug = (slug: string): boolean => slug.startsWith('szkolenia-');

export const KFS_TRAINING_BOX = {
  heading: 'To szkolenie można sfinansować nawet w 90% z KFS',
  body: 'Pracodawcy zatrudniający do 9 osób mogą otrzymać do 90% kosztów, więksi do 70%. Wniosek składa pracodawca do powiatowego urzędu pracy. Jesteśmy w Bazie Usług Rozwojowych PARP. O przyznaniu środków decyduje urząd pracy.',
  cta: 'Sprawdź, ile dostaniesz',
} as const;

const KFS_TITLE_SUFFIX = ' - do 90% z KFS | OpenMind';
const KFS_TITLE_MAX = 67;

const KFS_TITLE_OVERRIDES: Record<string, string> = {
  'szkolenia-ai': 'Szkolenia AI dla firm: ChatGPT, Copilot - do 90% z KFS | OpenMind',
  'szkolenia-ai-stacjonarne': 'Szkolenia AI stacjonarne w Twojej firmie - do 90% z KFS | OpenMind',
  'szkolenia-ai-online': 'Szkolenia AI online na żywo dla firm - do 90% z KFS | OpenMind',
  'szkolenia-ai-dla-ksiegowych': 'Szkolenia AI dla księgowych i biur - do 90% z KFS | OpenMind',
  'szkolenia-ai-dla-urzedow': 'Szkolenia AI dla urzędów i administracji - do 90% z KFS | OpenMind',
  'szkolenia-ai-indywidualne': 'Szkolenia AI indywidualne 1:1 i mentoring - do 90% z KFS | OpenMind',
};

/** Adds "do 90% z KFS" before the brand when the title stays near 65 characters. */
export function withKfsTitle(slug: string, title: string): string {
  if (KFS_TITLE_OVERRIDES[slug]) return KFS_TITLE_OVERRIDES[slug];
  const base = title.replace(/\s*\|\s*OpenMind(?: AI)?\s*$/, '').trim();
  const candidates = [base, base.split(/\s+[—–]\s+/)[0].trim()];
  for (const candidate of candidates) {
    const next = `${candidate}${KFS_TITLE_SUFFIX}`;
    if (next.length <= KFS_TITLE_MAX) return next;
  }
  return title;
}

const KFS_DESCRIPTION_SENTENCE = 'Do 90% dofinansowania z KFS, jesteśmy w BUR.';

/** Puts the funding sentence where a search snippet still shows it. */
export function withKfsDescription(description: string): string {
  if (description.includes('KFS')) return description;
  const end = description.search(/[.!?](\s|$)/);
  if (end > 0 && end <= 100) {
    return `${description.slice(0, end + 1)} ${KFS_DESCRIPTION_SENTENCE}${description.slice(end + 1)}`;
  }
  return `${KFS_DESCRIPTION_SENTENCE} ${description}`;
}
