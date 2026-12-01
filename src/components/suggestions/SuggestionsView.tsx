import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { SuggestionItem } from '@/types/media';

interface SuggestionsViewProps {
  darkMode: boolean;
  suggestions: SuggestionItem[];
  authorName: string;
  onAddSuggestion: (s: SuggestionItem) => void;
}

export const SuggestionsView: React.FC<SuggestionsViewProps> = ({
  darkMode,
  authorName,
  onAddSuggestion,
}) => {
  const [name, setName] = useState(authorName && authorName !== 'Invitado/a' ? authorName : '');
  const [email, setEmail] = useState('');
  const [suggestionText, setSuggestionText] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <section className="max-w-2xl mx-auto py-4 space-y-6">
      <div className="space-y-1.5">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#9E2A2B] dark:text-amber-300">
          SUGERENCIAS
        </span>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold">
          Cuéntanos qué te gustaría ver
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Peticiones de películas o series navideñas, mejoras o comentarios. Las revisamos una a una.
        </p>
      </div>

      <div
        className={`rounded-3xl border p-6 sm:p-8 space-y-5 shadow-xs ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E]'
            : 'bg-white border-[#E9E2D5]'
        }`}
      >
        {sent && (
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> ¡Sugerencia enviada! Gracias por escribirnos.
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!suggestionText.trim()) return;
            const cleanName = name.trim() || 'Invitado/a';
            const cleanEmail = email.trim();
            onAddSuggestion({
              id: String(Date.now()),
              title: suggestionText.trim().slice(0, 60),
              mediaType: 'Película',
              notes: cleanEmail
                ? `${suggestionText.trim()} (Correo: ${cleanEmail})`
                : suggestionText.trim(),
              author: cleanName,
              createdAt: new Date().toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              }),
            });
            setSuggestionText('');
            setEmail('');
            setSent(true);
            setTimeout(() => setSent(false), 3500);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <label className="block text-xs font-bold">Tu nombre (opcional)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                darkMode
                  ? 'bg-[#111814] border-[#27362E] text-white'
                  : 'bg-white border-[#E4DDD0] text-[#1E2923]'
              }`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold">Correo para responderte (opcional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                darkMode
                  ? 'bg-[#111814] border-[#27362E] text-white'
                  : 'bg-white border-[#E4DDD0] text-[#1E2923]'
              }`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold">Tu sugerencia</label>
            <textarea
              rows={4}
              value={suggestionText}
              onChange={(e) => setSuggestionText(e.target.value)}
              placeholder="Escribe aquí tu idea..."
              required
              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                darkMode
                  ? 'bg-[#111814] border-[#27362E] text-white'
                  : 'bg-white border-[#E4DDD0] text-[#1E2923]'
              }`}
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#9E2A2B] hover:bg-[#822021] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Enviar sugerencia</span>
          </button>
        </form>
      </div>
    </section>
  );
};