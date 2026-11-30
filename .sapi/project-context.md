# Contexto Vivo del Proyecto: Hatun-web (Hatun Obra)
> Generado automáticamente por el flujo `/generar` siguiendo la metodología de `agent-metodologia`.

---

## 1. Información del Negocio
- **Nombre Comercial:** Hatun Obra
- **Razón Social:** Hatun Obra S.A.C.
- **Rubro:** Construcción / Arquitectura / Inmobiliaria (`construccion-inmobiliaria`)
- **Ubicación Base:** Nuevo Chimbote, Áncash, Perú
- **Zona de Cobertura:** Nuevo Chimbote, Chimbote, Santa y región Áncash
- **Estado de Verificación Web:** Entidad en proceso de formalización digital en Nuevo Chimbote vinculada a actividades de obras civiles y edificación en Áncash. Datos duros pendientes protegidos bajo marcadores anti-alucinación.

---

## 2. Sistema de Diseño (Regla Cromática 60-30-10 & Tipografía)
- **Modo:** Minimalista Limpio
- **Paleta Cromática (en `src/styles/tokens.css`):**
  - **60% Dominante / Fondo:** `#F5F7F8` (`--color-bg-main`) y superficies `#FFFFFF` (`--color-bg-surface`).
  - **30% Estructural / Texto:** `#45474B` (`--color-primary`) y `#1E2022` (`--color-primary-dark`). Bordes: `#E2E5E8` (`--color-border`).
  - **10% Acento / CTA:** `#F4CE14` (`--color-accent`) y `#DEB90F` (`--color-accent-hover`), con texto de alto contraste `#1E2022` (WCAG AA ≥ 10:1).
- **Tipografías Instaladas vía `@fontsource`:**
  - **Titulares:** `Plus Jakarta Sans` (`@fontsource/plus-jakarta-sans`, pesos 300, 400, 600, 700).
  - **Cuerpo e Interfaz:** `Inter` (`@fontsource/inter`, pesos 400, 500, 600).

---

## 3. Arquitectura y Árbol de Componentes (Atomic Light)
- **Nivel 1 — Primitivas UI (`src/components/ui/`):**
  - `Button.astro`: Botón polimórfico accesible (`<a>` o `<button>`), foco visible, estados activos y variantes (`primary`, `secondary`, `outline`, `ghost`).
  - `Container.astro`: Contenedor max-w-7xl unificado y centrado.
  - `SectionHeading.astro`: Encabezado de sección minimalista sin píldoras decorativas.
- **Nivel 2 — Tarjetas de Dominio (`src/components/cards/`):**
  - `ProjectCatalogCard.astro`: Tarjeta de catálogo con relación de aspecto cuadrada (`aspect-square`), recorte visual y título al pie sin contenedor invasivo.
  - `DifferentiatorCard.astro`: Celda modular con numeración técnica `01..04`, divisor sutil y badge de norma.
  - `TestimonialCard.astro`: Tarjeta de testimonio con realce estructural vertical en color acento y cita editorial.
  - `ContactInfoCard.astro`: Tarjeta de canal de contacto con icono semántico y badge de verificación.
- **Nivel 3 — Secciones Modulares (`src/components/sections/`):**
  - `Header.astro`: Barra fija con transición a sticky sobre fondo sólido y drawer de navegación en pantalla completa (`[SECTION_HEADER]`).
  - `HeroSection.astro`: Contenedor a altura de pantalla con esquinas superiores redondeadas, fotografía a sangre completa y titular asimétrico en 2 líneas (`[SECTION_HERO]`).
  - `ServicesSection.astro`: Dos niveles: módulo interactivo superior en 2 columnas con visor fotográfico sincronizado y grilla modular inferior de 4 columnas (3 proyectos + 1 síntesis conceptual) con carrusel horizontal en móvil (`[SECTION_SERVICES_CATALOG]`).
  - `BenefitsSection.astro`: Disposición en 2 columnas: fotografía vertical de gran formato y lateral con titular editorial y diferenciales técnicos normados (`[SECTION_BENEFITS_ABOUT]`).
  - `TestimonialsSection.astro`: Encabezado sobrio con grilla simétrica de 3 columnas en escritorio y carrusel deslizable con `scroll-snap` en móvil (`[SECTION_TESTIMONIALS]`).
  - `ContactSection.astro`: Módulo horizontal CTA superior en 2 columnas, formulario accesible con `<label>` explícitos, canales directos y mapa de Google Maps (`<iframe>` responsive) (`[SECTION_CONTACT_CTA]`).
  - `Footer.astro`: Pie de página en 4 columnas contrastadas con datos legales, enlaces, canales y teléfono destacado (`[SECTION_FOOTER]`).
