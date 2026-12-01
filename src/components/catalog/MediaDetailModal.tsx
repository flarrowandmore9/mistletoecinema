import React, { useEffect, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Layers, Info, Pencil, Star, X } from 'lucide-react';
import { CastMember, MediaItem, SeasonItem } from '@/types/media';
import { fetchTmdbSeriesDetails } from '@/lib/mediaService';

interface MediaDetailModalProps {
  item: MediaItem | null;
  darkMode: boolean;
  isSaved: boolean;
  isAdmin: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onEditItem: (item: MediaItem) => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  item,
  darkMode,
  isSaved,
  isAdmin,
  onClose,
  onToggleSave,
  onEditItem,
}) => {
  const [selectedFolder, setSelectedFolder] = useState('Navidad en casa');
  const [activeSubTab, setActiveSubTab] = useState<'info' | 'seasons'>('info');
  const [seasons, setSeasons] = useState<SeasonItem[]>([]);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [runtime, setRuntime] = useState<number | undefined>(undefined);
  const [extraGenre, setExtraGenre] = useState<string | undefined>(undefined);
  const [extraNetwork, setExtraNetwork] = useState<string | undefined>(undefined);
  const [expandedSeason, setExpandedSeason] = useState<number>(1);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (!item) return;
    setActiveSubTab('info');
    setSeasons(item.seasons || []);
    setCast(item.cast || []);
    setRuntime(item.runtimeMinutes);
    setExtraGenre(item.genre);
    setExtraNetwork(item.network);
    setExpandedSeason(1);

    if (item.mediaType === 'tv' && (item.tmdbId || item.externalId)) {
      const id = item.tmdbId || item.externalId || '';
      setLoadingDetails(true);
      fetchTmdbSeriesDetails(id)
        .then((details) => {
          if (!details) return;
          if (details.seasons.length > 0) setSeasons(details.seasons);
          if (details.cast.length > 0) setCast(details.cast);
          if (details.runtimeMinutes) setRuntime(details.runtimeMinutes);
          if (details.genre) setExtraGenre(details.genre);
          if (details.network) setExtraNetwork(details.network);
        })
        .finally(() => setLoadingDetails(false));
    }
  }, [item]);

  if (!item) return null;

  const isTv = item.mediaType === 'tv';

  const typeLabel = isTv ? 'Serie' : 'Película';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl rounded-3xl border overflow-hidden shadow-2xl max-h-[92vh] flex flex-col ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E] text-[#EFECE6]'
            : 'bg-white border-[#E9E2D5] text-[#1E2923]'
        }`}
      >
        {/* Cabecera superior */}
        <div
          className={`flex items-center justify-between px-5 sm:px-7 py-4 border-b ${
            darkMode ? 'border-[#27362E]' : 'border-[#EFE8DA]'
          }`}
        >
          <span className="text-xs sm:text-sm font-bold truncate pr-4">
            {item.title}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Carátula izquierda */}
            <div className="md:col-span-4">
              <img
                src={item.coverUrl}
                alt={item.title}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';
                }}
                className="w-full aspect-[2/3] rounded-2xl object-cover shadow-md bg-[#123B2B]"
              />
            </div>

            {/* Datos principales derecha */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-serif-title text-2xl sm:text-3xl font-bold">
                  {item.title}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  {item.status || 'Disponible'}
                </span>
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="font-semibold">Estreno:</strong>{' '}
                  {item.releaseDate || item.year || '—'} ·{' '}
                  <strong className="font-semibold">Emisión:</strong>{' '}
                  {extraNetwork || item.platform || '—'}
                  {runtime ? ` · Duración Media: ${runtime} min` : ''}
                </p>
                <p>
                  <strong className="font-semibold">Género:</strong>{' '}
                  {extraGenre || item.genre || '—'} ·{' '}
                  <strong className="font-semibold">Formato:</strong> {typeLabel}
                  {item.franchise ? ` · Especial: ${item.franchise}` : ''}
                </p>
              </div>

              {/* Cajas de disponibilidad / editorial */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div
                  className={`rounded-xl border px-4 py-2.5 text-xs ${
                    darkMode
                      ? 'bg-[#111814] border-[#27362E]'
                      : 'bg-[#FAF8F4] border-[#ECE6DA]'
                  }`}
                >
                  <span className="text-slate-500 dark:text-slate-400">Disponible en: </span>
                  <strong className="font-bold">
                    {item.platform || 'Sin datos'}
                  </strong>
                </div>
                <div
                  className={`rounded-xl border px-4 py-2.5 text-xs ${
                    darkMode
                      ? 'bg-[#111814] border-[#27362E]'
                      : 'bg-[#FAF8F4] border-[#ECE6DA]'
                  }`}
                >
                  <span className="text-slate-500 dark:text-slate-400">Ver en España: </span>
                  <strong className="font-bold">
                    {item.platformSpain || item.platform || 'Sin datos'}
                  </strong>
                </div>
              </div>

              {/* Barra de acciones */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                    isSaved
                      ? 'bg-[#184E3A] border-[#184E3A] text-white'
                      : darkMode
                      ? 'border-[#27362E] hover:bg-white/5'
                      : 'border-[#E4DDD0] hover:bg-[#F9F6F0]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isSaved ? 'En mi lista' : 'Añadir a lista'}</span>
                </button>

                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Lista</span>
                  <select
                    value={selectedFolder}
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${
                      darkMode
                        ? 'bg-[#111814] border-[#27362E]'
                        : 'bg-white border-[#E4DDD0]'
                    }`}
                  >
                    <option value="Navidad en casa">Navidad en casa</option>
                    <option value="Para ver en familia">Para ver en familia</option>
                    <option value="Clásicos pendientes">Clásicos pendientes</option>
                  </select>
                </div>

                {item.rating !== null && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {item.rating}
                  </span>
                )}

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onEditItem(item);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                      darkMode
                        ? 'border-[#27362E] hover:bg-white/10 text-amber-300'
                        : 'border-[#E4DDD0] hover:bg-[#F3EDE2] text-[#1E2923]'
                    }`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Pestañas Información / Temporadas (en series como Foto 1) */}
          {isTv && (
            <div className="flex items-center gap-4 border-b border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActiveSubTab('info')}
                className={`inline-flex items-center gap-1.5 pb-2.5 text-xs font-bold border-b-2 transition-colors ${
                  activeSubTab === 'info'
                    ? 'border-[#1E2923] dark:border-white text-[#1E2923] dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <Info className="w-3.5 h-3.5" />
                <span>Información</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSubTab('seasons')}
                className={`inline-flex items-center gap-1.5 pb-2.5 text-xs font-bold border-b-2 transition-colors ${
                  activeSubTab === 'seasons'
                    ? 'border-[#1E2923] dark:border-white text-[#1E2923] dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>
                  Temporadas {seasons.length > 0 ? `(${seasons.length})` : ''}
                </span>
              </button>
            </div>
          )}

          {/* Contenido de Información */}
          {(!isTv || activeSubTab === 'info') && (
            <>
              <div className="space-y-1.5">
                <h3 className="font-bold text-sm">Sinopsis</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.synopsis}
                </p>
              </div>

              {cast.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="font-bold text-sm">Reparto Principal</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {cast.map((member, idx) => (
                      <div
                        key={`${member.name}-${idx}`}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                          darkMode
                            ? 'bg-[#111814] border-[#27362E]'
                            : 'bg-[#FAF8F4] border-[#ECE6DA]'
                        }`}
                      >
                        <div className="font-bold">{member.name}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {member.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Contenido de Temporadas y Episodios (en series) */}
          {isTv && activeSubTab === 'seasons' && (
            <div className="space-y-3">
              {loadingDetails ? (
                <p className="text-xs text-slate-500 py-4">
                  Cargando temporadas y episodios...
                </p>
              ) : seasons.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">
                  No hay temporadas detalladas disponibles para esta serie.
                </p>
              ) : (
                seasons.map((season) => {
                  const isOpen = expandedSeason === season.seasonNumber;
                  return (
                    <div
                      key={season.seasonNumber}
                      className={`rounded-2xl border overflow-hidden ${
                        darkMode
                          ? 'bg-[#111814] border-[#27362E]'
                          : 'bg-[#FAF8F4] border-[#ECE6DA]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSeason(isOpen ? -1 : season.seasonNumber)
                        }
                        className="w-full flex items-center justify-between px-4 py-3 text-left text-xs sm:text-sm font-bold"
                      >
                        <div>
                          <span>{season.name}</span>
                          <span className="ml-2 text-xs font-normal text-slate-500">
                            ({season.episodeCount} episodios
                            {season.airDate ? ` · ${season.airDate.slice(0, 4)}` : ''})
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>

                      {isOpen && season.episodes && season.episodes.length > 0 && (
                        <div className="divide-y divide-black/5 dark:divide-white/5 border-t border-black/5 dark:border-white/5">
                          {season.episodes.map((ep) => (
                            <div
                              key={ep.episodeNumber}
                              className="px-4 py-2.5 text-xs space-y-0.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-bold">
                                  {season.seasonNumber}x
                                  {String(ep.episodeNumber).padStart(2, '0')} · {ep.name}
                                </span>
                                {ep.airDate && (
                                  <span className="text-[11px] text-slate-400 shrink-0">
                                    {ep.airDate}
                                  </span>
                                )}
                              </div>
                              {ep.overview && (
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                                  {ep.overview}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};