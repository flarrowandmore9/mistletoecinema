import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pencil, Trash2, X } from 'lucide-react';
import { MediaItem } from '@/types/media';

interface PremiereCalendarProps {
  items: MediaItem[];
  darkMode: boolean;
  isAdmin: boolean;
  onSelectItem: (item: MediaItem) => void;
  onUpdateItem: (updated: MediaItem) => void;
  onDeleteItem: (id: string) => void;
}

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const SHORT_MONTHS = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun',
  'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
];

function formatLocalISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const PremiereCalendar: React.FC<PremiereCalendarProps> = ({
  items,
  darkMode,
  isAdmin,
  onSelectItem,
  onUpdateItem,
  onDeleteItem,
}) => {
  const today = useMemo(() => new Date(), []);
  const todayStr = useMemo(() => formatLocalISO(today), [today]);

  const [calDate, setCalDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDayStr, setSelectedDayStr] = useState<string>(todayStr);

  // Modal EDITOR DEL CALENDARIO
  const [editingEntry, setEditingEntry] = useState<MediaItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editPublisher, setEditPublisher] = useState('');
  const [editSeason, setEditSeason] = useState('1');
  const [editEpisode, setEditEpisode] = useState('1');
  const [editDate, setEditDate] = useState('');
  const [editDuration, setEditDuration] = useState('');
  const [editEpTitle, setEditEpTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Automática (según la emisión)');
  const [editTag, setEditTag] = useState('Estreno especial');

  const openCalendarEditor = (ev: MediaItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingEntry(ev);
    setEditTitle(ev.title || '');
    setEditAuthor(ev.author || ev.tagline || '');
    setEditPublisher(ev.publisher || ev.platform || '');
    setEditSeason(ev.seasonNumber ? String(ev.seasonNumber) : '1');
    setEditEpisode(ev.episodeNumber ? String(ev.episodeNumber) : '1');
    setEditDate(ev.releaseDate ? ev.releaseDate.slice(0, 10) : selectedDayStr);
    setEditDuration(ev.runtimeMinutes ? String(ev.runtimeMinutes) : '');
    setEditEpTitle(ev.episodeTitle || '');
    setEditCategory('Automática (según la emisión)');
    setEditTag(ev.status || 'Estreno especial');
  };

  const handleSaveCalendarEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEntry) return;

    const isTv = editingEntry.mediaType === 'tv';
    const seasonNum = isTv ? Number(editSeason) || undefined : undefined;
    const epNum = isTv ? Number(editEpisode) || undefined : undefined;
    const durNum = editDuration.trim() ? Number(editDuration) : undefined;
    const yearStr =
      editDate && /^\d{4}/.test(editDate)
        ? editDate.slice(0, 4)
        : editingEntry.year;

    onUpdateItem({
      ...editingEntry,
      title: editTitle.trim() || editingEntry.title,
      seasonNumber: seasonNum,
      episodeNumber: epNum,
      releaseDate: editDate || undefined,
      year: yearStr,
      runtimeMinutes: durNum,
      episodeTitle: isTv ? editEpTitle.trim() || undefined : undefined,
      subtitle: isTv
        ? editEpTitle.trim() ||
          (seasonNum && epNum ? `T${seasonNum} · E${epNum}` : editingEntry.subtitle)
        : `PELÍCULA · ${yearStr}`,
      status: editTag,
    });
    setEditingEntry(null);
  };

  // Solo títulos con fecha real exacta YYYY-MM-DD (sin inventar fechas)
  const scheduleByDate = useMemo(() => {
    const map: Record<string, MediaItem[]> = {};

    for (const item of items) {
      if (!item.releaseDate) continue;
      const exactDate = item.releaseDate.slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(exactDate)) continue;

      if (!map[exactDate]) map[exactDate] = [];
      map[exactDate].push(item);
    }

    return map;
  }, [items]);

  const calendarCells = useMemo(() => {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    let offset = firstDay.getDay() - 1;
    if (offset === -1) offset = 6;

    const cells: (null | {
      dayNumber: number;
      dateStr: string;
      isPast: boolean;
      isToday: boolean;
      events: MediaItem[];
    })[] = [];

    for (let i = 0; i < offset; i++) cells.push(null);

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        dayNumber: d,
        dateStr,
        isPast: dateStr < todayStr,
        isToday: dateStr === todayStr,
        events: scheduleByDate[dateStr] || [],
      });
    }
    return cells;
  }, [calDate, scheduleByDate, todayStr]);

  const selectedEvents = scheduleByDate[selectedDayStr] || [];

  const formattedDay = useMemo(() => {
    const parts = selectedDayStr.split('-');
    if (parts.length !== 3) return selectedDayStr;
    return `${parseInt(parts[2], 10)} ${SHORT_MONTHS[parseInt(parts[1], 10) - 1] || ''} ${parts[0]}`;
  }, [selectedDayStr]);

  const modalInputClass = `w-full rounded-xl border px-3.5 py-2 text-xs sm:text-sm ${
    darkMode
      ? 'bg-[#111814] border-[#27362E] text-white'
      : 'bg-[#FAF8F4] border-[#E4DDD0] text-[#1E2923]'
  }`;

  const editingIsTv = editingEntry?.mediaType === 'tv';

  return (
    <section className="space-y-5">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#9E2A2B] dark:text-amber-300">
          CALENDARIO
        </span>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold">
          Estrenos De {MONTH_NAMES[calDate.getMonth()]} De {calDate.getFullYear()}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Estrenos de series y películas de {calDate.getFullYear()}. Haz clic en un día para ver su programación.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className={`lg:col-span-8 rounded-3xl border p-5 sm:p-6 space-y-4 ${
            darkMode
              ? 'bg-[#16201B] border-[#27362E]'
              : 'bg-white border-[#E9E2D5]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1))
                }
                className="p-2 rounded-xl border border-black/10 dark:border-white/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1))
                }
                className="p-2 rounded-xl border border-black/10 dark:border-white/10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={calDate.getMonth()}
                onChange={(e) =>
                  setCalDate(new Date(calDate.getFullYear(), Number(e.target.value), 1))
                }
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  darkMode
                    ? 'bg-[#111814] border-[#27362E] text-white'
                    : 'bg-[#F9F6F0] border-[#E4DDD0]'
                }`}
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={calDate.getFullYear()}
                onChange={(e) =>
                  setCalDate(new Date(Number(e.target.value), calDate.getMonth(), 1))
                }
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  darkMode
                    ? 'bg-[#111814] border-[#27362E] text-white'
                    : 'bg-[#F9F6F0] border-[#E4DDD0]'
                }`}
              >
                <option value={2024}>2024</option>
                <option value={2025}>2025</option>
                <option value={2026}>2026</option>
                <option value={2027}>2027</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  setCalDate(new Date(now.getFullYear(), now.getMonth(), 1));
                  setSelectedDayStr(formatLocalISO(now));
                }}
                className="px-3 py-1.5 rounded-xl bg-[#9E2A2B]/15 text-[#9E2A2B] dark:text-rose-200 text-xs font-bold"
              >
                Hoy
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-extrabold text-slate-400 uppercase">
            {['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} className="h-24 rounded-2xl" />;
              const selected = cell.dateStr === selectedDayStr;
              const shown = cell.events.slice(0, 2);
              const rest = cell.events.length - shown.length;

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => setSelectedDayStr(cell.dateStr)}
                  className={`h-24 rounded-2xl border p-2 text-left flex flex-col justify-between transition-all ${
                    cell.isToday
                      ? 'border-[#9E2A2B] ring-2 ring-[#9E2A2B]/30 bg-white dark:bg-[#1B2720]'
                      : selected
                      ? 'border-[#184E3A] ring-2 ring-[#184E3A]/20 bg-white dark:bg-[#19241E]'
                      : cell.isPast
                      ? darkMode
                        ? 'border-white/5 bg-white/[0.03] text-slate-500 opacity-75'
                        : 'border-[#E6E2DC] bg-[#ECEAE6]/80 text-slate-400'
                      : darkMode
                      ? 'border-white/10 bg-[#111814]/60'
                      : 'border-[#EFE8DA] bg-[#F9F6F0]/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                        cell.isToday
                          ? 'bg-[#9E2A2B] text-white'
                          : selected
                          ? 'bg-[#184E3A] text-white'
                          : ''
                      }`}
                    >
                      {cell.dayNumber}
                    </span>
                    {cell.isToday && (
                      <span className="text-[9px] font-extrabold uppercase tracking-wide text-[#9E2A2B] dark:text-rose-300">
                        Hoy
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 w-full overflow-hidden">
                    {shown.map((ev) => (
                      <div
                        key={ev.id}
                        className="truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold bg-[#184E3A]/12 text-[#184E3A] dark:bg-emerald-950 dark:text-emerald-200"
                      >
                        {ev.title}
                      </div>
                    ))}
                    {rest > 0 && (
                      <span className="block text-[9px] font-bold text-slate-400 pl-1">
                        +{rest} más
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-3">
          <h3 className="font-serif-title text-xl font-bold px-1">{formattedDay}</h3>
          {selectedEvents.length === 0 ? (
            <div
              className={`rounded-2xl border p-6 text-center text-xs text-slate-500 ${
                darkMode
                  ? 'bg-[#16201B] border-[#27362E]'
                  : 'bg-white border-[#E9E2D5]'
              }`}
            >
              No hay estrenos programados para este día.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
              {selectedEvents.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => onSelectItem(ev)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                    darkMode
                      ? 'bg-[#16201B] border-[#27362E] hover:border-emerald-700'
                      : 'bg-white border-[#E9E2D5] hover:border-[#184E3A]/40'
                  }`}
                >
                  <img
                    src={ev.coverUrl}
                    alt={ev.title}
                    className="w-12 h-16 rounded-xl object-cover shrink-0 bg-[#123B2B]"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <h4 className="font-bold text-xs sm:text-sm truncate">{ev.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {ev.subtitle} · {ev.platform}
                    </p>
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={(e) => openCalendarEditor(ev, e)}
                      aria-label="Editar en calendario"
                      title="Editar"
                      className="p-2 rounded-xl text-slate-400 hover:text-[#9E2A2B] hover:bg-black/5 dark:hover:bg-white/5 shrink-0 transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* Modal EDITOR DEL CALENDARIO adaptado a serie o película */}
      {editingEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setEditingEntry(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto ${
              darkMode
                ? 'bg-[#16201B] border-[#27362E] text-[#EFECE6]'
                : 'bg-white border-[#E9E2D5] text-[#1E2923]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  EDITOR DEL CALENDARIO
                </span>
                <h3 className="font-serif-title text-xl font-bold">
                  {editingIsTv ? 'Editar episodio' : 'Editar estreno de película'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="p-1.5 rounded-full hover:bg-black/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCalendarEdit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-bold">
                  {editingIsTv ? 'Serie' : 'Película'}
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                  className={modalInputClass}
                />
              </div>

              {editingIsTv && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold">Temporada</label>
                    <input
                      type="number"
                      min="1"
                      value={editSeason}
                      onChange={(e) => setEditSeason(e.target.value)}
                      className={modalInputClass}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold">Episodio</label>
                    <input
                      type="number"
                      min="1"
                      value={editEpisode}
                      onChange={(e) => setEditEpisode(e.target.value)}
                      className={modalInputClass}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Fecha de emisión</label>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className={modalInputClass}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Duración (minutos)</label>
                  <input
                    type="number"
                    value={editDuration}
                    onChange={(e) => setEditDuration(e.target.value)}
                    placeholder="Ej: 60"
                    className={modalInputClass}
                  />
                </div>
              </div>

              {editingIsTv && (
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Título del episodio</label>
                  <input
                    type="text"
                    value={editEpTitle}
                    onChange={(e) => setEditEpTitle(e.target.value)}
                    placeholder="Título del episodio..."
                    className={modalInputClass}
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-xs font-bold">Categoría</label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className={modalInputClass}
                >
                  <option value="Automática (según la emisión)">
                    Automática (según la emisión)
                  </option>
                  <option value="Estreno">Estreno</option>
                  <option value="Especial navideño">Especial navideño</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold">Etiqueta</label>
                <select
                  value={editTag}
                  onChange={(e) => setEditTag(e.target.value)}
                  className={modalInputClass}
                >
                  <option value="Estreno especial">Estreno especial</option>
                  <option value="Episodio normal">Episodio normal</option>
                  <option value="Estreno 2026">Estreno 2026</option>
                  <option value="Novedad">Novedad</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteItem(editingEntry.id);
                    setEditingEntry(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Eliminar</span>
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1E2433] hover:bg-[#121621] text-white text-xs font-bold transition-colors"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};