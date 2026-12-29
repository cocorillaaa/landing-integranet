---
name: landing-1-obsidian-monograph
description: Mature matte dark editorial monograph (#0D111A / #131926 / #A0C9EE / #4E6981) using Schibsted Grotesk + Inter with zero neon, real photography, and GSAP SplitText blur-to-sharp reveals.
---
# Landing 1 — Obsidian Monograph

## Strict Anti-AI Rules
- NO neon cyan glows (`#059EAF` glows, drop shadows, radial aurora blobs).
- NO gradient text (`bg-clip-text`).
- NO `Space Grotesk`, `Outfit`, `Sora`, or `JetBrains Mono` comment labels (`00 //`).
- NO pill badges with glowing dots above the H1.
- NO 4 identical KPI boxes cloned under the hero.
- NO fake telemetry widgets, glassmorphism, or filler sections.

## Palette & Typography
- Ground: `#0D111A` (primary matte dark), `#131926` (subtle section alternation / flat card surface), `#1C2536` (hairline border).
- Text: `#F1F5F9` headlines, `#CBD5E1` body, `#94A3B8` subtle captions.
- Accents (solid, matte only): `#A0C9EE` (ice blue for `.blur-accent` keyword and subtle links), `#4E6981` (steel blue).
- Fonts: `Schibsted Grotesk` (display 600/700/800) + `Inter` (body 400/500/600).

## Layout (Clean 7 Sections, ~4600–5600px desktop)
1. **Header**: Clean dark bar (`border-b border-[#1C2536]`), official white Integranet logo, 5 quiet nav links, crisp rectangular CTA button (`border` or solid `#A0C9EE` with `#0D111A` ink). Mobile drawer.
2. **Hero**: Asymmetric editorial split — Left: plain uppercase micro-label (`ENSENADA, B.C. · DESDE 2010`), large `data-blur-hero` H1 with 1–2 `.blur-accent` words in `#A0C9EE`, concise 2-line lead, 2 clean actions (primary rectangular `#A0C9EE` btn + quiet text link). Right: real PDF photo (`/assets/photos/infra-fluke-panduit.jpg`) with crisp thin border and understated caption beneath. Single understated inline stat row (`15+ años · 21+ clientes · 24/7 soporte · Fluke`) separated by thin vertical dividers — NOT 4 boxed cards.
3. **Client Marquee**: Calm `#111722` strip, all 21 white client logos (`loading="eager"`), edge-fade masks, pause-on-hover.
4. **Infraestructura (3 áreas)**: Clean interactive tab bar (`01 Conectividad y Fibra`, `02 Seguridad y Automatización`, `03 Servidores, Nube y Soporte`) switching side-by-side detail panel (real PDF photo + concise bullets + partners strip). All 8 partners displayed cleanly (`Lenovo` keeps its color bg).
5. **Desarrollo & Agentes IA**: Quiet 3-column typographic layout with top hairline rule (`border-t`) — `Agentes de IA`, `Software a la Medida`, and `Soluciones Propias` (clearly marked dashed editable placeholder). Zero loud badges.
6. **Oficinas y Respaldo**: 3-photo asymmetric editorial strip (exterior real, equipo 15 aniversario, referencia interior) + concise 2-column Certifications list (REPSE, CANIETI, CI Baja, Hikvision VASP, DC3).
7. **Contacto & Footer**: Clean 2-column layout (direct phone `646 206 03 13`, WhatsApp `646 193 41 05`, copy-email button, Ensenada address + embedded map on left; understated minimal form on right) + crisp footer (`Grupo JFTI Soluciones S.A. de C.V.`).

## Motion
Use `initMotion()` from `../scripts/motion`. H1 uses `data-blur-hero`; every H2 uses `data-blur-reveal` with 1–2 `.blur-accent` words; imagery uses `data-clip-reveal`; grids use `data-stagger`. Never use `text-wrap: balance`.
