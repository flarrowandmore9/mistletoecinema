import React, { useEffect, useState } from 'react';
import { Sparkles, Upload, X } from 'lucide-react';
import { CastMember, MediaItem } from '@/types/media';

interface EditMediaModalProps {
  item: MediaItem | null;
  darkMode: boolean;
  onClose: () => void;
  onSave: (updated: MediaItem) => void;
}

export const EditMediaModal: React.FC<EditMediaModalProps> = ({
  item,
  darkMode,
  onClose,
  onSave,
}) => {
  const [coverUrl, setCoverUrl] = useState('');
  const [tmdbId, setTmdbId] = useState('');
  const [title, setTitle] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [status, setStatus] = useState('Disponible');
  const [platform, setPlatform] = useState('');
  const [platformSpain, setPlatformSpain] = useState('');
  const [genre, setGenre] = useState('');
  const [runtimeMinutes, setRuntimeMinutes] = useState('');
  const [seasonNumber, setSeasonNumber] = useState('');
  const [episodeNumber, setEpisodeNumber] = useState('');
  const [rating, setRating] = useState('');
  const [franchise, setFranchise] = useState('');
  const [castList, setCastList] = useState<CastMember[]>([]);
  const [filling, setFilling] = useState(false);

  useEffect(() => {
    if (!item) return;
    setCoverUrl(item.coverUrl || '');
    setTmdbId(item.tmdbId || item.externalId || '');
    setTitle(item.title || '');
    setSynopsis(item.synopsis || '');
    setReleaseDate(item.releaseDate || '');
    setStatus(item.status || 'Disponible');
    setPlatform(item.platform || '');
    setPlatformSpain(item.platformSpain || item.platform || '');
    setGenre(item.genre || '');
    setRuntimeMinutes(item.runtimeMinutes ? String(item.runtimeMinutes) : '');
    setSeasonNumber(item.seasonNumber ? String(item.seasonNumber) : '1');
    setEpisodeNumber(item.episodeNumber ? String(item.episodeNumber) : '1');
    setRating(item.rating !== null && item.rating !== undefined ? String(item.rating) : '');
    setFranchise(item.franchise || '');
    setCastList(item.cast || []);
  }, [item]);

  if (!item) return null;

  const isTv = item.mediaType === 'tv';

  const modalTitle = isTv ? 'Editar serie' : 'Editar película';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAutofillFromApi = async () => {
    setFilling(true);
    try {
      const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim();
      if (tmdbId.trim() && apiKey) {
        const endpoint = isTv
          ? `https://api.themoviedb.org/3/tv/${tmdbId.trim()}?api_key=${apiKey}&language=es-ES`
          : `https://api.themoviedb.org/3/movie/${tmdbId.trim()}?api_key=${apiKey}&language=es-ES`;
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.title || data.name || title);
          setSynopsis(data.overview || synopsis);
          setReleaseDate(data.release_date || data.first_air_date || releaseDate);
          if (Array.isArray(data.genres) && data.genres.length > 0) {
            setGenre(data.genres.map((g: { name: string }) => g.name).join(', '));
          }
          if (typeof data.vote_average === 'number' && data.vote_average > 0) {
            setRating(String(Number(data.vote_average.toFixed(1))));
          }
          if (data.poster_path) {
            setCoverUrl(`https://image.tmdb.org/t/p/w500${data.poster_path}`);
          }
        }
      }
    } catch (err) {
      console.error('Error al autocompletar datos:', err);
    } finally {
      setFilling(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedYear =
      releaseDate && /^\d{4}/.test(releaseDate)
        ? releaseDate.slice(0, 4)
        : item.year || '2026';
    const parsedRating =
      rating.trim() !== '' && !Number.isNaN(Number(rating))
        ? Number(rating)
        : null;
    const parsedRuntime =
      runtimeMinutes.trim() !== '' && !Number.isNaN(Number(runtimeMinutes))
        ? Number(runtimeMinutes)
        : undefined;

    const finalPlatform = platform.trim() || item.platform;

    onSave({
      ...item,
      title: title.trim() || item.title,
      tagline: item.tagline,
      synopsis: synopsis.trim(),
      releaseDate: releaseDate.trim() || undefined,
      year: parsedYear,
      subtitle: `${isTv ? 'SERIE' : 'PELÍCULA'} · ${parsedYear}`,
      status,
      platform: finalPlatform,
      platformSpain: platformSpain.trim() || finalPlatform,
      genre: genre.trim() || item.genre,
      runtimeMinutes: parsedRuntime,
      seasonNumber: isTv ? Number(seasonNumber) || undefined : undefined,
      episodeNumber: isTv ? Number(episodeNumber) || undefined : undefined,
      rating: parsedRating,
      franchise: franchise.trim() || undefined,
      coverUrl: coverUrl.trim() || item.coverUrl,
      tmdbId: tmdbId.trim() || undefined,
      cast: castList,
    });
    onClose();
  };

  const inputClass = `w-full rounded-xl border px-3.5 py-2 text-xs sm:text-sm ${
    darkMode
      ? 'bg-[#111814] border-[#27362E] text-white'
      : 'bg-white border-[#E4DDD0] text-[#1E2923]'
  }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl border shadow-2xl max-h-[92vh] flex flex-col overflow-hidden ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E] text-[#EFECE6]'
            : 'bg-white border-[#E9E2D5] text-[#1E2923]'
        }`}
      >
        <div
          className={`flex items-center justify-between px-6 py-4 border-b ${
            darkMode ? 'border-[#27362E]' : 'border-[#EFE8DA]'
          }`}
        >
          <h3 className="font-serif-title text-xl font-bold">{modalTitle}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          {/* Carátula */}
          <div className="space-y-2">
            <label className="block text-xs font-bold">Carátula</label>
            <div className="flex items-start gap-4">
              <img
                src={coverUrl || item.coverUrl}
                alt={title}
                className="w-16 h-24 rounded-xl object-cover border border-black/10 shrink-0 bg-[#123B2B]"
              />
              <div className="flex-1 space-y-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#9E2A2B] hover:bg-[#822021] text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Subir imagen</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <input
                  type="text"
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Autocompletar por API según formato */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              darkMode
                ? 'bg-[#111814] border-[#27362E]'
                : 'bg-[#FAF8F4] border-[#ECE6DA]'
            }`}
          >
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              AUTOCOMPLETAR MEDIANTE ID EXTERNO
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-8 space-y-1">
                <label className="block text-[11px] font-bold">ID TMDb</label>
                <input
                  type="text"
                  value={tmdbId}
                  onChange={(e) => setTmdbId(e.target.value)}
                  placeholder="Ej: 1399"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-4">
                <button
                  type="button"
                  onClick={handleAutofillFromApi}
                  disabled={filling}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1E2433] hover:bg-[#121621] text-white text-xs font-bold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{filling ? 'Cargando...' : 'Rellenar datos'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Título */}
          <div className="space-y-1">
            <label className="block text-xs font-bold">Título</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          {/* Campos específicos de SERIE (Temporada y Episodio) */}
          {isTv && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold">Temporada</label>
                <input
                  type="number"
                  min="1"
                  value={seasonNumber}
                  onChange={(e) => setSeasonNumber(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold">Episodio</label>
                <input
                  type="number"
                  min="1"
                  value={episodeNumber}
                  onChange={(e) => setEpisodeNumber(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Sinopsis */}
          <div className="space-y-1">
            <label className="block text-xs font-bold">Sinopsis en Español</label>
            <textarea
              rows={4}
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Fecha y Estado */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold">Fecha de Estreno</label>
              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold">Estado</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={inputClass}
              >
                <option value="En emisión">En emisión</option>
                <option value="En desarrollo">En desarrollo</option>
                <option value="Estreno 2026">Estreno 2026</option>
                <option value="Novedad">Novedad</option>
                <option value="Disponible">Disponible</option>
              </select>
            </div>
          </div>

          {/* Plataforma + Género */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold">Plataforma / Emisión</label>
              <input
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold">Género / Temática</label>
              <input
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Duración + Puntuación */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold">Duración Media (min)</label>
              <input
                type="number"
                value={runtimeMinutes}
                onChange={(e) => setRuntimeMinutes(e.target.value)}
                placeholder="Ej: 90"
                className={inputClass}
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold">Puntuación / Score</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="0"
                className={inputClass}
              />
            </div>
          </div>

          {/* Especial / Colección y Reparto */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Especial / Colección</label>
                  <input
                    type="text"
                    value={franchise}
                    onChange={(e) => setFranchise(e.target.value)}
                    placeholder="Ej: Especial Navidad"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Edición / Región</label>
                  <input
                    type="text"
                    value={platformSpain}
                    onChange={(e) => setPlatformSpain(e.target.value)}
                    placeholder="Sin datos"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold">Reparto principal</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCastList((prev) => [...prev, { name: '', role: '' }])
                    }
                    className="text-xs font-bold text-slate-500 hover:text-[#9E2A2B]"
                  >
                    + Añadir persona
                  </button>
                </div>
                {castList.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No hay reparto cargado.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {castList.map((person, idx) => (
                      <div key={idx} className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={person.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCastList((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, name: val } : p))
                            );
                          }}
                          placeholder="Nombre"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={person.role}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCastList((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, role: val } : p))
                            );
                          }}
                          placeholder="Personaje"
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

          {/* Botones Cancelar y Guardar cambios */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-black/10 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-black/5"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#822021] text-white text-xs font-bold transition-colors"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};