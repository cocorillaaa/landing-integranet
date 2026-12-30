---
name: landing-11-corporativo-2026
description: Canonical design and engineering guide for Integranet's single corporate Landing Page (/). Faithful matte adaptation of the 2026 Corporate Presentation PDF with seamless folded-triangle vector texture (facet-triangles.svg), blue wireframe hero art, #4E6981 steel panel, >>>> chevrons, 01–04 index, 53 client logos, TruckControl ERP, PVIntegra Cloud, 3 official AI axes, scroll-scrubbed 4-stage AI workflow, and Cloudflare Pages deployment — strictly zero neon and zero AI slop.
---
# Integranet Landing Page — Corporativo 2026

## Aesthetic Direction
Single-page corporate site served directly at `/` (`src/pages/index.astro`), derived from **Integranet — Grupo JFTI Soluciones S.A. de C.V. Perfil Corporativo 2026 PDF** with matte anti-slop craft:
- **Seamless folded-triangle texture** (`withBase('/assets/pdf/facet-triangles.svg')`, `180×180` vector tile) replicating the dark obsidian / slate-blue faceted panels from the PDF across:
  - Hero undertone (`.l11-hero-texture`)
  - Client marquee (`.l11-triangles-band.l11-triangles-subtle`)
  - Methodology divider (`.l11-triangles-band.l11-triangles-soft`)
  - Infrastructure band (`.l11-triangles-band`)
  - Contact section (`.l11-triangles-band.l11-triangles-subtle`)
  - *Keep `SoftwareAI`, `OfficesCerts`, and `<footer>` on calm solid dark surfaces so interactive demos and photography breathe.*
- **Hero cover artwork** (`withBase('/assets/photos/hero-abstract-blue.jpg')`) with disciplined dark `#0D111A` scrim and top-right geometric SVG mosaic (`#A0C9EE` / `#4E6981`).
- **PDF motifs**: `>>>>` chevrons, `01`–`04` mono section indices, and solid `#4E6981` steel-blue contact panel (honoring page 9 of the PDF).
- **Zero AI slop**: No neon blues/greens, no purple gradients, no glowing shadows, no gradient text (`bg-clip-text`), no boxed sparkle/robot icons, no fake skeleton bars, no `transition-all`.

## Palette & Typography
- Primary Canvas: `#0D111A` (`--l11-canvas`) / Deep: `#090D14` (`--l11-canvas-deep`).
- Elevated Surface / Card: `#131C2B` / Alt: `#172235` (`border: 1px solid rgba(160, 201, 238, 0.16)`).
- Official PDF Steel Panel: `#4E6981` (`--l11-steel`).
- Primary Ice Accent: `#A0C9EE` (solid ink/CTA, `#0D111A` text on filled buttons).
- Matte Semantic Ink (UI demos): muted sage `#86CEB0`, muted ochre `#D6B472`, muted terracotta `#D98B82`.
- Demo Surface Ramp (`AgentDemoShowcase` / `PvIntegraDemoShowcase`): `#0A101B` → `#111B2D` → `#131F33` → `#162338` → `#1B2B44` → `#1D2D47` with `border-white/14` hairlines and `#E2E8F0` / `#A8B9CC` copy.
- Fonts: `Plus Jakarta Sans` (display 600/700/800) + `IBM Plex Sans` (body 400/500/600) + `IBM Plex Mono` (strictly for indices & technical labels).

