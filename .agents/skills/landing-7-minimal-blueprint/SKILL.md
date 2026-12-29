---
name: landing-7-minimal-blueprint
description: Clean technical blueprint drafting aesthetic on #F5F7FA drafting paper with subtle #003463 ink grid, Red Hat Display + Red Hat Text, zero neon, and crisp GSAP SplitText reveals.
---
# Landing 7 — Minimalist Blueprint

## Strict Anti-AI Rules
- NO dark neon cyber grids, NO glowing lines, NO gradient text, NO pill badges with dots, NO 4 identical hero KPI boxes.
- Feels like a clean **engineering blueprint printed on crisp architectural drafting paper** (`#F5F7FA` with nearly invisible `#003463` 5% line grid).

## Palette & Typography
- Paper Ground: `#F5F7FA` (subtle `background-image` grid at `rgba(0, 52, 99, 0.045)`, `40px` squares).
- Primary Blueprint Ink: `#003463`
- Dark Body Ink: `#1E293B`
- Muted Label: `#4E6981`
- Contrast Band: `#003463` (for client marquee + partners + CTA strip).
- Card Fill: `#FFFFFF` with sharp `1px solid #CBD5E1` border (`border-radius: 2px`).
- Fonts: `Red Hat Display` (600/700/800) + `Red Hat Text` (400/500/600).

## Logo Contrast Rule
Header logo `filter: brightness(0)` on `#F5F7FA`. Client marquee on solid `#003463` band (all 21 white client logos look crisp and authoritative!). Colored partners (`Hikvision`, `Fortinet`, `Lenovo`) placed on dark `#0D111A` cells inside the partners grid.

## Layout (Clean 7 Sections)
1. **Header**: Crisp hairline bar (`bg-[#F5F7FA]/95 border-b border-[#003463]/20`), black logo, clean links, rectangular `#003463` CTA.
2. **Hero**: Centered-left blueprint composition on drafting paper — quiet uppercase index line (`ENSENADA · BAJA CALIFORNIA · DESDE 2010`), bold `Red Hat Display` `data-blur-hero` H1 with `.blur-accent` in `#003463`, concise lead, 2 crisp buttons, and a wide framed architectural photo pair (`infra-fluke-loss.jpg` + `infra-cableado-azul.jpg`) with subtle caption labels.
3. **Client Marquee**: Solid `#003463` full-bleed band with all 21 white client logos (`loading="eager"`).
4. **Especificación de Infraestructura (3 áreas)**: Clean 3-column blueprint sheet cards (`border border-[#003463]/20 bg-white`), crisp image header, concise bulleted specs, partner line.
5. **Desarrollo de Software & Agentes IA**: Horizontal clean blueprint rows separated by `border-b border-[#003463]/20` — `01 Integración con Agentes de IA`, `02 Software a la Medida`, `03 Soluciones Propias` (dashed editable placeholder).
6. **Instalaciones, Equipo y Respaldo**: 3-photo strip (exterior real, team 15 aniversario, reference interior) + 8 official partners row + compact certifications list.
7. **Contacto & Footer**: 2-column technical contact sheet (direct phone, WhatsApp, copy email, address, map, simple form) + solid `#0D111A` footer.

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, cards `data-stagger`, photos `data-clip-reveal`.
