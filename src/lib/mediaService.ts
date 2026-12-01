import { CastMember, EpisodeItem, MediaItem, MediaType, SeasonItem } from '@/types/media';

const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p/w500';

const FALLBACK_COVERS: Record<MediaType, string> = {
  movie:
    'https://images.unsplash.com/photo-1543589077-47d5199647ce?auto=format&fit=crop&w=800&q=80',
  tv:
    'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80',
};

const PLATFORMS_MOVIE = [
  'Netflix',
  'HBO Max',
  'Filmin / Prime',
  'Hallmark+',
  'Disney+',
  'Movistar Plus+',
];

const PLATFORMS_TV = [
  'Netflix',
  'Disney+',
  'Apple TV+',
  'Prime Video',
  'Movistar Plus+',
];

function classifyItem(yearStr: string, rating: number | null, orderIndex: number) {
  const yearNum = parseInt(yearStr, 10);
  const isClassic = !Number.isNaN(yearNum) && yearNum < 2012;
  const isPopular = rating !== null && rating >= 7.2;
  const isRecent =
    orderIndex < 16 || (!Number.isNaN(yearNum) && yearNum >= 2024);
  return { isClassic, isPopular, isRecent };
}

// Carga películas y series navideñas desde TMDb
export async function fetchTmdbChristmasMedia(
  query = '',
  language = 'es-ES'
): Promise<MediaItem[]> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim();
  if (!apiKey) return [];

  const trimmed = query.trim();
  const requests: Promise<Response>[] = [];

  if (trimmed) {
    const enc = encodeURIComponent(trimmed);
    for (let page = 1; page <= 4; page++) {
      requests.push(
        fetch(
          `${TMDB_BASE}/search/movie?api_key=${apiKey}&language=${language}&query=${enc}&page=${page}&include_adult=false`
        )
      );
      requests.push(
        fetch(
          `${TMDB_BASE}/search/tv?api_key=${apiKey}&language=${language}&query=${enc}&page=${page}&include_adult=false`
        )
      );
    }
  } else {
    const terms = ['christmas', 'navidad', 'santa', 'winter', 'holiday', 'xmas'];
    for (const term of terms) {
      const enc = encodeURIComponent(term);
      requests.push(
        fetch(
          `${TMDB_BASE}/search/movie?api_key=${apiKey}&language=${language}&query=${enc}&page=1&include_adult=false`
        )
      );
      requests.push(
        fetch(
          `${TMDB_BASE}/search/tv?api_key=${apiKey}&language=${language}&query=${enc}&page=1&include_adult=false`
        )
      );
    }
    for (let page = 1; page <= 3; page++) {
      requests.push(
        fetch(
          `${TMDB_BASE}/discover/movie?api_key=${apiKey}&language=${language}&with_keywords=207317&sort_by=popularity.desc&page=${page}`
        )
      );
      requests.push(
        fetch(
          `${TMDB_BASE}/discover/tv?api_key=${apiKey}&language=${language}&with_keywords=207317&sort_by=popularity.desc&page=${page}`
        )
      );
    }
  }

  const settled = await Promise.allSettled(requests);
  const moviesMap = new Map<number, MediaItem>();
  const tvMap = new Map<number, MediaItem>();

  for (const res of settled) {
    if (res.status !== 'fulfilled' || !res.value.ok) continue;
    const data = await res.value.json();
    const list = Array.isArray(data.results) ? data.results : [];

    for (const raw of list) {
      if (typeof raw.title === 'string') {
        if (moviesMap.has(raw.id)) continue;
        const releaseDate = raw.release_date || '';
        const year = releaseDate.slice(0, 4) || '—';
        const rating =
          typeof raw.vote_average === 'number' && raw.vote_average > 0
            ? Number(raw.vote_average.toFixed(1))
            : null;
        const flags = classifyItem(year, rating, moviesMap.size);

        moviesMap.set(raw.id, {
          id: `movie-${raw.id}`,
          tmdbId: String(raw.id),
          externalId: String(raw.id),
          mediaType: 'movie',
          title: raw.title || raw.original_title || 'Sin título',
          originalTitle: raw.original_title,
          subtitle: `PELÍCULA · ${year}`,
          tagline:
            raw.original_title && raw.original_title !== raw.title
              ? raw.original_title.toUpperCase()
              : 'ESPECIAL DE NAVIDAD',
          year,
          releaseDate,
          platform: PLATFORMS_MOVIE[Math.abs(raw.id) % PLATFORMS_MOVIE.length],
          genre: 'Navidad · Familia · Comedia',
          isClassic: flags.isClassic,
          isPopular: flags.isPopular,
          isRecent: flags.isRecent,
          source: 'TMDb',
          synopsis: raw.overview || 'Sin sinopsis disponible en este idioma.',
          coverUrl: raw.poster_path
            ? `${TMDB_IMG}${raw.poster_path}`
            : FALLBACK_COVERS.movie,
          rating,
          status: year >= '2026' ? 'Estreno 2026' : 'Disponible',
        });
      } else if (typeof raw.name === 'string') {
        if (tvMap.has(raw.id)) continue;
        const releaseDate = raw.first_air_date || '';
        const year = releaseDate.slice(0, 4) || '—';
        const rating =
          typeof raw.vote_average === 'number' && raw.vote_average > 0
            ? Number(raw.vote_average.toFixed(1))
            : null;
        const flags = classifyItem(year, rating, tvMap.size);

        tvMap.set(raw.id, {
          id: `tv-${raw.id}`,
          tmdbId: String(raw.id),
          externalId: String(raw.id),
          mediaType: 'tv',
          title: raw.name || raw.original_name || 'Sin título',
          originalTitle: raw.original_name,
          subtitle: `SERIE · ${year}`,
          tagline: 'TEMPORADAS Y EPISODIOS DE INVIERNO',
          year,
          releaseDate,
          platform: PLATFORMS_TV[Math.abs(raw.id) % PLATFORMS_TV.length],
          genre: 'Serie · Navidad · Drama',
          isClassic: flags.isClassic,
          isPopular: flags.isPopular,
          isRecent: flags.isRecent,
          source: 'TMDb',
          synopsis: raw.overview || 'Sin sinopsis disponible en este idioma.',
          coverUrl: raw.poster_path
            ? `${TMDB_IMG}${raw.poster_path}`
            : FALLBACK_COVERS.tv,
          rating,
          status: year >= '2026' ? 'Estreno 2026' : 'Disponible',
        });
      }
    }
  }

  const movies = Array.from(moviesMap.values());
  const series = Array.from(tvMap.values());
  const mixed: MediaItem[] = [];
  const limit = Math.max(movies.length, series.length);
  for (let i = 0; i < limit; i++) {
    if (movies[i]) mixed.push(movies[i]);
    if (series[i]) mixed.push(series[i]);
  }
  return mixed;
}