## Section Architecture (`/`)
1. **Header** (`Header.astro`): Sticky `#0D111A/95` hairline bar with white Integranet logo, links (`Software e IA`, `Infraestructura`, `Oficinas`, `Contacto`), rectangular `#A0C9EE` CTA, and mobile drawer.
2. **Hero Tech + IA + Video** (`Hero.astro`): Left (7 cols): `>>>> GRUPO JFTI SOLUCIONES · ENSENADA, B.C.`, bold `<h1>` (`data-blur-hero`) highlighting **agentes de IA**, value prop (`TruckControl ERP`, `PVIntegra Cloud`, desarrollo a la medida, infraestructura certificada), 2 CTAs. Right (5 cols): `<PromoVideoSlot theme="dark" compact />` (`MP4 · 16:9`, controlled by `PROMO_VIDEO.src` in `src/data/integranet.ts`). Inline credentials strip below.
3. **Client Marquee** (`ClientMarquee.astro`): Seamless white PNG marquee of all **53 client logos** (21 Infraestructura + 18 TruckControl + 14 PVIntegra interleaved in `CLIENTS`) over the faceted triangle band.
4. **01 · Desarrollo, ERP y Agentes de IA** (`SoftwareAI.astro`):
   - Balanced 3-column grid (`TruckControl ERP`, `PVIntegra`, `Desarrollos a la Medida e IA`).
   - 3 official AI axes (`Soluciones con IA`, `Integraciones de IA en procesos`, `Creación y gestión de agentes`).
   - **`<AgentDemoShowcase variant="section" rounded={false} />`** placed **outside `[data-reveal]`** so GSAP `ScrollTrigger` `pin: true` has no transformed ancestor. Horizontal scroll-scrubbed 4-stage track (`01 Recepción`, `02 Despacho`, `03 Validación`, `04 Cierre`) with `ease: 'none'`, `scrub: 0.45`, immediate `gsap.set(track, { x: getCenterX(0) })` centering, inactive opacity `0.64`, narrow edge masks (`w-6 lg:w-10`).
   - **`<SoftwareShowcase theme="dark" idPrefix="l11-sw" />`**: Interactive **TruckControl ERP** diagram with zoom + 18 transport logos (`6×3`), plus **`<PvIntegraDemoShowcase />`** (3 stylized PortPro-style views, zero raw screenshots) + 14 PVIntegra logos (`7×2`).
5. **Metodología** (`MethodologyStrip.astro` with `className="l11-triangles-band l11-triangles-soft"`): 4-step lifecycle (*Resolvemos la problemática → Diseñamos la solución → Implementamos con rigor → Seguimiento y consultoría permanente*).
6. **02 · Infraestructura Certificada** (`Infrastructure.astro`): 3 sub-areas backed by real high-res field photos (Reportics gallery) + **8 official partner logos** in uniform `#0D111A` tiles with optical sizing.
7. **03 · Oficinas, Equipo y Certificaciones** (`OfficesCerts.astro`): Ensenada exterior photo, 15 aniversario team photo, interior reference placeholder (`Referencia visual`), 8 certifications, Mission & Vision.
8. **04 · Contacto Corporativo & Footer** (`ContactFooter.astro`): Left `#4E6981` steel panel (`646 206 03 13`, WhatsApp `646 193 41 05`, `contacto@integranetsoluciones.com` with copy button, `SolucionesIntegranet`, Ensenada address + Google Maps embed); right validated contact form with WhatsApp prefill. Deep `#090D14` footer with `pb-24 md:pb-10` clearance for `<FloatingContact />`.

## CRITICAL Technical Rules
- **Stack**: Strictly **Astro 5 + Tailwind CSS v4 + GSAP 3.15.1 + vanilla TypeScript**. NEVER add React or Next.js.
- **No `DemoSwitcher`**: Single production landing page at `/`.
- **GSAP Pin Safety**: Never wrap a `pin: true` `ScrollTrigger` element (`AgentDemoShowcase`) inside an ancestor with CSS `transform` (such as `[data-reveal]`). `overflow-x: clip` is safe; `overflow: hidden` breaks pinning.
- **Paths & Media**: Wrap `/assets/...` paths with `withBase()` from `src/utils/url.ts`. Use `loading="eager" decoding="async"` on above-the-fold and marquee/grid `<img>` tags.
- **Deployment**: Hosted on **Cloudflare Pages** (`https://landing-page-integranet.pages.dev`, `site: 'https://landing-page-integranet.pages.dev'`, `base: '/'`). Do NOT auto-deploy unless explicitly requested by the user.
- **Motion**: Call `initMotion(document, { headlineEffect: 'masked-words-slide' })`. Keep transitions explicit (e.g., `transition-[opacity,transform]`, `transition-colors`).
