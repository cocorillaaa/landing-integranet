# Pendientes por Confirmar y Recopilar — Renovación Web Integranet

Este documento lista lo que ya quedó integrado y lo que sigue pendiente por recopilar/confirmar para la versión final en producción (`integranetsoluciones.com`).

## ✅ Ya integrado en las 11 propuestas (`/` y `/landing-1` a `/landing-11`)
- [x] **Catálogo real de Desarrollo**: **TruckControl ERP** (con Diagrama General oficial ampliable), **PVIntegra** (arquitectura cloud multi-sucursal) y **Desarrollos a la Medida e IA**.
- [x] **14 logos reales de clientes de PVIntegra** (enviados por Diego): integrados en el marquee unificado y en la galería a color dentro de la pestaña **PVIntegra** (`Comex`, `El Mejor Pan de Tecate`, `Café la Churrería`, `Steel Materiales`, `D'Volada`, `AD Baños Portátiles`, `Phone Center`, `Pacífico Padel Club`, `Bimba`, `Camalu Produce`, `El Trailero Taquería`, `Distribuidora JC`, `Depósito Baja` y `Mariela's Cake Shop`).
- [x] **Logo oficial de TruckControl + 18 logos reales de clientes de transporte y logística** (lista de Rubén Martínez): descargados de sus sitios oficiales, limpiados en color transparente (`public/assets/clients-truck/`) y monocromo blanco (`public/assets/clients/`), integrados en la pestaña **TruckControl ERP** y en el marquee unificado (**53 clientes reales** en total: 21 PDF 2026 + 14 PVIntegra + 18 TruckControl). Incluidos: `Tecma Group`, `Transportes Santa Lucía`, `Carolina Trucking Inc.`, `DLR Autotransportes`, `Duran Freight Corp`, `In Ramírez Logistics`, `Ensenada Transport Logistic (ETL)`, `BC Logistics`, `ALPI Logistics`, `NexGen Transportation`, `LU Cargo Transportes`, `LTI Logistics Group`, `Loras Trucking`, `Grupo H Transportes`, `Transportes HARF`, `ABBA Logistic`, `Factory1` y `Plextyren`.
- [x] **Ciclo integral de acompañamiento (`MethodologyStrip.astro`)**: *Resolvemos la problemática → Diseñamos la solución → Implementamos con rigor → Seguimiento y consultoría permanente*.
- [x] **Landing 11 — Corporativo 2026 · Tech & IA**: fondos geométricos oscuros y arte azul wireframe reales del PDF 2026, IA desde el hero y video promocional en el primer pantallazo.
- [x] **SEO completo y metadatos**: `description`, `keywords`, `canonical`, Open Graph (`1200×630`), Twitter Cards, geo tags de Ensenada, `Schema.org JSON-LD`, `public/robots.txt` y `public/sitemap.xml`.
- [x] Espacio/reproductor listo para el **video promocional** (`src/components/shared/PromoVideoSlot.astro`, controlado desde `PROMO_VIDEO.src` en `src/data/integranet.ts`).

---

## 1. Clientes y Logos Pendientes (Prioridad)
- [ ] **Clientes restantes de la lista de Rubén sin sitio/logo público descargable** (por si Rubén los comparte en PNG/SVG más adelante): `Setramak` (el sitio `setramak.com.mx` solo tiene el logo incrustado sobre foto de fondo; `setramak.com` presenta error de certificado SSL), `FIQUIN`, `Globalet`, `Miracle`, `NOE`, `Rios Express`, `Sanchotena`, `SBTR`, `Steelers` y `Wilos`.
- [ ] Confirmar que los **53 clientes actuales** (21 del PDF 2026 + 14 de PVIntegra + 18 de TruckControl) estén todos autorizados para la web pública.
- [ ] Solicitar versiones vectoriales (**SVG**) en alta resolución si están disponibles y confirmar si existen **testimonios actuales**.

## 2. Video Promocional y Material de Software
- [ ] **Archivo final del video promocional con IA** (`.mp4` / `.webm` optimizado): colocar en `public/assets/video/` y asignar su ruta en `PROMO_VIDEO.src` dentro de `src/data/integranet.ts`.
- [ ] Compartir los 2 PDFs completos de TruckControl (`TruckControl2024b.pdf` y `Truck Control 2022 V4.pdf`) si se desea ampliar el detalle o incluir capturas de pantalla adicionales.
- [ ] Definir el enfoque concreto de **Agentes de IA** (casos de uso reales, demos o métricas) que acuerde el equipo de Desarrollo.

## 3. Área de Infraestructura
- [ ] Confirmar los **nombres oficiales exactos de las 3 sub-áreas** de Infraestructura.
- [ ] Confirmar si falta algún servicio adicional o certificación reciente no incluida en el PDF 2026.

## 4. Fotografía y Activos Visuales
- [ ] **Fotografías reales de interiores de oficina** (recepción, áreas de ingeniería, sala de juntas, área de Desarrollo) para reemplazar `public/assets/placeholders/office-interior-collab.jpg`.
- [ ] Fotografía actualizada de la **fachada exterior** en alta resolución (la actual del PDF es `640×385`).
- [ ] Fotografías adicionales en alta resolución de proyectos de fibra óptica, racks, CCTV y automatización.

## 5. Contacto, Legal y SEO de Producción
- [ ] **Confirmar Código Postal oficial**: el Perfil Corporativo 2026 indica C.P. **`22887`** y el PDF de PVIntegra 2025 indica C.P. **`22880`** (`Isla Santa Catalina #198, Fracc. Nueva Ensenada`).
- [ ] Confirmar **horarios oficiales de atención** y enlaces de redes sociales adicionales (LinkedIn, Instagram, YouTube).
- [ ] Redactar/publicar **Aviso de Privacidad** y Términos de Uso (en el sitio anterior devolvía 404).
- [ ] Confirmar el **correo receptor definitivo** del formulario de contacto y la integración de envío real (SMTP / Resend / Formspree / CRM).
- [ ] Al migrar al dominio final `https://integranetsoluciones.com`, actualizar `site` en `astro.config.mjs`, `public/robots.txt`, `public/sitemap.xml` y dar de alta el sitemap en Google Search Console.