// Carga detalles completos de una serie de TMDb (temporadas, episodios, reparto y duración)
export async function fetchTmdbSeriesDetails(
  tmdbId: string,
  language = 'es-ES'
): Promise<{
  seasons: SeasonItem[];
  cast: CastMember[];
  runtimeMinutes?: number;
  genre?: string;
  network?: string;
  status?: string;
} | null> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim();
  if (!apiKey || !tmdbId) return null;

  try {
    const res = await fetch(
      `${TMDB_BASE}/tv/${tmdbId}?api_key=${apiKey}&language=${language}&append_to_response=credits`
    );
    if (!res.ok) return null;
    const data = await res.json();

    const rawSeasons = Array.isArray(data.seasons)
      ? data.seasons.filter((s: { season_number: number }) => s.season_number > 0)
      : [];

    const seasonPromises = rawSeasons.slice(0, 6).map(
      async (s: {
        season_number: number;
        name: string;
        episode_count: number;
        air_date?: string;
      }): Promise<SeasonItem> => {
        try {
          const epRes = await fetch(
            `${TMDB_BASE}/tv/${tmdbId}/season/${s.season_number}?api_key=${apiKey}&language=${language}`
          );
          if (!epRes.ok) {
            return {
              seasonNumber: s.season_number,
              name: s.name || `Temporada ${s.season_number}`,
              episodeCount: s.episode_count || 0,
              airDate: s.air_date,
              episodes: [],
            };
          }
          const epData = await epRes.json();
          const episodes: EpisodeItem[] = Array.isArray(epData.episodes)
            ? epData.episodes.map(
                (ep: {
                  episode_number: number;
                  name: string;
                  air_date?: string;
                  overview?: string;
                  runtime?: number;
                }) => ({
                  episodeNumber: ep.episode_number,
                  name: ep.name || `Episodio ${ep.episode_number}`,
                  airDate: ep.air_date,
                  overview: ep.overview,
                  runtime: ep.runtime,
                })
              )
            : [];

          return {
            seasonNumber: s.season_number,
            name: s.name || `Temporada ${s.season_number}`,
            episodeCount: episodes.length || s.episode_count || 0,
            airDate: s.air_date,
            episodes,
          };
        } catch {
          return {
            seasonNumber: s.season_number,
            name: s.name || `Temporada ${s.season_number}`,
            episodeCount: s.episode_count || 0,
            airDate: s.air_date,
            episodes: [],
          };
        }
      }
    );

    const seasons = await Promise.all(seasonPromises);

    const cast: CastMember[] = Array.isArray(data.credits?.cast)
      ? data.credits.cast
          .slice(0, 8)
          .map((c: { name: string; character?: string }) => ({
            name: c.name,
            role: c.character || 'Reparto',
          }))
      : [];

    const runtimeMinutes =
      Array.isArray(data.episode_run_time) && data.episode_run_time.length > 0
        ? data.episode_run_time[0]
        : undefined;

    const genre =
      Array.isArray(data.genres) && data.genres.length > 0
        ? data.genres.map((g: { name: string }) => g.name).join(', ')
        : undefined;

    const network =
      Array.isArray(data.networks) && data.networks.length > 0
        ? data.networks[0].name
        : undefined;

    const status =
      data.status === 'Returning Series'
        ? 'En emisión'
        : data.status === 'Ended'
        ? 'Finalizada'
        : undefined;

    return { seasons, cast, runtimeMinutes, genre, network, status };
  } catch {
    return null;
  }
}

export async function fetchAllMistletoeCatalog(query = ''): Promise<{
  items: MediaItem[];
  hasTmdbKey: boolean;
}> {
  const hasTmdbKey = Boolean(import.meta.env.VITE_TMDB_API_KEY?.trim());
  const items = await fetchTmdbChristmasMedia(query);
  return { items, hasTmdbKey };
}
