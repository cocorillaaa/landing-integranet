# Pendientes por Confirmar y Recopilar — Renovación Web Integranet

Este documento lista lo que ya quedó integrado y lo que sigue pendiente por recopilar/confirmar para la versión final en producción (`integranetsoluciones.com`).

## ✅ Ya integrado en las 2 propuestas finalistas (`/`, `/landing-piloto` y `/landing-softtek`)
- [x] **Eliminadas las propuestas 1 a 10** tras la reunión con dirección; el proyecto quedó consolidado en **Landing Piloto** (`/landing-piloto`, antes Landing 11, con **canvas vertical interactivo único** en azul Integranet junto a los pilares de Software e IA) y **Landing Softtek** (`/landing-softtek`, rediseño ejecutivo inspirado en `softtek.com/es/` con la paleta y contenido real del PDF 2026).
- [x] **Catálogo real de Desarrollo**: **TruckControl ERP** (con Diagrama General oficial ampliable), **PVIntegra** (arquitectura cloud multi-sucursal) y **Desarrollos a la Medida e IA**.
- [x] **Selección curada de 8 clientes de mayor impacto por sistema (24 marcas destacadas visibles en marquee intercalado y cuadrículas `4×2`)** — manteniendo la cifra real de **50+ empresas y comercios atendidos**:
  - **Infraestructura & Corporativo (8 de 21)**: `Fender`, `Sempra Infrastructure`, `Hutchison Ports EIT`, `Crown`, `Nissan Ensenada`, `Gobierno de Baja California`, `Universidad Xochicalco` y `Monte Xanic`.
  - **TruckControl ERP (8 de 18)** + logo oficial circular (`public/assets/software/truckcontrol-logo.png`): `Tecma Group`, `Transportes Santa Lucía`, `Duran Freight Corp`, `DLR Autotransportes`, `BC Logistics`, `LTI Logistics Group`, `NexGen Transportation` e `In Ramírez Logistics`.
  - **PVIntegra (8 de 14)**: `Comex`, `El Mejor Pan de Tecate`, `D'Volada Café & Smoothies`, `El Trailero Taquería`, `Café la Churrería`, `Pacífico Padel Club`, `Mariela's Cake Shop` y `Phone Center`.
  - *(Los otros 29 logos ya procesados y limpios —13 de Infraestructura, 10 de TruckControl y 6 de PVIntegra— permanecen respaldados en `public/assets/` para intercambio inmediato sin afectar el peso ni la carga de la página).*
- [x] **Ciclo integral de acompañamiento (`MethodologyStrip.astro`)**: *Resolvemos la problemática → Diseñamos la solución → Implementamos con rigor → Seguimiento y consultoría permanente*.
- [x] **Landing 11 — Corporativo 2026 · Tech & IA**: fondos geométricos oscuros y arte azul wireframe reales del PDF 2026, IA desde el hero y video promocional en el primer pantallazo.
- [x] **SEO completo y metadatos**: `description`, `keywords`, `canonical`, Open Graph (`1200×630`), Twitter Cards, geo tags de Ensenada, `Schema.org JSON-LD`, `public/robots.txt` y `public/sitemap.xml`.
- [x] **7 fotografías reales de campo en alta resolución** integradas desde la Galería de Evidencias (Reportics) en ambas propuestas finalistas: rack Panduit + Hikvision, charola de fusión de fibra óptica, certificación Fluke Networks Versiv 2, cableado estructurado Cat6, centro de monitoreo CCTV industrial, enlaces satelitales e inalámbricos y panel Panduit Opticom.
- [x] Espacio/reproductor listo para el **video promocional** (`src/components/shared/PromoVideoSlot.astro`, controlado desde `PROMO_VIDEO.src` en `src/data/integranet.ts`).

---

## 1. Clientes y Logos Pendientes (Prioridad)
- [ ] **Clientes restantes de la lista de Rubén sin sitio/logo público descargable** (por si Rubén los comparte en PNG/SVG más adelante): `Setramak` (el sitio `setramak.com.mx` solo tiene el logo incrustado sobre foto de fondo; `setramak.com` presenta error de certificado SSL), `FIQUIN`, `Globalet`, `Miracle`, `NOE`, `Rios Express`, `Sanchotena`, `SBTR`, `Steelers` y `Wilos`.
- [ ] Confirmar que las **24 marcas destacadas** actualmente visibles (8 por división) estén autorizadas para la web pública (y avisar si se desea intercambiar alguna por otro de los 29 logos ya respaldados en `public/assets/`).
- [ ] Solicitar versiones vectoriales (**SVG**) en alta resolución si están disponibles y confirmar si existen **testimonios actuales**.

## 2. Video Promocional y Material de Software
- [ ] **Archivo final del video promocional con IA** (`.mp4` / `.webm` optimizado): colocar en `public/assets/video/` y asignar su ruta en `PROMO_VIDEO.src` dentro de `src/data/integranet.ts`.
- [ ] Compartir los 2 PDFs completos de TruckControl (`TruckControl2024b.pdf` y `Truck Control 2022 V4.pdf`) si se desea ampliar el detalle o incluir capturas de pantalla adicionales.
- [ ] Definir el enfoque concreto de **Agentes de IA** (casos de uso reales, demos o métricas) que acuerde el equipo de Desarrollo.

## 3. Área de Infraestructura
- [ ] Confirmar los **nombres oficiales exactos de las 3 sub-áreas** de Infraestructura.
- [ ] Confirmar si falta algún servicio adicional o certificación reciente no incluida en el PDF 2026.

## 4. Fotografía y Activos Visuales
- [x] **Fotografías reales de campo en alta resolución** (fibra óptica, racks Panduit, certificación Fluke Networks Versiv 2, cableado Cat6, centro de monitoreo CCTV y enlaces inalámbricos) integradas desde la Galería de Evidencias (Reportics) en `Landing Piloto` y `Landing Softtek`.
- [ ] **Fotografías reales de interiores de oficina de Integranet Ensenada** (recepción, áreas de ingeniería, sala de juntas, área de Desarrollo) para reemplazar `public/assets/placeholders/office-interior-collab.jpg` — la galería de Reportics solo contiene evidencias de campo en sitio de clientes, no fotos internas de las oficinas de Integranet.
- [ ] Fotografía actualizada de la **fachada exterior** en alta resolución (la actual del PDF es `640×385`).

## 5. Contacto, Legal y SEO de Producción
- [ ] **Confirmar Código Postal oficial**: el Perfil Corporativo 2026 indica C.P. **`22887`** y el PDF de PVIntegra 2025 indica C.P. **`22880`** (`Isla Santa Catalina #198, Fracc. Nueva Ensenada`).
- [ ] Confirmar **horarios oficiales de atención** y enlaces de redes sociales adicionales (LinkedIn, Instagram, YouTube).
- [ ] Redactar/publicar **Aviso de Privacidad** y Términos de Uso (en el sitio anterior devolvía 404).
- [ ] Confirmar el **correo receptor definitivo** del formulario de contacto y la integración de envío real (SMTP / Resend / Formspree / CRM).
- [ ] Al migrar al dominio final `https://integranetsoluciones.com`, actualizar `site` en `astro.config.mjs`, `public/robots.txt`, `public/sitemap.xml` y dar de alta el sitemap en Google Search Console.
