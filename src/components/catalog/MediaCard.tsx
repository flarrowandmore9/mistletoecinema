import React from 'react';
import { Bookmark, Star } from 'lucide-react';
import { MediaItem } from '@/types/media';

interface MediaCardProps {
  item: MediaItem;
  darkMode: boolean;
  isSaved: boolean;
  onSelect: (item: MediaItem) => void;
  onToggleSave: (id: string) => void;
}

const CARD_FALLBACK_COVER =
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';

export const MediaCard: React.FC<MediaCardProps> = ({
  item,
  darkMode,
  isSaved,
  onSelect,
  onToggleSave,
}) => {
  const authorText = item.tagline || '';

  return (
    <article
      onClick={() => onSelect(item)}
      className={`rounded-2xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-1 shadow-xs hover:shadow-md flex flex-col justify-between group ${
        darkMode
          ? 'bg-[#16201B] border-[#27362E]'
          : 'bg-white border-[#E9E2D5]'
      }`}
    >
      {/* Póster / Portada con cabecera y pie navideño sobre la imagen */}
      <div className="relative aspect-[2/3] w-full bg-[#123B2B] overflow-hidden">
        <img
          src={item.coverUrl}
          alt={item.title}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== CARD_FALLBACK_COVER) {
              e.currentTarget.src = CARD_FALLBACK_COVER;
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Degradado superior e inferior para legibilidad */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

        {/* Arriba izquierda: Plataforma / Editorial */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="bg-black/65 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-white/15">
            {item.platform}
          </span>
        </div>

        {/* Arriba derecha: Botón marcador */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(item.id);
          }}
          aria-label="Guardar en Mis Listas"
          className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-lg backdrop-blur-xs transition-all ${
            isSaved
              ? 'bg-[#D4A843] text-slate-950'
              : 'bg-black/55 text-white hover:bg-black/80'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Parte inferior sobre la portada: Tipo · Año, Título y puntuación */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 text-center space-y-1">
          <p className="text-[9px] font-extrabold tracking-widest uppercase text-amber-200/90">
            {item.subtitle}
          </p>
          <h3 className="font-serif-title text-sm sm:text-base font-bold tracking-wide text-white line-clamp-1 uppercase">
            {item.title}
          </h3>
          <p className="text-[9px] tracking-wider uppercase text-white/75 line-clamp-1">
            {authorText}
          </p>
          {item.rating !== null && (
            <div className="pt-0.5 inline-flex items-center gap-1 bg-black/70 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
              <Star className="w-2.5 h-2.5 fill-amber-300" />
              <span>{item.rating}</span>
            </div>
          )}
        </div>
      </div>

      {/* Pie inferior limpio debajo de la portada */}
      <div className="p-3.5 space-y-0.5">
        <h4 className="font-serif-title font-bold text-sm sm:text-base leading-snug line-clamp-1 group-hover:text-[#184E3A] dark:group-hover:text-amber-200 transition-colors">
          {item.title}
        </h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
          {item.genre}
        </p>
      </div>
    </article>
  );
};