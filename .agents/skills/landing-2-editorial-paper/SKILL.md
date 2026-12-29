---
name: landing-2-editorial-paper
description: Spacious light-mode editorial paper layout directly inspired by pixzelle.mx's human craft (#FFFFFF / #F8F9FA / #003463 / #4E6981) with Plus Jakarta Sans + Inter and GSAP SplitText blur-to-sharp reveals.
---
# Landing 2 — Editorial Warm Paper

## Strict Anti-AI Rules
- NO neon glows, NO aurora gradients, NO gradient text (`bg-clip-text`).
- NO pills with glowing dots, NO `00 //` mono labels, NO 4 identical hero KPI boxes.
- NO excessive rounded-2xl bubbly cards — use **crisp 2px corners**, 1px hairline borders (`#E2E8F0`), and flat offset architectural shadow (`5px 5px 0 rgba(13,17,26,0.05)`) like `pixzelle.mx`.

## Palette & Typography
- Alternate cleanly between `#FFFFFF` and `#F6F8FA` sections for effortless separation.
- Ink: `#111827` headings, `#374151` body, `#6B7280` secondary.
- Accents: `#003463` corporate navy (primary CTAs + `.blur-accent` keywords), `#4E6981` steel blue.
- Hairlines: `#E2E8F0`.
- Fonts: `Plus Jakarta Sans` (display 600/700/800) + `Inter` (body 400/500/600).
- **Gutter**: Generous horizontal breathing room (`px-6 lg:px-[7%] xl:px-[8.33%]`) and clean `py-16 lg:py-24`.

## Logo Contrast Rule
On light `#FFFFFF`/`#F6F8FA` backgrounds, apply `filter: brightness(0)` to `integranet-logo-white.png`, ALL 21 client logos, and monochrome white partner logos (`Cisco`, `Panduit`, `AWS`, `UniFi`, `Dell Technologies`). Wrap colored/non-monochrome partners (`Hikvision`, `Fortinet`, `Lenovo`) inside a sleek `#0D111A` flat frame so all 8 partners look razor-sharp.

## Layout (Clean 7 Sections)
1. **Header**: Pure white sticky hairline header (`border-b border-[#E2E8F0]`), black-filtered Integranet logo, clean links, rectangular `#003463` CTA.
2. **Hero**: Editorial 12-col split — Left: plain eyebrow (`Ensenada, Baja California · Desde 2010`), large `data-blur-hero` H1 with 1–2 `.blur-accent` words in `#003463`, concise lead, rectangular CTA + quiet link. Right: clean interactive **Reto → Solución** card modeled after `pixzelle.mx` (4 quiet role tabs: `Director de TI`, `Operaciones`, `Seguridad`, `Dirección General`) with top animated active rule (`#003463`).
3. **Client Marquee**: `#F6F8FA` band, all 21 monochrome `brightness(0)` logos (`loading="eager"`), opacity `0.7` hover `1`.
4. **Infraestructura (3 áreas)**: 3-column architectural hairline cards with top hover bar (`scaleX(0→1)` in `#003463`), real photo thumbnail per area, crisp bullets + clean Partners bar below.
5. **Desarrollo & Agentes IA**: Alternating `#F6F8FA` band with editorial split + 3 crisp hairline modules (Agentes de IA, Software a la Medida, Soluciones Propias editable placeholder).
6. **Oficinas, Equipo y Certificaciones**: 3-photo gallery + compact single-column-bordered certifications list.
7. **FAQ compacto + Contacto + Footer with giant cropped `"integranet"` wordmark** (`clamp(4rem, 17vw, 15rem)` in `#003463` / `#111827`).

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, all H2 `data-blur-reveal`, cards `data-stagger`, photos `data-clip-reveal`.
