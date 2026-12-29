---
name: landing-4-swiss-grid
description: International Typographic Style (Swiss Grid) with sharp 0px corners, visible 1px architectural grid rules, Archivo + IBM Plex Sans, dramatic #FFFFFF / #003463 / #0D111A blocks, and GSAP clip-path + SplitText reveals.
---
# Landing 4 — Swiss Typographic Grid

## Strict Anti-AI Rules
- NO rounded corners (`border-radius: 0px` everywhere except tiny status dot if needed — actually keep 0px strictly!).
- NO neon glows, NO gradients, NO `bg-clip-text`, NO pill badges above H1.
- NO cloned KPI card strip or clutter widgets.

## Palette & Typography
- Surfaces: `#FFFFFF` (primary grid), `#003463` (corporate blue architectural block), `#0D111A` (dark client marquee + footer), `#F1F5F9` (subtle cell tint).
- Rules: `1px solid #CBD5E1` on light, `1px solid rgba(255,255,255,0.16)` on dark.
- Ink: `#0D111A` on light, `#FFFFFF` on dark.
- Fonts: `Archivo` (display 700/800/900 tight tracking) + `IBM Plex Sans` (body 400/500/600).

## Logo Contrast Rule
Header logo (`filter: brightness(0)` on `#FFFFFF` nav). Client marquee on `#0D111A` dark band (all 21 white logos native). Colored partners (`Hikvision`, `Fortinet`, `Lenovo`) placed on dark `#0D111A` cells; monochrome white partners filtered `brightness(0)` on `#FFFFFF` cells.

## Layout (Clean 7 Sections)
1. **Header**: Rigid hairline bar (`border-b border-[#0D111A]`), left logo cell, middle nav cells, right solid `#003463` CTA cell.
2. **Split-Screen Hero**: Full-width 2-column grid divided by `1px` line — Left: sharp `Archivo` `data-blur-hero` H1 with 1–2 `.blur-accent` words in `#003463`, brief description, solid `#003463` button + outlined button; Right: edge-to-edge real photo (`/assets/photos/infra-fluke-panduit.jpg`) with crisp dark bottom caption bar.
3. **Client Marquee**: Solid `#0D111A` full-bleed band with all 21 white client logos (`loading="eager"`).
4. **Infraestructura — Expandable Hairline Matrix**: 3 clean full-width ruled rows (`01`, `02`, `03` in huge `Archivo` numerals), clicking toggles details (bullets, partners, real PDF photo); first row open by default so content is immediately readable.
5. **Desarrollo & Agentes IA**: Solid `#003463` full-bleed contrast block (white text + `#A0C9EE` `.blur-accent` keyword) containing a sharp 3-cell hairline grid for `Agentes de IA`, `Software a la Medida`, and `Soluciones Propias` (editable placeholder).
6. **Fotografía de Campo + Oficinas + Certificaciones**: Clean hairline mosaic combining Ensenada exterior, team 15 aniversario, office placeholder, and 3 field shots + compact partners/certifications grid.
7. **Contacto & Footer**: 2-column sharp ruled contact hub (direct contact + copy email + Google Map + minimal border-bottom form) + `#0D111A` Swiss 4-column footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, photos `data-clip-reveal`, cells `data-stagger`.
