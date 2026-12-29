---
name: landing-9-monochrome-luxury
description: Restrained corporate holding aesthetic for Grupo JFTI Soluciones in near-monochrome deep navy (#0A0F1A / #141B29), pure white, and ice-silver (#B8D0E8) with Cormorant Garamond + Work Sans.
---
# Landing 9 — Monochrome Navy Luxury

## Strict Anti-AI Rules
- NO neon colors, NO glowing borders, NO gradient text, NO tech-bro clichés, NO pill badges with dots, NO 4 identical KPI boxes.
- Feels like a flagship corporate holding company — sculptural serif display type, serene whitespace, muted silver-ice accents.

## Palette & Typography
- Primary Obsidian Navy: `#0A0F1A`
- Secondary Deep Panel: `#141B29`
- Crisp Light Contrast Band: `#FFFFFF` (used cleanly for Offices & Contact to give rhythm and executive legibility).
- Ice-Silver Accent: `#B8D0E8` (on dark), `#003463` (on light).
- Fonts: `Cormorant Garamond` (display 500/600, italic for `.blur-accent`) + `Work Sans` (refined body 300/400/500/600).

## Logo Contrast Rule
All 21 white client logos on `#0A0F1A` dark marquee band. In light `#FFFFFF` sections, monochrome white partner logos use `filter: brightness(0)`; colored partners (`Hikvision`, `Fortinet`, `Lenovo`) sit in `#0A0F1A` refined frames.

## Layout (Clean 7 Sections)
1. **Header**: Whisper-quiet `#0A0F1A` sticky header with hairline bottom border, white logo, airy tracked links, understated outlined CTA.
2. **Hero**: Serene `#0A0F1A` centered editorial opening — wide `Cormorant Garamond` `data-blur-hero` H1 (`Infraestructura y software de larga escala.`, italic `.blur-accent` keyword in `#B8D0E8`), concise 2-line subtitle, two quiet buttons, and below it a wide uncluttered real photograph (`/assets/photos/office-exterior.jpg` framed softly with a dark caption strip showing *Ensenada, Baja California · Desde 2010*).
3. **Client Marquee**: Subtle `#0E1522` strip with top/bottom thin lines, all 21 white client logos (`loading="eager"`).
4. **Infraestructura (3 pilares)**: `#0A0F1A` calm horizontal ruled rows (`I`, `II`, `III` in graceful serif numerals) with concise description, bullet list, and crisp real photo thumbnail per area.
5. **Desarrollo & Agentes IA**: `#141B29` serene spread featuring large italic serif statement + 3 understated border-top columns (`Agentes de IA`, `Software a la Medida`, `Soluciones Propias` dashed editable placeholder).
6. **Equipo, Instalaciones & Alianzas**: `#FFFFFF` crisp daylight band featuring the real 15th anniversary team photo, interior reference placeholder, infrastructure field photo + Certifications + 8 official partners row.
7. **Contacto & Footer**: `#FFFFFF` refined 2-column executive inquiry section (direct contact, copy email, map, minimal bottom-border form) + `#0A0F1A` centered minimal legal footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, blocks `data-reveal`, photos `data-clip-reveal`.
