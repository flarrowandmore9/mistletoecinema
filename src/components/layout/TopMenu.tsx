import React from 'react';
import {
  Bookmark,
  Calendar as CalendarIcon,
  Download,
  Film,
  Layers,
  LogIn,
  MessageSquare,
  Moon,
  RefreshCw,
  Shield,
  Sun,
  Tv,
  User,
} from 'lucide-react';
import { MistletoeHearthLogo } from '@/components/brand/MistletoeHearthLogo';
import { UserAccount } from '@/types/media';

export type TopNavTab =
  | 'all'
  | 'tv'
  | 'movie'
  | 'calendar'
  | 'lists'
  | 'suggestions'
  | 'admin';

interface TopMenuProps {
  activeTab: TopNavTab;
  onSelectTab: (tab: TopNavTab) => void;
  onDownloadApp: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  currentUser: UserAccount | null;
  onOpenAuth: () => void;
}

export const TopMenu: React.FC<TopMenuProps> = ({
  activeTab,
  onSelectTab,
  onDownloadApp,
  onRefresh,
  isRefreshing,
  darkMode,
  onToggleDarkMode,
  currentUser,
  onOpenAuth,
}) => {
  const sectionTabs: { id: TopNavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Todo', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'tv', label: 'Series', icon: <Tv className="w-3.5 h-3.5" /> },
    { id: 'movie', label: 'Películas', icon: <Film className="w-3.5 h-3.5" /> },
    { id: 'calendar', label: 'Calendario', icon: <CalendarIcon className="w-3.5 h-3.5" /> },
    { id: 'lists', label: 'Mis Listas', icon: <Bookmark className="w-3.5 h-3.5" /> },
    { id: 'suggestions', label: 'Sugerencias', icon: <MessageSquare className="w-3.5 h-3.5" /> },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        darkMode
          ? 'bg-[#101814]/95 border-[#23332A]'
          : 'bg-[#F9F6F0]/95 border-[#E7DFD1]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Marca Mistletoe Hearth */}
        <button
          type="button"
          onClick={() => onSelectTab('all')}
          className="focus:outline-none shrink-0"
        >
          <MistletoeHearthLogo />
        </button>

        {/* Navegación principal: Todo, Series, Películas, Calendario, Mis Listas, Sugerencias */}
        <nav
          aria-label="Menú principal"
          className="flex flex-wrap items-center justify-center gap-1"
        >
          {sectionTabs.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#184E3A] text-white shadow-2xs'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Acciones: Descargar App, Actualizar (solo icono), Admin (solo icono), Modo Nocturno (solo icono), Entrar */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onDownloadApp}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-100/90 hover:bg-emerald-200/80 dark:bg-emerald-950 dark:text-emerald-300 text-[#184E3A] text-xs font-bold whitespace-nowrap transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar App</span>
          </button>

          {/* Actualizar (solo icono) */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Actualizar catálogo"
            title="Actualizar catálogo"
            className={`p-2 rounded-xl border transition-colors ${
              darkMode
                ? 'bg-[#17211B] border-[#28382F] text-slate-200 hover:bg-[#1f2c24]'
                : 'bg-white border-[#E4DDD0] text-slate-700 hover:bg-[#F3EDE2]'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          {/* Admin (solo icono, visible únicamente para administradora) */}
          {currentUser?.isAdmin && (
            <button
              type="button"
              onClick={() => onSelectTab('admin')}
              aria-label="Panel de administración"
              title="Administración"
              className={`p-2 rounded-xl border transition-colors ${
                activeTab === 'admin'
                  ? 'bg-[#9E2A2B] border-[#9E2A2B] text-white'
                  : darkMode
                  ? 'bg-[#17211B] border-[#28382F] text-slate-200 hover:bg-[#1f2c24]'
                  : 'bg-white border-[#E4DDD0] text-slate-700 hover:bg-[#F3EDE2]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Modo nocturno (solo icono) */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Modo nocturno"
            title="Modo nocturno"
            className={`p-2 rounded-xl border transition-colors ${
              darkMode
                ? 'bg-[#17211B] border-[#28382F] text-amber-300 hover:bg-[#1f2c24]'
                : 'bg-white border-[#E4DDD0] text-slate-700 hover:bg-[#F3EDE2]'
            }`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Entrar */}
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#9E2A2B] hover:bg-[#822021] text-white text-xs font-bold whitespace-nowrap transition-colors"
          >
            {currentUser ? (
              <>
                <User className="w-3.5 h-3.5" />
                <span>{currentUser.name}</span>
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                <span>Entrar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
