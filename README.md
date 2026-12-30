# Integranet — Landing Page Corporativa 2026

Sitio web corporativo de **Integranet (`Grupo JFTI Soluciones S.A. de C.V.`)**, en Ensenada, Baja California, México.

- **Producción (Cloudflare Pages):** https://landing-page-integranet.pages.dev
- **Repositorio:** https://github.com/cocorillaaa/landing-integranet
- **Pendientes de contenido y producción:** ver [PENDIENTES.md](./PENDIENTES.md)

## Stack

- **Astro 5** (salida estática)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP 3.15.1** + **ScrollTrigger** (sin React ni Next.js)
- **TypeScript**

## Qué incluye la landing page

- **Hero corporativo + espacio para video promocional (`MP4 · 16:9`)**: presenta Infraestructura certificada, TruckControl ERP, PVIntegra Cloud y agentes de IA desde el primer pantallazo.
- **Marquee infinito de clientes**: 53 marcas reales integradas (21 Infraestructura, 18 TruckControl y 14 PVIntegra).
- **Desarrollo, ERP e Inteligencia Artificial**:
  - 3 pilares principales (`TruckControl ERP`, `PVIntegra` y `Desarrollos a la Medida e IA`).
  - 3 ejes oficiales de IA (*Soluciones con IA*, *Integraciones de IA en procesos*, *Creación y gestión de agentes*).
  - **Flujo operativo automatizado de 4 etapas con scroll horizontal** (`ScrollTrigger` con `pin` y `scrub`) en `AgentDemoShowcase.astro`.
  - **Diagrama general de TruckControl ERP ampliable** y **demostración interactiva estilizada de PVIntegra Cloud** (sin capturas crudas).
- **Metodología integral**: ciclo en 4 fases (*Resolvemos la problemática → Diseñamos la solución → Implementamos con rigor → Seguimiento y consultoría permanente*).
- **Infraestructura certificada**: 3 divisiones con fotografías reales de campo en alta resolución y 8 partners oficiales (`Panduit`, `Cisco`, `UniFi`, `Hikvision`, `Fortinet`, `AWS`, `Dell Technologies`, `Lenovo`).
- **Oficinas, equipo y certificaciones**: galería, 8 acreditaciones, misión y visión.
- **Contacto corporativo**: panel azul acero (`#4E6981`) con teléfono, WhatsApp, copia de correo, mapa embebido de Google Maps y formulario validado con prellenado a WhatsApp.
- **Identidad visual PDF 2026**: paleta oscura mate sin neón, textura vectorial de triángulos facetados sin costuras (`public/assets/pdf/facet-triangles.svg`) y tipografías `Plus Jakarta Sans`, `IBM Plex Sans` e `IBM Plex Mono`.
- **SEO completo**: `canonical`, Open Graph (`1200×630`), Twitter Cards, geo tags de Ensenada, `Schema.org JSON-LD`, `robots.txt` y `sitemap.xml`.

## Estructura del proyecto

```text
├── public/
│   ├── assets/
│   │   ├── brand/            # Logo oficial Integranet
│   │   ├── clients/          # 53 logos reales para marquee general
│   │   ├── clients-truck/    # 18 logos de TruckControl ERP
│   │   ├── clients-pv/       # 14 logos de PVIntegra
│   │   ├── partners/         # 8 partners oficiales
│   │   ├── pdf/              # Texturas del Perfil Corporativo 2026 (facet-triangles.svg)
│   │   ├── photos/           # Fotografías de campo, oficina y equipo
│   │   ├── placeholders/     # Referencia visual temporal de interiores
│   │   └── software/         # Diagrama y logo de TruckControl ERP
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── landing-11/       # Secciones de la landing (Header, Hero, Marquee, SoftwareAI, Infra, Oficinas, Contacto)
│   │   └── shared/           # Componentes reutilizables (AgentDemoShowcase, PvIntegraDemoShowcase, SoftwareShowcase, MethodologyStrip, PromoVideoSlot, FloatingContact)
│   ├── data/integranet.ts    # Fuente única de datos, servicios, clientes, contacto y video
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro     # Página principal (/)
│   ├── scripts/motion.ts     # Coreografía GSAP
│   ├── styles/               # Tailwind v4 y estilos de la landing (landing-11.css)
│   └── utils/url.ts          # Helper withBase()
├── .agents/skills/           # Skills vigentes del proyecto (GSAP + landing-11-corporativo-2026)
├── astro.config.mjs
└── PENDIENTES.md
```

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321/
npm run check    # Verificación de tipos y diagnóstico Astro
npm run build    # Compila el sitio estático en dist/
npm run preview  # Previsualiza el build local
```

## Despliegue en Cloudflare Pages

Configuración definida en `astro.config.mjs` (`site: 'https://landing-page-integranet.pages.dev'`, `base: '/'`).

**Despliegue automático en cada `push` a `main`:**
El workflow [`.github/workflows/deploy-cloudflare.yml`](./.github/workflows/deploy-cloudflare.yml) ejecuta `npm ci`, `npm run check`, `npm run build` y publica `dist/` a producción en Cloudflare Pages (`landing-page-integranet`, rama `main`).

Requiere estos secrets en GitHub (**Settings → Secrets and variables → Actions**):

- `CLOUDFLARE_ACCOUNT_ID`: ID de la cuenta de Cloudflare.
- `CLOUDFLARE_API_TOKEN`: Account API Token con permiso `Account · Cloudflare Pages · Edit`.

**Despliegue manual directo desde terminal (Wrangler, opcional):**

```bash
npm run build
npx wrangler@latest pages deploy dist --project-name=landing-page-integranet --branch=main
```

## Personalizar video promocional y datos

Todo el contenido principal vive en `src/data/integranet.ts`. Para adjuntar el video promocional definitivo:

1. Copia el archivo optimizado (`.mp4` / `.webm`) dentro de `public/assets/video/`.
2. Asigna la ruta en `PROMO_VIDEO.src` dentro de `src/data/integranet.ts`.
3. Vuelve a compilar y desplegar.

## Skills del proyecto

En `.agents/skills/` se mantienen únicamente los skills vigentes:

- `landing-11-corporativo-2026` — Guía de diseño, paleta, arquitectura y reglas técnicas de esta landing.
- `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance` — Referencias oficiales de GSAP.
