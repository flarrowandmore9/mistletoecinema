import React, { useState } from 'react';
import { Plus, Shield, Trash2 } from 'lucide-react';
import { MediaItem, MediaType, SuggestionItem, UserAccount } from '@/types/media';

type AdminTab = 'usuarios' | 'sugerencias' | 'catalogo' | 'calendario' | 'textos';

interface AdminPanelProps {
  darkMode: boolean;
  users: UserAccount[];
  onDeleteUser: (id: string) => void;
  suggestions: SuggestionItem[];
  onDeleteSuggestion: (id: string) => void;
  items: MediaItem[];
  onAddManualItem: (item: MediaItem) => void;
  onDeleteItem: (id: string) => void;
  heroTitle: string;
  heroSubtitle: string;
  onUpdateTexts: (title: string, subtitle: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  darkMode,
  users,
  onDeleteUser,
  suggestions,
  onDeleteSuggestion,
  items,
  onAddManualItem,
  onDeleteItem,
  heroTitle,
  heroSubtitle,
  onUpdateTexts,
}) => {
  const [tab, setTab] = useState<AdminTab>('usuarios');
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<MediaType>('movie');
  const [newDate, setNewDate] = useState('2026-12-20');
  const [draftTitle, setDraftTitle] = useState(heroTitle);
  const [draftSubtitle, setDraftSubtitle] = useState(heroSubtitle);

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'usuarios', label: 'Usuarios' },
    { id: 'sugerencias', label: 'Sugerencias' },
    { id: 'catalogo', label: 'Series y Películas' },
    { id: 'calendario', label: 'Estrenos y calendario' },
    { id: 'textos', label: 'Textos y menú' },
  ];

  const createManualItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddManualItem({
      id: `admin-${Date.now()}`,
      externalId: String(Date.now()),
      mediaType: newType,
      title: newTitle.trim(),
      subtitle: `${newType === 'movie' ? 'PELÍCULA' : 'SERIE'} · 2026`,
      tagline: 'EDICIÓN DE ADMINISTRACIÓN',
      year: '2026',
      releaseDate: newDate,
      platform: 'Netflix',
      genre: 'Navidad',
      isClassic: false,
      isPopular: true,
      isRecent: true,
      source: 'Manual',
      synopsis: 'Título añadido manualmente desde el panel de administración.',
      coverUrl: 'https://images.unsplash.com/photo-1543589077-47d5199647ce?auto=format&fit=crop&w=800&q=80',
      rating: 8.4,
      status: 'Disponible',
    });
    setNewTitle('');
  };

  return (
    <section className="max-w-4xl mx-auto space-y-5">
      <div
        className={`rounded-3xl border p-6 sm:p-8 space-y-1.5 ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E]'
            : 'bg-white border-[#E9E2D5]'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9E2A2B] dark:text-rose-300">
          <Shield className="w-3.5 h-3.5" />
          <span>PANEL PRIVADO DE ADMINISTRADORA</span>
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl font-bold">
          Gestión de Mistletoe Hearth
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Solo tu cuenta de administradora ve este panel.
        </p>
      </div>

      <div
        className={`rounded-2xl border p-1.5 grid grid-cols-2 sm:grid-cols-5 gap-1 ${
          darkMode
            ? 'bg-[#111814] border-[#27362E]'
            : 'bg-[#F3ECE0] border-[#E5DCCB]'
        }`}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === t.id
                ? darkMode
                  ? 'bg-[#1D2A23] text-white shadow-2xs'
                  : 'bg-white text-[#1E2923] shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className={`rounded-3xl border p-6 space-y-4 ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E]'
            : 'bg-white border-[#E9E2D5]'
        }`}
      >
        {tab === 'usuarios' && (
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {users.map((u) => (
              <div key={u.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#9E2A2B]/12 text-[#9E2A2B] dark:text-rose-200 font-bold text-xs flex items-center justify-center">
                    {u.avatarText}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{u.name}</span>
                      {u.isAdmin && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#9E2A2B]/12 text-[#9E2A2B] dark:text-rose-200">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">Registro: {u.registeredAt}</p>
                  </div>
                </div>
                {!u.isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteUser(u.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'sugerencias' && (
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {suggestions.length === 0 ? (
              <p className="text-xs text-slate-500">No hay sugerencias.</p>
            ) : (
              suggestions.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold">
                      {s.title} <span className="text-xs font-normal text-slate-400">({s.mediaType})</span>
                    </p>
                    <p className="text-xs text-slate-500">Por {s.author} · {s.notes || 'Sin notas'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteSuggestion(s.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'catalogo' && (
          <div className="space-y-4">
            <form onSubmit={createManualItem} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Nuevo título..."
                required
                className="sm:col-span-2 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs"
              />
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as MediaType)}
                className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs font-bold"
              >
                <option value="movie">Película</option>
                <option value="tv">Serie</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#184E3A] text-white text-xs font-bold px-4 py-2"
              >
                <Plus className="w-3.5 h-3.5" /> Añadir
              </button>
            </form>

            <div className="max-h-64 overflow-y-auto divide-y divide-black/5 dark:divide-white/10">
              {items.slice(0, 20).map((it) => (
                <div key={it.id} className="py-2 flex items-center justify-between text-xs">
                  <span className="font-semibold truncate">{it.title}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(it.id)}
                    className="p-1 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'calendario' && (
          <form onSubmit={createManualItem} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Título del estreno..."
              required
              className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs"
            />
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#9E2A2B] text-white text-xs font-bold px-4 py-2"
            >
              Añadir al calendario
            </button>
          </form>
        )}

        {tab === 'textos' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateTexts(draftTitle, draftSubtitle);
            }}
            className="space-y-3"
          >
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={draftSubtitle}
              onChange={(e) => setDraftSubtitle(e.target.value)}
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#184E3A] text-white text-xs font-bold"
            >
              Guardar textos
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
