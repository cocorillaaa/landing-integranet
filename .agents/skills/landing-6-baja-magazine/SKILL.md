---
name: landing-6-baja-magazine
description: Photo-led industrial editorial monograph with full-bleed real field photography hero, alternating #FFFFFF / #0E1726 spreads, Newsreader serif + Public Sans, and GSAP SplitText reveals.
---
# Landing 6 — Baja Industrial Magazine

## Strict Anti-AI Rules
- NO neon glows, NO aurora blobs, NO gradient text, NO pill badges with dots, NO 4 identical KPI boxes.
- Looks like a printed corporate annual report / industrial magazine brought to life online — photography leads the emotion.

## Palette & Typography
- Navy Spread: `#0E1726`
- White Paper Spread: `#FFFFFF`
- Light Caption Band: `#F3F5F7`
- Accent: `#213C71` (corporate blue on light), `#A0C9EE` (soft ice on dark).
- Fonts: `Newsreader` (optical editorial serif 500/600, italic for `.blur-accent`) + `Public Sans` (clean institutional body 400/500/600).

## Logo Contrast Rule
Header overlays hero photo with subtle dark top gradient so white logo is razor-sharp. Client marquee sits on `#0E1726` (all 21 white logos native). Colored partners (`Hikvision`, `Fortinet`, `Lenovo`) sit in `#0E1726` tiles.

## Layout (Clean 7 Sections)
1. **Header**: Minimal transparent-to-navy sticky bar (`scroll` adds `#0E1726/95` + hairline border), white Integranet logo, clean links, simple rectangular CTA.
2. **Full-Bleed Photographic Hero**: Full-width real field photo (`/assets/photos/infra-cctv-city.jpg` or `/assets/photos/infra-rack-team.jpg` — use `infra-rack-team.jpg` with dark navy editorial scrim `linear-gradient(to top, rgba(14,23,38,0.92), rgba(14,23,38,0.45))`) so headline rests comfortably bottom-left with authentic human technicians in focus! Large `Newsreader` `data-blur-hero` H1 with italic `.blur-accent` keyword in `#A0C9EE`, brief caption, and 2 clean actions.
3. **Client Marquee**: `#0E1726` band directly underneath hero, all 21 white client logos (`loading="eager"`).
4. **Historia & Infraestructura (3 pliegos fotográficos)**: `#FFFFFF` editorial layout alternating image-left / text-right and text-left / image-right for the 3 Infrastructure sub-areas (`infra-fluke-panduit.jpg`, `infra-acceso-hikvision.jpg`, `infra-fibra-fusion.jpg`). Clean hairline rules, zero heavy card boxes.
5. **Desarrollo & Agentes IA**: `#0E1726` contrast spread with `Newsreader` statement + 3 understated hairline columns (`Agentes de IA`, `Software a la Medida`, `Soluciones Propias` dashed editable placeholder).
6. **Oficinas, Equipo & Certificaciones**: `#F3F5F7` spread showcasing the real 15th anniversary team photo large alongside Ensenada office exterior + interior reference placeholder + compact certifications/partners strip.
7. **Contacto & Footer**: Clean 2-column contact spread on `#FFFFFF` (address, phone, WhatsApp, copy email, map, minimal form) + `#0E1726` footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, photos `data-clip-reveal`, text `data-reveal`.
