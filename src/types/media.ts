export type MediaType = 'movie' | 'tv';

export type SecondaryCollectionTab =
  | 'Todo'
  | 'Clásicos'
  | 'Populares'
  | 'Últimos añadidos';

export interface CastMember {
  name: string;
  role: string;
}

export interface EpisodeItem {
  episodeNumber: number;
  name: string;
  airDate?: string;
  overview?: string;
  runtime?: number;
}

export interface SeasonItem {
  seasonNumber: number;
  name: string;
  episodeCount: number;
  airDate?: string;
  episodes?: EpisodeItem[];
}

export interface MediaItem {
  id: string;
  externalId?: string;
  tmdbId?: string;
  mediaType: MediaType;
  title: string;
  originalTitle?: string;
  subtitle: string;
  tagline?: string;
  year: string;
  releaseDate?: string;
  platform: string;
  platformSpain?: string;
  network?: string;
  runtimeMinutes?: number;
  seasonNumber?: number;
  episodeNumber?: number;
  episodeTitle?: string;
  seasons?: SeasonItem[];
  franchise?: string;
  cast?: CastMember[];
  genre: string;
  isClassic: boolean;
  isPopular: boolean;
  isRecent: boolean;
  source: 'TMDb' | 'Manual';
  synopsis: string;
  coverUrl: string;
  rating: number | null;
  status: string;
}

export interface SuggestionItem {
  id: string;
  title: string;
  mediaType: 'Película' | 'Serie';
  notes: string;
  author: string;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  registeredAt: string;
  avatarText: string;
}
