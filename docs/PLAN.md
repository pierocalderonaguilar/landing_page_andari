# Plan — Landing page de Andari

## Contexto

Andari es una consultora que vende software a medida, automatización y agentes de IA a PyMEs. Hoy no existe presencia web: `C:\Andari\Landing_page` está vacío. El objetivo de esta entrega es una landing page de una sola página, **solo UI**, que sirva como pieza comercial y punto de partida: comunicar la propuesta de valor, dar prueba social y llevar a una llamada de descubrimiento.

Decisiones ya acordadas:
- **Idioma:** español neutro/LatAm.
- **Estética:** fiel a la referencia adjunta — hero azul profundo con gradiente de malla, resto en fondo claro (#F7F8FA), cards blancas con sombras suaves, acento azul eléctrico.
- **Scope:** set core de secciones (sin casos de éxito, testimonios ni precios en esta iteración).
- **Sin backend:** los CTAs y el formulario son visuales; sin API routes, sin envío de datos, sin DB.

---

## Stack y versiones

| Pieza | Versión / decisión |
|---|---|
| Next.js | 14.2.x, App Router, `src/` directory |
| TypeScript | 5.x, `strict: true` |
| Tailwind CSS | 3.4.x (v3, no v4 — es lo que espera el CLI de shadcn/ui para Next 14) |
| shadcn/ui | Estilo `new-york`, base color `slate`, variables CSS activadas |
| Framer Motion | `framer-motion@^11` |
| Iconos | `lucide-react` (viene con shadcn) |
| Logos de marcas | `simple-icons` — importar iconos individuales (`import { siNextdotjs } from "simple-icons"`) para no arrastrar el paquete completo al bundle |
| Fuente | `next/font` con Inter (variable), fallback del sistema |

Componentes de shadcn a instalar: `button`, `card`, `badge`, `accordion`, `separator`, `sheet` (menú móvil), `input`, `textarea`, `label`.

---

## Estructura de archivos

```
src/
  app/
    layout.tsx            # fuente, metadata, <body> con bg base
    page.tsx              # compone las secciones en orden
    globals.css           # tokens Tailwind + variables shadcn + utilidades de gradiente
  components/
    sections/
      navbar.tsx
      hero.tsx
      tech-stack.tsx      # métricas + logos del stack tecnológico
      problems.tsx
      services.tsx
      process.tsx
      cta.tsx
      footer.tsx
    shared/
      section-wrapper.tsx # <section> con padding e id consistentes
      eyebrow.tsx         # "● NUESTRAS SOLUCIONES" (punto + texto azul en mayúsculas)
      section-heading.tsx # eyebrow + h2 + subtítulo
      reveal.tsx          # wrapper Framer Motion: fade+rise on scroll
      gradient-mesh.tsx   # fondo decorativo del hero (divs con blur, sin imágenes)
      brand-icon.tsx      # renderiza un icono de simple-icons como SVG
      whatsapp-fab.tsx    # botón flotante fijo
    ui/                   # generado por shadcn, no editar a mano
  content/
    site.ts               # TODO el copy y los datos, tipados
  lib/
    utils.ts              # cn() de shadcn
    motion.ts             # variants compartidas de Framer Motion
```

**Regla clave:** ningún texto hardcodeado dentro de los componentes de sección. Todo el copy vive en `src/content/site.ts` con tipos explícitos. Esto hace trivial ajustar mensajes o añadir i18n después.

---

## Sistema de diseño (`globals.css` + `tailwind.config.ts`)

Extender el theme de Tailwind con tokens semánticos en vez de usar colores crudos por todos lados:

- `brand.950` `#0A1F44` → `brand.500` `#2563EB` → `brand.400` `#3B82F6` (azul eléctrico, acento)
- `surface` `#F7F8FA` (fondo de página), `surface-card` `#FFFFFF`
- `ink` `#0B1220` (títulos), `ink-muted` `#5B6478` (body)
- Sombra custom `shadow-card`: `0 1px 2px rgb(16 24 40 / 0.04), 0 8px 24px -8px rgb(16 24 40 / 0.08)`
- Radio base `rounded-2xl` para cards, `rounded-full` para pills y botones del nav

Tipografía: escala fluida con `clamp()` para el H1 del hero (`clamp(2.5rem, 6vw, 4.5rem)`), tracking negativo (`-0.02em`) en títulos.

El gradiente del hero se construye con CSS puro en `gradient-mesh.tsx` — dos o tres `div` absolutos con `bg-[radial-gradient(...)]` y `blur-3xl` sobre una base `bg-brand-950`, más un overlay de líneas diagonales sutiles (`opacity-[0.07]`). Sin assets de imagen, así no dependemos de archivos externos.

---

## Secciones

1. **Navbar** — Sticky, transparente sobre el hero y con `backdrop-blur` + fondo sólido tras ~80px de scroll (`useScroll` de Framer Motion). Logo Andari a la izquierda, pill de navegación centrada con fondo semitransparente, botón "Agendar llamada" a la derecha. En móvil: `Sheet` de shadcn.

2. **Hero** — Ocupa ~90vh sobre el gradiente azul. H1 a dos líneas, con salto de línea **real** (no dependiente del ancho del viewport) después de la coma:

   > Automatiza tu negocio en 30 días,
   > no en 6 meses

   En `site.ts` se guarda como array de líneas (`["Automatiza tu negocio en 30 días,", "no en 6 meses"]`) y el componente las renderiza en `<span className="block">` separados — así el quiebre se respeta en desktop y en móvil colapsa de forma natural. Debajo: subtítulo y dos CTAs, primario sólido blanco y secundario `ghost` con borde, ambos con icono `ArrowUpRight`. Entrada animada en cascada (stagger de 0.08s).

3. **Stack tecnológico + métricas** — Fondo claro. **Sin logos de clientes placeholder.** Columna izquierda: eyebrow `● NUESTRO STACK TECNOLÓGICO` + H2 "Herramientas probadas por millones de empresas" + párrafo de respaldo. Columna derecha: dos cards de métrica (número grande en azul + descripción).

   Debajo, grid de logos del stack — Next.js, TypeScript, PostgreSQL, AWS, Vercel, OpenAI, WhatsApp Business API y Stripe — vía `simple-icons`. El helper `brand-icon.tsx` recibe el slug y renderiza `<svg viewBox="0 0 24 24"><path d={icon.path} /></svg>` con `fill="currentColor"`, de modo que el color se controla con clases Tailwind: monocromo `text-ink-muted/60` en reposo, `hover:text-[#hex]` usando el `icon.hex` oficial de cada marca. Grid de 4 columnas en desktop, 2 en móvil.

   Nota: `simple-icons` no trae un icono propio de "WhatsApp Business API" — se usa `siWhatsapp` con la etiqueta de texto "WhatsApp Business API" debajo.

4. **Problemas** — "Los problemas más comunes en las PyMEs": 3–4 cards con icono, título y descripción (procesos manuales, datos dispersos, atención al cliente saturada, software que no escala).

5. **Servicios** — El bloque más importante. Grid asimétrico tipo bento de 3 cards grandes: *Software a medida*, *Automatización de procesos*, *Agentes de IA*. Cada card lleva una ilustración construida con divs/badges flotantes (como los diagramas de la referencia), no imágenes. Animación de hover sutil (elevación de sombra + traslación 2px).

6. **Proceso** — 4 pasos numerados en timeline horizontal (vertical en móvil): Diagnóstico → Diseño → Desarrollo → Soporte. Línea conectora animada con `whileInView`.

7. **CTA final** — Banda ancha con el gradiente azul, título, subtítulo y botón. Incluye un formulario de contacto **puramente visual** (nombre, email, empresa, mensaje) con `onSubmit={(e) => e.preventDefault()}` y un `TODO` marcando dónde irá la integración.

8. **Footer** — Logo, tagline, columnas de enlaces, datos de contacto, redes, copyright.

9. **Botón flotante de WhatsApp** (`whatsapp-fab.tsx`) — Fijo en la esquina inferior derecha, visible en todas las secciones. Se monta una sola vez en `layout.tsx`, fuera de `page.tsx`, para que no dependa del scroll de ninguna sección.

   - `fixed bottom-6 right-6 z-50`, 56px (`h-14 w-14`), `rounded-full shadow-lg`
   - `bg-[#25D366]`, icono `MessageCircle` de `lucide-react` en blanco
   - Link: `https://wa.me/51983791910?text=Hola%20Andari,%20quisiera%20agendar%20una%20demo`, con `target="_blank"` y `rel="noopener noreferrer"`
   - Pulse sutil en hover: anillo `absolute inset-0 rounded-full bg-[#25D366] opacity-0 group-hover:animate-ping group-hover:opacity-75`, con el icono por encima (`relative`)
   - Accesibilidad: `aria-label="Escríbenos por WhatsApp"`. El `animate-ping` se desactiva bajo `prefers-reduced-motion` mediante la variante `motion-reduce:animate-none`.

---

## Animación

Todo centralizado en `src/lib/motion.ts` con tres variants reutilizables: `fadeUp`, `staggerContainer`, `scaleIn`. Reglas:

- Las secciones usan `<Reveal>` con `whileInView` y `viewport={{ once: true, margin: "-100px" }}`.
- Duraciones cortas (0.4–0.6s), easing `[0.22, 1, 0.36, 1]`.
- Respetar `prefers-reduced-motion` vía el hook `useReducedMotion` de Framer Motion en `Reveal`.
- Solo los componentes que animan llevan `"use client"`; el resto quedan como Server Components.

---

## Orden de ejecución

0. Preparar el repo para poder relanzar `ultraplan` (falló por falta de git):
   - `git init` en `C:\Andari\Landing_page`.
   - Guardar este plan en `docs/PLAN.md`.
   - `.gitignore` para Node/Next (`node_modules`, `.next`, `.env*`, `out`).
   - Commit inicial con el plan.
   - **Pausa aquí** para que puedas relanzar `ultraplan`, si aún quieres refinarlo en la nube.
1. Scaffold: `create-next-app` (TS, Tailwind, App Router, `src/`, alias `@/*`) + `shadcn init` + instalar componentes + `framer-motion`.
2. Sistema de diseño: `tailwind.config.ts`, `globals.css`, fuente en `layout.tsx`, metadata y Open Graph.
3. Primitivos compartidos: `utils`, `motion.ts`, `section-wrapper`, `eyebrow`, `section-heading`, `reveal`, `gradient-mesh`.
4. Contenido: `src/content/site.ts` con todo el copy en español.
5. Secciones en orden de impacto: Navbar → Hero → Servicios → Stack tecnológico → Problemas → Proceso → CTA → Footer → FAB de WhatsApp.
6. Composición en `page.tsx` y pulido responsive.

---

## Verificación

- `npm run dev` y revisar en `localhost:3000` a 375px, 768px, 1280px y 1920px — ninguna sección debe provocar scroll horizontal.
- `npm run build` y `npm run lint` sin errores ni warnings de TypeScript.
- Navegación por teclado: tabular la página completa: todos los CTAs, enlaces del nav y campos del formulario deben tener foco visible.
- Activar "Reducir movimiento" en el SO y confirmar que el contenido aparece sin animarse y que el pulse del FAB no corre.
- Verificar que el H1 del hero rompe línea exactamente después de "30 días," en todos los anchos.
- Hacer clic en el FAB y confirmar que abre WhatsApp con el mensaje precargado; comprobar en móvil que no tapa el CTA del footer.
- Lighthouse en modo desktop: objetivo ≥90 en Performance y Accessibility.

## Fuera de scope (siguiente iteración)

Envío real del formulario, casos de éxito, testimonios, precios, blog, analítica e i18n.