- **Nivel 4 — Maquetación Global (`src/components/layout/`):**
  - `BaseLayout.astro`: Semántica HTML5 (`<header>`, `<main>`, `<footer>`), SEO local Schema.org JSON-LD (`GeneralContractor`), OpenGraph y enlace de salto de accesibilidad.
- **Nivel 5 — Páginas (`src/pages/`):**
  - `index.astro`: Orquestador puro de la landing page.

---

## 4. Recursos Visuales Reales Generados (`src/assets/images/`)
Todas las imágenes son fotografías arquitectónicas reales y realistas optimizadas automáticamente por Astro y Sharp en formato WebP:

| Archivo | Ruta Exacta | Sección en la que se Utiliza | Propósito |
| :--- | :--- | :--- | :--- |
| `hero-architecture.jpg` | `src/assets/images/hero-architecture.jpg` | `HeroSection.astro` | Fotografía de gran impacto visual y alta resolución para el fondo del Hero. |
| `service-edificaciones.jpg` | `src/assets/images/service-edificaciones.jpg` | `ServicesSection.astro` | Visor interactivo para la línea de Edificación Residencial y Multifamiliar. |
| `service-arquitectura.jpg` | `src/assets/images/service-arquitectura.jpg` | `ServicesSection.astro` | Visor interactivo para Diseño Arquitectónico y Planimetría. |
| `service-inmobiliaria.jpg` | `src/assets/images/service-inmobiliaria.jpg` | `ServicesSection.astro` | Visor interactivo para Gestión y Desarrollo Inmobiliario. |
| `service-remodelacion.jpg` | `src/assets/images/service-remodelacion.jpg` | `ServicesSection.astro` | Visor interactivo para Supervisión y Remodelaciones. |
| `project-residencial.jpg` | `src/assets/images/project-residencial.jpg` | `ServicesSection.astro` | Tarjeta del catálogo para la tipología residencial (Residencia Las Praderas). |
| `project-comercial.jpg` | `src/assets/images/project-comercial.jpg` | `ServicesSection.astro` | Tarjeta del catálogo para tipología comercial (Centro Corporativo Pacífico). |
| `project-industrial.jpg` | `src/assets/images/project-industrial.jpg` | `ServicesSection.astro` | Tarjeta del catálogo para tipología industrial (Complejo Logístico Industrial). |
| `about-obra.jpg` | `src/assets/images/about-obra.jpg` | `BenefitsSection.astro` | Fotografía vertical de gran escala mostrando criterio constructivo y supervisión. |

---

## 5. Marcadores Pendientes de Datos Oficiales (`[COMPLETAR_...]`)
Para completar la personalización comercial en `src/data/company.ts`, el usuario debe ingresar los datos oficiales de la empresa:
1. `[COMPLETAR_DIRECCION]`: Dirección física exacta de la oficina o caseta técnica en Nuevo Chimbote.
2. `[COMPLETAR_TELEFONO]`: Número telefónico institucional o celular de contacto de obra.
3. `[COMPLETAR_EMAIL]`: Correo electrónico comercial para cotizaciones.
4. `[COMPLETAR_HORARIO]`: Horario de atención al público (ej. *Lunes a Sábado: 8:00 am - 6:00 pm*).
5. `[COMPLETAR_RUC]`: Número de RUC de la empresa ante SUNAT.
