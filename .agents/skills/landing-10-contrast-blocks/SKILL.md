---
name: landing-10-contrast-blocks
description: Bold flat architectural color blocks (#FFFFFF, #E8F0F8, #003463, #0D111A) with zero gradients, Barlow Condensed + Barlow typography, direct division switcher, and giant typographic closing band.
---
# Landing 10 — Contrast Blocks Studio

## Strict Anti-AI Rules
- NO gradients whatsoever (flat solid color planes ONLY!).
- NO neon glows, NO glassmorphism, NO gradient text, NO pill badges with dots, NO 4 identical KPI boxes.
- Crisp poster-like architectural confidence — strong condensed display type paired with generous solid planes.

## Palette & Typography
- Pure White: `#FFFFFF`
- Soft Ice Block: `#E8F0F8`
- Corporate Navy Block: `#003463`
- Obsidian Block: `#0D111A`
- Secondary Rule: `#4E6981`
- Fonts: `Barlow Condensed` (display 700/800, strong vertical authority) + `Barlow` (body 400/500/600).

## Logo Contrast Rule
Header logo `filter: brightness(0)` on `#FFFFFF`. Client marquee on solid `#0D111A` band (all 21 white client logos native). Colored partners (`Hikvision`, `Fortinet`, `Lenovo`) placed on solid `#0D111A` blocks; monochrome white partners `filter: brightness(0)` on `#FFFFFF`.

## Layout (Clean 7 Sections)
1. **Header**: Solid `#FFFFFF` sticky bar (`border-b border-[#0D111A]/15`), black logo, concise links, solid `#003463` rectangular CTA button.
2. **Hero**: Flat `#E8F0F8` full-width architectural poster block — huge `Barlow Condensed` `data-blur-hero` H1 with `.blur-accent` in solid `#003463`, concise 2-line pitch, solid `#003463` CTA + outlined `#0D111A` button, paired on the right with a clean framed real photo (`/assets/photos/infra-fluke-panduit.jpg`).
3. **Client Marquee**: Solid `#0D111A` full-bleed band with all 21 white client logos (`loading="eager"`).
4. **Switcher Directo: Infraestructura ⇄ Desarrollo & IA**: Solid `#FFFFFF` section featuring a bold 2-tab rectangular switcher (`INFRAESTRUCTURA · 3 ÁREAS` / `DESARROLLO & AGENTES IA`). Showing Infraestructura renders the 3 real-photo area cards cleanly; showing Desarrollo & IA renders `Agentes de IA`, `Software a la Medida`, and `Soluciones Propias` (editable placeholder). (Render both cleanly accessible — or switcher plus compact summary below so every service is immediately scannable even without clicking!)
5. **Banda de Impacto / Certificaciones**: Solid `#003463` full-bleed flat block displaying white typography (`15+ años en Baja California`, REPSE, CANIETI, CI Baja, Hikvision VASP, DC3) + 8 official partners strip.
6. **Oficinas y Equipo + FAQ compacto**: Solid `#E8F0F8` band with clean 3-photo strip (exterior, team 15 aniversario, reference interior) + 4 concise FAQ accordion items.
7. **Contacto & Firma Final**: Solid `#FFFFFF` 2-column contact block (phone, WhatsApp, copy email, address, map, clean flat form) followed by a solid `#0D111A` footer crowned with oversized `"INTEGRANET"` in `Barlow Condensed` (`clamp(4rem, 16vw, 13rem)`).

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, cards `data-stagger`, photos `data-clip-reveal`.
