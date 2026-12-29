---
name: landing-3-navy-serif
description: Executive consulting aesthetic alternating deep midnight navy (#0B1320) and calm ivory paper (#F7F8FA) with Instrument Serif display typography and DM Sans body copy.
---
# Landing 3 — Navy Editorial Serif

## Strict Anti-AI Rules
- NO neon colors, NO glow shadows, NO gradient text, NO tech-bro clichés.
- NO pill badges with dots, NO `00 //` monospace spam, NO cloned KPI cards under hero.
- Feels like a McKinsey / Bain-caliber technology advisory firm based in Baja California.

## Palette & Typography
- Dark Navy: `#0B1320` (hero, client marquee, footer).
- Ivory Paper: `#F7F8FA` / `#FFFFFF` (body sections).
- Steel & Accent: `#003463` (navy accent on light), `#A0C9EE` (soft ice on dark), `#4E6981` (rules & metadata).
- Fonts: `Instrument Serif` (display 400 + italic for `.blur-accent` keyword!) + `DM Sans` (body 400/500/600).

## Logo Contrast Rule
Keep all 21 white client logos on the `#0B1320` navy marquee band. On light sections, apply `filter: brightness(0)` to monochrome white partner logos; wrap colored partners (`Hikvision`, `Fortinet`, `Lenovo`) in crisp `#0B1320` frames.

## Layout (Clean 7 Sections)
1. **Header**: Calm `#0B1320` sticky bar with thin bottom rule, white Integranet logo, quiet nav links, subtle bordered CTA.
2. **Hero**: Deep `#0B1320` centered-left editorial composition with generous vertical breathing room — serif H1 (`data-blur-hero`) mixing roman and italic `.blur-accent` word in `#A0C9EE`, concise 2-line statement, single CTA + subtle scroll link, paired with a clean wide horizontal real photo strip (`/assets/photos/infra-rack-team.jpg`) inset within the container.
3. **Client Marquee**: Subtle top/bottom hairline rules on `#0B1320`, all 21 white client logos (`loading="eager"`).
4. **Infraestructura (3 áreas)**: Calm ivory `#F7F8FA` section with numbered editorial rows (`01`, `02`, `03` in large italic serif numerals) — title, description, concise bullets, and real PDF photograph on the right, separated by `1px` rules (no heavy boxes).
5. **Desarrollo & Agentes IA**: Crisp `#FFFFFF` section with serif heading + 3 clean border-top columns (`Agentes de IA`, `Software a la Medida`, `Soluciones Propias` dashed editable placeholder).
6. **Oficinas y Respaldo**: `#F7F8FA` editorial spread with Ensenada exterior photo, 15th anniversary team photo, interior reference placeholder + Certifications + 8 official partners row.
7. **Contacto & Footer**: Refined 2-column executive inquiry section on `#FFFFFF` (direct details + copy email + minimal map + quiet form) and serene `#0B1320` footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, editorial rows `data-reveal`, images `data-clip-reveal`.
