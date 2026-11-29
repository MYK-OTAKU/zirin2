export const TALE_CATEGORIES = [
  "L'acceptation de soi et l'utilité de chacun",
  "L'honnêteté récompensée",
  'La confiance en soi et le courage',
  'La coopération',
  'La dignité du travail',
] as const;

export type TaleCategory = (typeof TALE_CATEGORIES)[number];

export interface TaleChapter {
  title: string;
  text: string;
}

export interface Tale {
  id: string;
  title: string;
  slug: string;
  origin: {
    country: string | null;
    culture: string | null;
    status: string;
    source: string | null;
    note: string;
  };
  type: string;
  ageRange: string;
  category: TaleCategory;
  summary: string;
  content: {
    introduction: string;
    chapters: TaleChapter[];
    conclusion: string;
  };
  moral: string;
  readingTime: number;
  language: string;
  audioUrl: string | null;
  coverImage: string | null;
  tags: string[];
}

export function getTaleCategorySlug(category: string): string {
  return category
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
