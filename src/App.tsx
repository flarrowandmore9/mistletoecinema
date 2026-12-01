import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import { TopMenu, TopNavTab } from '@/components/layout/TopMenu';
import { WelcomeHub } from '@/components/catalog/WelcomeHub';
import { MediaCard } from '@/components/catalog/MediaCard';
import { MediaDetailModal } from '@/components/catalog/MediaDetailModal';
import { EditMediaModal } from '@/components/catalog/EditMediaModal';
import { PremiereCalendar } from '@/components/calendar/PremiereCalendar';
import { AdminPanel } from '@/components/admin/AdminPanel';
import { AuthModal } from '@/components/auth/AuthModal';
import { SuggestionsView } from '@/components/suggestions/SuggestionsView';
import { SnowOverlay } from '@/components/snow/SnowOverlay';
import { fetchAllMistletoeCatalog } from '@/lib/mediaService';
import {
  MediaItem,
  SecondaryCollectionTab,
  SuggestionItem,
  UserAccount,
} from '@/types/media';

const SECONDARY_TABS: SecondaryCollectionTab[] = [
  'Todo',
  'Clásicos',
  'Populares',
  'Últimos añadidos',
];

const INITIAL_USERS: UserAccount[] = [
  {
    id: 'u-1',
    name: 'SeleVer',
    email: 'selever@example.com',
    isAdmin: false,
    registeredAt: '22 nov 2026',
    avatarText: 'S',
  },
  {
    id: 'admin-fam',
    name: 'FAM',
    email: 'flarrowandmoreweb@gmail.com',
    isAdmin: true,
    registeredAt: '30 oct 2026',
    avatarText: 'F·M',
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('mh_v3_dark');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const [snowEnabled, setSnowEnabled] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);

  // Menú superior: 'all' | 'tv' | 'movie' | 'calendar' | 'lists' | 'suggestions' | 'admin'
  const [topTab, setTopTab] = useState<TopNavTab>('all');

  // Menú secundario debajo del hub de bienvenida: Todo, Clásicos, Populares, Últimos añadidos
  const [secondaryTab, setSecondaryTab] = useState<SecondaryCollectionTab>('Todo');

  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mh_v3_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([
    {
      id: 'sug-initial-1',
      title: 'Dash & Lily',
      mediaType: 'Serie',
      notes: 'Clásico moderno de Navidad',
      author: 'SeleVer',
      createdAt: '22 nov 2026',
    },
  ]);

  const [heroTitle, setHeroTitle] = useState(
    'Bienvenida a tu rincón navideño de historias'
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    'Organiza tus series y películas de Navidad con mantita, chocolate caliente y luces cálidas, y explora títulos conectados a TMDb.'
  );

  const handleUpdateMediaItem = (updated: MediaItem) => {
    setItems((prev) => prev.map((it) => (it.id === updated.id ? updated : it)));
    if (selectedItem?.id === updated.id) {
      setSelectedItem(updated);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('mh_v3_dark', JSON.stringify(darkMode));
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('mh_v3_saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const loadCatalog = async (query: string) => {
    setLoading(true);
    try {
      const res = await fetchAllMistletoeCatalog(query);
      setItems(res.items);
    } catch (e) {
      console.error('Error loading Mistletoe Hearth catalog', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog(submittedSearch);
  }, [submittedSearch]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isCatalogFormatView =
    topTab === 'all' || topTab === 'tv' || topTab === 'movie';

  const filteredCatalog = useMemo(() => {
    return items.filter((item) => {
      if (topTab === 'tv' && item.mediaType !== 'tv') return false;
      if (topTab === 'movie' && item.mediaType !== 'movie') return false;

      if (secondaryTab === 'Clásicos') return item.isClassic;
      if (secondaryTab === 'Populares') return item.isPopular;
      if (secondaryTab === 'Últimos añadidos') return item.isRecent;
      return true;
    });
  }, [items, topTab, secondaryTab]);

  const savedItems = useMemo(
    () => items.filter((i) => savedIds.includes(i.id)),
    [items, savedIds]
  );

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#F9F6F0] dark:bg-[#0F1713] text-[#1E2923] dark:text-[#EFECE6] transition-colors duration-300 flex flex-col">
        {snowEnabled && <SnowOverlay />}

        <TopMenu
          activeTab={topTab}
          onSelectTab={setTopTab}
          onDownloadApp={() => setShowDownloadModal(true)}
          onRefresh={() => loadCatalog(submittedSearch)}
          isRefreshing={loading}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((p) => !p)}
          currentUser={currentUser}
          onOpenAuth={() => setShowAuthModal(true)}
        />

        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-6 space-y-5">
          {isCatalogFormatView && (
            <>
              {/* Hub de bienvenida navideño (sin paneles extra ni sincronización diaria) */}
              <WelcomeHub
                heroTitle={heroTitle}
                heroSubtitle={heroSubtitle}
                searchQuery={searchInput}
                onSearchChange={setSearchInput}
                onSearchSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedSearch(searchInput.trim());
                }}
                snowEnabled={snowEnabled}
                onToggleSnow={() => setSnowEnabled((s) => !s)}
              />

              {/* Menú secundario debajo del hub de bienvenida: Todo, Clásicos, Populares, Últimos añadidos */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {SECONDARY_TABS.map((sec) => {
                    const active = secondaryTab === sec;
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setSecondaryTab(sec)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#9E2A2B] text-white shadow-2xs'
                            : 'bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-black/10'
                        }`}
                      >
                        {sec}
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {filteredCatalog.length} títulos en este espacio
                </span>
              </div>

              {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-[2/3] rounded-2xl bg-black/5 dark:bg-white/5 animate-pulse"
                    />
                  ))}
                </div>
              ) : filteredCatalog.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center text-sm text-slate-500">
                  No se encontraron títulos con este filtro. Prueba otra palabra o pestaña.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                  {filteredCatalog.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      darkMode={darkMode}
                      isSaved={savedIds.includes(item.id)}
                      onSelect={setSelectedItem}
                      onToggleSave={toggleSaved}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {topTab === 'calendar' && (
            <PremiereCalendar
              items={items}
              darkMode={darkMode}
              isAdmin={Boolean(currentUser?.isAdmin)}
              onSelectItem={setSelectedItem}
              onUpdateItem={handleUpdateMediaItem}
              onDeleteItem={(id) =>
                setItems((prev) => prev.filter((i) => i.id !== id))
              }
            />
          )}

          {topTab === 'lists' && (
            <section className="space-y-4">
              <h2 className="font-serif-title text-2xl sm:text-3xl font-bold flex items-center gap-2">
                <Bookmark className="w-6 h-6 text-[#D4A843]" />
                Mis Listas ({savedItems.length})
              </h2>
              {savedItems.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center text-sm text-slate-500">
                  Aún no has guardado títulos en tu lista navideña.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                  {savedItems.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      darkMode={darkMode}
                      isSaved={true}
                      onSelect={setSelectedItem}
                      onToggleSave={toggleSaved}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {topTab === 'suggestions' && (
            <SuggestionsView
              darkMode={darkMode}
              suggestions={suggestions}
              authorName={currentUser?.name || 'Invitado/a'}
              onAddSuggestion={(s) => setSuggestions((prev) => [s, ...prev])}
            />
          )}

          {topTab === 'admin' && currentUser?.isAdmin && (
            <AdminPanel
              darkMode={darkMode}
              users={users}
              onDeleteUser={(id) => setUsers((prev) => prev.filter((u) => u.id !== id))}
              suggestions={suggestions}
              onDeleteSuggestion={(id) =>
                setSuggestions((prev) => prev.filter((s) => s.id !== id))
              }
              items={items}
              onAddManualItem={(it) => setItems((prev) => [it, ...prev])}
              onDeleteItem={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
              heroTitle={heroTitle}
              heroSubtitle={heroSubtitle}
              onUpdateTexts={(t, sub) => {
                setHeroTitle(t);
                setHeroSubtitle(sub);
              }}
            />
          )}
        </main>

        <footer className="border-t border-black/10 dark:border-white/10 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Mistletoe Hearth · Series y películas de Navidad
        </footer>

        <MediaDetailModal
          item={selectedItem}
          darkMode={darkMode}
          isSaved={selectedItem ? savedIds.includes(selectedItem.id) : false}
          isAdmin={Boolean(currentUser?.isAdmin)}
          onClose={() => setSelectedItem(null)}
          onToggleSave={toggleSaved}
          onEditItem={(it) => setEditingItem(it)}
        />

        <EditMediaModal
          item={editingItem}
          darkMode={darkMode}
          onClose={() => setEditingItem(null)}
          onSave={handleUpdateMediaItem}
        />

        <AuthModal
          isOpen={showAuthModal}
          darkMode={darkMode}
          currentUser={currentUser}
          onClose={() => setShowAuthModal(false)}
          onLoginAsAdmin={() => setCurrentUser(INITIAL_USERS[1])}
          onLoginAsUser={(name) =>
            setCurrentUser({
              id: `u-${Date.now()}`,
              name,
              email: '',
              isAdmin: false,
              registeredAt: '22 nov 2026',
              avatarText: name.slice(0, 2).toUpperCase(),
            })
          }
          onLogout={() => {
            setCurrentUser(null);
            if (topTab === 'admin') setTopTab('all');
          }}
        />

        {showDownloadModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
            onClick={() => setShowDownloadModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-lg rounded-3xl border p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto ${
                darkMode
                  ? 'bg-[#16201B] border-[#27362E] text-[#EFECE6]'
                  : 'bg-white border-[#E9E2D5] text-[#1E2923]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif-title text-2xl font-bold">Descargar la app</h3>
                <button
                  type="button"
                  onClick={() => setShowDownloadModal(false)}
                  className="p-1.5 rounded-full hover:bg-black/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Mistletoe Hearth se instala como una app en tu móvil, tablet u ordenador. Se abre a pantalla completa y te avisa de nuevos estrenos.
              </p>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="rounded-2xl border border-[#9E2A2B]/30 bg-[#9E2A2B]/5 p-4 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span>Ordenador (Windows, Mac o Linux)</span>
                    <span className="text-[11px] font-semibold text-[#9E2A2B] dark:text-rose-300">
                      Tu dispositivo
                    </span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <li>Abre Mistletoe Hearth en Chrome o Edge.</li>
                    <li>Pulsa el icono de instalación en la barra de direcciones.</li>
                    <li>Confirma con "Instalar". La app se abrirá en su propia ventana.</li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4 space-y-1.5">
                  <div className="font-bold">iPhone y iPad</div>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <li>Abre Mistletoe Hearth en Safari.</li>
                    <li>Pulsa el botón Compartir (el cuadrado con una flecha).</li>
                    <li>Elige "Añadir a pantalla de inicio".</li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4 space-y-1.5">
                  <div className="font-bold">Android (móvil y tablet)</div>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <li>Abre Mistletoe Hearth en Chrome.</li>
                    <li>Pulsa el menú de los tres puntos.</li>
                    <li>Elige "Instalar aplicación" o "Añadir a la pantalla de inicio".</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}