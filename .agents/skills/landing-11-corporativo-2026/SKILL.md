---
name: landing-11-corporativo-2026
description: Faithful visual adaptation of Integranet's 2026 Corporate Presentation PDF (dark geometric triangle background, blue wireframe cover artwork, #4E6981 steel panels, >>>> chevrons, 01-04 index) leading with AI Agents, TruckControl ERP, PVIntegra, and Promo Video from the very first fold — zero cheesy neon glows.
---
# Landing 11 — Corporativo 2026 · Tech & IA

## Aesthetic Direction
Built directly from the **actual visual assets and design language of the Integranet Perfil Corporativo 2026 PDF**, elevated with modern editorial hierarchy and crisp spacing (no generic AI neon glows, no rainbow gradients, no glassmorphism bubbles):
- Uses the **real dark geometric triangle background** (`withBase('/assets/pdf/bg-triangles-dark.jpg')`) tiled/covered subtly beneath dark sections.
- Uses the **real blue wireframe cover artwork** (`withBase('/assets/photos/hero-abstract-blue.jpg')`) inside the Hero with a disciplined dark `#0D111A` editorial scrim so text is crystal clear.
- Echoes the PDF's **top-right geometric triangle mosaic** (`#A0C9EE` and `#4E6981` crisp SVG triangles), **`>>>>` chevron cues**, **`01`–`04` section indices**, and **solid `#4E6981` steel-blue contact panel** (mirroring page 9 of the PDF).
- **AI & Software FIRST**: Unlike earlier demos that open solely on networking, Landing 11 puts **Agentes de IA, TruckControl ERP, PVIntegra e Infraestructura Certificada** front and center in the Hero, paired directly with the **Promo Video 2026** slot (`<PromoVideoSlot theme="dark" compact />`) right in the initial desktop fold.

## Palette & Typography
- Primary Canvas: `#0D111A` (with subtle `bg-triangles-dark.jpg` texture overlay at ~28–35% opacity).
- Elevated Surface / Card: `#131C2B` (`border: 1px solid rgba(160, 201, 238, 0.16)`).
- Official PDF Steel Panel: `#4E6981` (for the contact metadata card and subtle accents).
- Primary Ice Headline Accent: `#A0C9EE` (solid color — NO `bg-clip-text` gradient text!).
- Body Text: `#E2E8F0` / `#CBD5E1`, Muted: `#94A3B8`.
- Fonts: `Plus Jakarta Sans` (display 700/800) + `IBM Plex Sans` (body 400/500/600) + `IBM Plex Mono` (strictly for `01`–`04` section indices & crisp PDF labels).

## Section Architecture (Clean, Cohesive, PDF-Order)
1. **Header**: Sticky `#0D111A/95` hairline bar with white Integranet logo, clean links (`Software e IA`, `Infraestructura`, `Oficinas`, `Contacto`), rectangular `#A0C9EE` CTA (`#0D111A` ink), and mobile drawer (CTA hidden on `< md` mobile via wrapper `<span>`).
2. **Hero Tech + IA + Video (Above the fold at 1440×900)**: Full-width dark backdrop combining `hero-abstract-blue.jpg` (subtle, darkened) + SVG corner triangle mosaic (`#A0C9EE` / `#4E6981`). Left (7 cols): `>>>> GRUPO JFTI SOLUCIONES · ENSENADA, B.C.`, bold `Plus Jakarta Sans` `<h1>` (`data-blur-hero`) highlighting **agentes de IA**, concise value prop mentioning TruckControl ERP, PVIntegra e Infraestructura certificada, 2 clean actions. Right (5 cols): `<PromoVideoSlot theme="dark" compact />` framed crisply with subtle caption underneath. Clean inline credentials strip below (`15+ años · 21+ clientes · REPSE STPS · Fluke Networks`).
3. **Client Marquee**: Subtle dark band over `bg-triangles-dark.jpg` displaying all 21 white client logos natively (`loading="eager"`).
4. **01 · Desarrollo, ERP y Agentes de IA**: The 3 real pillars (`TruckControl ERP`, `PVIntegra`, `Desarrollos a la Medida e IA`) in crisp hairline cards followed immediately by `<SoftwareShowcase theme="dark" idPrefix="l11-sw" />` (interactive real TruckControl ERP diagram with zoom + PVIntegra cloud architecture).
5. **02 · Infraestructura Certificada (3 áreas)**: Clean 3-column layout with real PDF photos (`infra-fluke-panduit.jpg`, `infra-acceso-hikvision.jpg`, `infra-rack-team.jpg`), crisp bullets, and all 8 official partners inside uniform dark `#0D111A` tiles (with optical sizing so Hikvision, Cisco, Panduit, AWS, UniFi, Fortinet, Dell, and red-bg Lenovo look balanced).
6. **03 · Oficinas, Equipo y Certificaciones**: Real Ensenada exterior photo, real 15 aniversario team photo, interior reference placeholder (tagged `Referencia visual`), and the 8 official certifications list (`CERTIFICATIONS`).
7. **04 · Contacto Corporativo (PDF Page 9 homage) & Footer**: Left steel-blue panel (`#4E6981`) directly honoring page 9 of the PDF (`646 206 03 13`, WhatsApp `646 193 41 05`, `contacto@integranetsoluciones.com` with copy button, `SolucionesIntegranet`, Ensenada address + embedded Google Maps); right clean dark validated contact form. Crisp footer (`Grupo JFTI Soluciones S.A. de C.V.`) with bottom mobile clearance (`pb-24 md:pb-10`), `<DemoSwitcher current={11} />`, and `<FloatingContact />`.

## CRITICAL Technical Rules
- ALWAYS wrap every `/assets/...` path with `withBase()` from `../utils/url` so GitHub Pages subpath (`/landing-integranet/`) works cleanly.
- Set `loading="eager" decoding="async"` on all `<img>` tags.
- Call `initMotion(document, { headlineEffect: 'masked-words-slide' })`.
- Strictly NO React / Next.js. Zero neon glows, zero gradient text.
