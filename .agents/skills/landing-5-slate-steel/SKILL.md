---
name: landing-5-slate-steel
description: Mid-dark architectural steel palette derived directly from the PDF's steel blue (#1B2638 / #24344D / #4E6981 / #A0C9EE) with Hanken Grotesk + Source Sans 3 and clean interactive division explorer.
---
# Landing 5 — Slate & Steel Studio

## Strict Anti-AI Rules
- NO harsh pitch-black neon aesthetic, NO glowing borders, NO aurora blobs, NO gradient text.
- Uses the **actual warm steel-blue surface family** of the Integranet 2026 PDF (`#1B2638`, `#24344D`, `#4E6981`) for a unique mid-dark architectural tone — neither pure white nor obsidian black.
- NO pill badge with dot above H1, NO 4 identical KPI boxes, NO clutter widgets.

## Palette & Typography
- Primary Canvas: `#1B2638` (deep steel slate).
- Alternate Section: `#24344D` (elevated slate).
- Accent Block / Hairline: `#4E6981` (official PDF steel panel).
- Text: `#F8FAFC` headings, `#DCE6F2` body, `#A0C9EE` accent keyword & links.
- Button Primary: solid `#FFFFFF` with `#1B2638` text (super crisp, non-AI!).
- Fonts: `Hanken Grotesk` (display 600/700/800) + `Source Sans 3` (body 400/500/600).

## Logo Contrast Rule
All 21 white client logos and the white Integranet logo shine naturally on `#1B2638` / `#24344D` without harsh filters. Keep Lenovo/Hikvision/Fortinet clean on `#141D2B` recessed slots.

## Layout (Clean 7 Sections)
1. **Header**: Quiet `#1B2638` sticky bar with `border-b border-white/10`, white Integranet logo, clean links, rectangular white CTA button.
2. **Hero**: Editorial 2-column layout — Left: understated uppercase text (`Ensenada, Baja California`), `data-blur-hero` H1 with `.blur-accent` in `#A0C9EE`, brief intro, primary white CTA + quiet secondary link. Right: clean real photo (`/assets/photos/infra-cableado-azul.jpg`) paired with quiet stacked office exterior thumbnail (`/assets/photos/office-exterior.jpg`).
3. **Client Marquee**: Recessed `#141D2B` band with all 21 white client logos (`loading="eager"`).
4. **Explorador de Divisiones (Infraestructura ⇄ Desarrollo & IA)**: Clean horizontal underline tab switcher (4 tabs: `Conectividad`, `Seguridad y Energía`, `Servidores y Soporte`, `Desarrollo & Agentes IA`) rendering a crisp 2-column side-by-side layout with real photo/copy and concise checklist.
5. **Soluciones de Desarrollo & IA (Resumen directo)**: Clean 3-column border-top editorial section clearly presenting `Agentes de IA`, `Software a la Medida`, and `Soluciones Propias` (editable placeholder).
6. **Oficinas, Equipo y Partners**: Calm `#24344D` band with 3-photo strip (exterior, team 15 aniversario, reference interior), 8 official partners row, and compact certifications list.
7. **Contacto & Footer**: 2-column steel-ruled contact hub (phone, WhatsApp, email with copy button, Ensenada address, map, simple form) + clean footer (`Grupo JFTI Soluciones S.A. de C.V.`).

## Motion
Use `initMotion()` from `../scripts/motion`. H1 `data-blur-hero`, H2 `data-blur-reveal`, content `data-reveal`, images `data-clip-reveal`.
