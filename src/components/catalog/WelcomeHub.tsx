import React from 'react';
import { Search, Snowflake, Sparkles } from 'lucide-react';

interface WelcomeHubProps {
  heroTitle: string;
  heroSubtitle: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
}

export const WelcomeHub: React.FC<WelcomeHubProps> = ({
  heroTitle,
  heroSubtitle,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  snowEnabled,
  onToggleSnow,
}) => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F3526] via-[#154532] to-[#23191A] text-white p-6 sm:p-10 shadow-md border border-white/10">
      {/* Destello cálido sutil de chimenea */}
      <div className="pointer-events-none absolute -right-12 -bottom-16 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl" />

      <div className="relative z-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-amber-200 border border-white/15">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Temporada junto al fuego · Mistletoe Hearth</span>
        </div>

        <h1 className="font-serif-title w-full text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight leading-[1.12] text-white">
          {heroTitle}
        </h1>

        <p className="w-full text-sm sm:text-base text-emerald-50/85 leading-relaxed">
          {heroSubtitle}
        </p>

        {/* Barra de búsqueda + botón Nieve */}
        <form
          onSubmit={onSearchSubmit}
          className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar título, reparto o plataforma..."
              className="w-full rounded-xl bg-[#10261D]/90 border border-white/20 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-emerald-100/50 focus:outline-none focus:border-amber-300 transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={onToggleSnow}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-all ${
              snowEnabled
                ? 'bg-white/15 border-amber-300/60 text-amber-200'
                : 'bg-black/25 border-white/15 text-emerald-100/75 hover:bg-white/10'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-sky-200" />
            <span>Nieve: {snowEnabled ? 'Encendida' : 'Apagada'}</span>
          </button>
        </form>
      </div>
    </section>
  );
};
