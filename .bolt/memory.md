# Project memory

## Product intent & audience

- App navideña exclusiva de **series y películas de Navidad**; los libros/novelas se eliminaron por completo.
- Público: fans de contenido audiovisual navideño.
- Funcionalidades: catálogo, calendario de estrenos, panel de administración, fichas de detalle/edición, tarjeta de contenido y sugerencias.
- Servicio de multimedia ya no integra Open Library/Google Books; recupera solo series/películas.

## Brand personality & voice

- Tono festivo, navideño y elegante.
- UI en español.
- Diseño "beautiful, not cookie cutter" y digno de producción (ver `.bolt/prompt`).

## Visual design & UX direction

- Hero: `heroTitle` y `heroSubtitle` ocupan todo el ancho disponible, sin limitador de ancho.
- Nieve: efecto global al activarse — overlay en toda la pantalla con `pointer-events-none` para no bloquear clics; no limitado al hero.
- Logo SVG: ramas de muérdago con bayas rojas, chimenea con llama cálida, dos copos de nieve y marco dorado elegante.
- Paleta festiva inferida: dorado, rojo y elementos navideños.

## Decisions, constraints & rationale

- Stack: vite-react + Tailwind + lucide-react + alias `@/` → `src/` (ver `.bolt/prompt`).
- Se eliminó la pestaña "Libros" del menú y los campos de autor, editorial y novela de edición, detalle, calendario, administración y sugerencias.
- El servicio de multimedia no carga novelas.
- Build verificado tras los cambios de este turno.

## Open questions & assumptions

- ¿Fuente de datos de series/películas: seed local, API (p. ej. TMDb) o mixta? No confirmado.
- ¿Persistencia del panel de administración (localStorage vs backend)? No confirmado.
- ¿El toggle de nieve persiste entre sesiones? No confirmado.