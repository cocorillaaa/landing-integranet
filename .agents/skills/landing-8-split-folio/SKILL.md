---
name: landing-8-split-folio
description: Contemporary agency asymmetric split-folio with sticky left index column and scrolling right narrative column, alternating #0D111A and #FFFFFF, Epilogue + Inter, zero neon.
---
# Landing 8 — Asymmetric Split Folio

## Strict Anti-AI Rules
- NO neon glows, NO aurora blobs, NO gradient text, NO pill badges with dots, NO 4 identical KPI boxes.
- Clean contemporary studio pacing — asymmetric 4/8 sticky columns on desktop, crisp stacked flow on mobile.

## Palette & Typography
- Dark Surface: `#0D111A` (Hero, Marquee, Footer).
- Light Surface: `#FFFFFF` / `#F8FAFC` (Main Split Folio bands).
- Accent: `#003463` on light, `#A0C9EE` on dark, `#4E6981` secondary.
- Fonts: `Epilogue` (display 600/700/800, crisp modern editorial geometry) + `Inter` (body 400/500/600).

## Logo Contrast Rule
Header white logo on `#0D111A`. Client marquee on `#0D111A` band (all 21 white logos native). On light sections, monochrome white partner logos use `filter: brightness(0)`; colored partners (`Hikvision`, `Fortinet`, `Lenovo`) sit in clean `#0D111A` tiles.

## Layout (Clean 7 Sections)
1. **Header**: Quiet `#0D111A` sticky bar, white logo, 5 links, clean rectangular CTA.
2. **Hero**: Deep `#0D111A` asymmetric split (7 cols left headline + 5 cols right clean vertical real photo `/assets/photos/infra-fibra-fusion.jpg`). Large `Epilogue` `data-blur-hero` H1 with `.blur-accent` in `#A0C9EE`, brief intro, crisp white button + subtle text link.
3. **Client Marquee**: Subtle dark band `#111722` with all 21 white client logos (`loading="eager"`).
4. **Infraestructura (Sticky Left / Scrolling Right)**: `#FFFFFF` section. Left sticky column (`lg:sticky lg:top-28`): section title (`Infraestructura certificada.`) + concise summary. Right column: the 3 Infrastructure sub-areas stacked generously with real photo, concise bullets, and partner tags separated by thin rules.
5. **Desarrollo & Agentes IA (Sticky Left / Scrolling Right)**: `#F4F6F9` section. Left sticky column: title (`Desarrollo y Agentes de IA.`) + note about customizable solutions. Right column: 3 clean architectural blocks (`Agentes de IA`, `Software a la Medida`, `Soluciones Propias` dashed editable placeholder).
6. **Oficinas, Equipo & Respaldo**: `#FFFFFF` section with clean 3-photo strip (exterior, team 15 aniversario, reference interior) + 8 official partners + compact certifications list.
7. **Contacto & Footer**: `#0D111A` full-bleed executive closing section (left: bold invitation + direct phone/WhatsApp/copy-email/address/map; right: simple clean form) + compact legal footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, right-column blocks `data-reveal`, imagery `data-clip-reveal`.
