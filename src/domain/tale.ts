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

export interface TaleAudioTrack {
  id: string;
  src: string;
  language: string;
  label: string;
  narrator?: string | null;
  voiceType?: 'human' | 'synthetic';
  credit?: string | null;
  rights?: string | null;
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
  audioTracks?: TaleAudioTrack[];
  /** Legacy field kept while older JSON collections are migrated. */
  audioUrl: string | null;
  coverImage: string | null;
  tags: string[];
}

export function getTaleAudioTracks(tale: Pick<Tale, 'audioTracks' | 'audioUrl' | 'language'>): TaleAudioTrack[] {
  if (tale.audioTracks?.length) return tale.audioTracks;
  if (tale.audioUrl) {
    return [{
      id: 'audio-legacy',
      src: tale.audioUrl,
      language: tale.language,
      label: 'Version audio',
    }];
  }
  return [];
}

export function getTaleCategorySlug(category: string): string {
  return category
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLocaleLowerCase('fr')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
