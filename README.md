# Landing page — SpiraGrados

Página de presentación comercial de **SpiraGrados**, el sistema de gestión de **grados académicos y títulos profesionales** para universidades, de **Spira Tech**.

Este README es la especificación completa para construir la landing desde cero. Está escrito para el practicante y para el asistente de código que use: léelo entero antes de empezar y no inventes funcionalidades, precios, clientes ni testimonios que no estén aquí.

---

## 1. Objetivo de la página

- Explicar en menos de 10 segundos qué resuelve SpiraGrados: todo el proceso de grados y títulos, desde el expediente hasta el diploma firmado y el reporte a SUNEDU.
- Conseguir **reuniones de demostración** con universidades (CTA principal).
- Dar a compras y a TI la información de confianza que piden (empresa formal, RUC, ficha técnica).
- Posicionar en búsquedas como "sistema de grados y títulos", "software grados y títulos universidad", "padrón SUNEDU grados y títulos", "emisión de diplomas universitarios".

**Público objetivo (B2G/B2B):** universidades públicas y privadas del Perú y escuelas de posgrado.

| Persona | Qué le importa |
|---|---|
| Jefe/a de la unidad de grados y títulos | Expedientes completos, sin errores, sesiones de consejo ordenadas |
| Responsable del registro SUNEDU | Padrón con todos los campos exigidos, sin rehacer Excel a mano |
| Secretaría General, decanos y rector | Firmar diplomas y resoluciones de forma ordenada y controlada |
| Oficina de TI (OTI) | Seguridad, integración, despliegue y soporte |
| Logística / compras | Empresa formal, propuesta técnica, soporte |

**Tono:** institucional, sobrio, confiable. Lenguaje del sector (expediente, sesión de consejo, diligencia, resolución, libro, folio, padrón). Español formal.

---

## 2. Qué es el producto (fuente: sistema real en uso y desarrollo)

SpiraGrados es una aplicación web (backend Java 17 + Spring Boot, frontend Angular, MySQL, servicio de firma y verificación) que cubre el ciclo completo de grados y títulos. Comparte plataforma con **CertiSpira** (certificados de estudios).

### Funciones que existen hoy (se pueden comunicar)

| Función | Qué hace | Mensaje de beneficio sugerido |
|---|---|---|
| **Sesiones de consejo** | Crear, abrir y cerrar sesiones de consejo universitario; diligencias por sesión. | "Cada sesión de consejo, ordenada de principio a fin." |
| **Expedientes** | Expediente de grado o título por egresado: bachiller, título profesional, segunda especialidad, maestría y doctorado; modalidades y actos académicos; historial de cambios del expediente. | "Expedientes completos y con historial." |
| **Personas y egresados** | Registro de personas con consulta de datos por DNI. | "Menos digitación, menos errores." |
| **Libros, folios y diplomas** | Asignación masiva de libro, folio, código de diploma y número de resolución a todos los expedientes de una sesión. | "Asigne libros y folios de toda una sesión en un clic." |
| **Documentos oficiales** | Generación de la lista oficial, resoluciones y diplomas en Word y PDF, individuales o masivos por sesión, con las autoridades vigentes. | "Resoluciones y diplomas de toda la sesión en segundos." |
| **Reporte SUNEDU** | Complemento del expediente con los campos del padrón de grados y títulos (66 campos) y exportación a Excel con el formato requerido; nombres de archivo del diploma según la convención de SUNEDU. | "El padrón SUNEDU listo, sin rehacer Excel." |
| **Cadena de firmas por lotes** | Diplomas: Decano → Secretario General → Rector. Resoluciones: Secretario General → Rector. Cada autoridad ve solo lo que le toca y firma por lotes. Impresión sin fondo para papel membretado y descarga en ZIP. | "Las autoridades firman toda la sesión en minutos." |
| **Código y QR de verificación** | Cada diploma/resolución generado para firma lleva código único y QR. | |
| **Portal público de verificación** | Cualquier persona verifica la autenticidad de un documento con el código o el QR. | "Diplomas verificables por cualquier empleador." |
| **Correcciones controladas** | Si cambian los datos tras generar, el documento queda "Corregido" y bloqueado hasta regenerarlo; si ya tenía firmas, se anula y recibe código nuevo. | |
| **Auditoría** | Quién hizo qué y cuándo; seguimiento de firmas; log de firma buscable. | "Trazabilidad lista para cualquier auditoría." |
| **Roles** | Administrador, operador de grados y títulos, responsable SUNEDU, autoridad firmante, jefe de unidad. | |
| **Reportes y dashboard** | Reportes por sesión, por escuela y por nivel; expedientes cerrados por facultad y año. | |
| **Maestros** | Facultades, escuelas, denominaciones de grados, autoridades con vigencia, libros y parámetros. | |

### Próximamente (mostrar con etiqueta, sin fecha)

- **Firma digital con valor legal** con certificado digital y FirmaPerú (hoy la cadena estampa la firma de la autoridad; la firma PAdES con certificado digital está en implementación). Texto sugerido: "Preparado para firma digital con certificado digital (FirmaPerú)".
- Ingreso con cuenta institucional de Google.
- Integración por API con el sistema académico de la institución.

### Lo que NO se debe afirmar

- Que la firma actual tiene valor legal de firma digital, o que el sistema está "homologado" o "certificado" por SUNEDU, RENIEC u otra entidad.
- Envío automático a SUNEDU (el sistema **genera** el padrón; la institución lo presenta).
- Nombres o escudos de universidades clientes, cifras de expedientes o testimonios: **nada autorizado todavía**. "Casos de éxito" queda preparado pero oculto (`[PENDIENTE de autorización]`).
- Precios. Usar "Solicite una propuesta".
- Datos reales de egresados en capturas o ejemplos.

---

## 3. Estructura de la página (secciones en orden)

Una sola página (`/`) con anclas, más `/privacidad` y `404`.

1. **Header fijo:** logo SpiraGrados con "un producto de **Spira Tech**" visible, anclas (Proceso, Funciones, SUNEDU, Seguridad, Para TI, Preguntas), botón "Solicitar demostración".
2. **Hero:**
   - Eyebrow: `GRADOS Y TÍTULOS UNIVERSITARIOS`
   - Título (propuesta): "Del expediente al diploma firmado y al padrón SUNEDU, en un solo sistema"
   - Subtítulo: "SpiraGrados ordena las sesiones de consejo, los expedientes, los libros y folios, las resoluciones y los diplomas de su universidad, con firma de autoridades y verificación pública."
   - CTA: "Solicitar demostración" · secundario "Ver el proceso".
   - Visual: mockup del sistema (lista de expedientes) + diploma de ejemplo con QR (datos ficticios, "Universidad Demo").
3. **El problema** (3–4 tarjetas): expedientes en Excel y papel · resoluciones y diplomas hechos uno por uno en Word · padrón SUNEDU rehecho a mano en cada sesión · firmas de autoridades que demoran semanas.
4. **El proceso completo** (línea de tiempo, el corazón de la página): Expediente → Sesión de consejo → Libro, folio y diploma → Resoluciones y diplomas → Firma de autoridades → Padrón SUNEDU → Verificación pública.
5. **Funciones** (grid): tabla del §2.
6. **SUNEDU** (sección destacada): padrón con todos los campos, exportación a Excel, nombres de archivo según la convención; aclarar que la presentación la hace la institución.
7. **Firma y verificación:** cadena Decano → Secretario General → Rector, firma por lotes, QR, portal público.
8. **Para cada rol** (pestañas): Grados y títulos, Responsable SUNEDU, Autoridades, OTI.
9. **Seguridad y trazabilidad:** roles, auditoría, correcciones bloqueadas, documentos anulados con código nuevo, HTTPS.
10. **Para el área de TI:** stack (Java 17 + Spring Boot, Angular, MySQL, servicio de firma en Python, Docker), despliegue en la nube o en servidores propios, respaldos, integración. Botón "Descargar ficha técnica (PDF)" — el PDF lo entrega el jefe de proyecto; dejar el enlace preparado.
11. **Plataforma académica Spira:** bloque que presenta **CertiSpira** como complemento ("la misma base de alumnos y autoridades").
12. **Próximamente:** firma digital con FirmaPerú, ingreso con Google institucional.
13. **Preguntas frecuentes:** ¿Se adapta a nuestras plantillas de diploma y resolución? · ¿Migran nuestros expedientes históricos? (respuesta: "Lo evaluamos en la propuesta") · ¿Genera el padrón SUNEDU completo? · ¿Dónde se alojan los datos? · ¿Cuánto toma la implementación? · ¿Hay capacitación y soporte?
14. **CTA final:** "Agende una demostración para su universidad" + WhatsApp, correo y teléfono.
15. **Footer:** bloque corporativo de Spira Tech (razón social, RUC, dirección), otros productos, `/privacidad`, ©.

---

## 4. Stack técnico (obligatorio)

| Pieza | Elección | Motivo |
|---|---|---|
| Framework | **Astro** (última versión estable: `npm create astro@latest`) | HTML estático, rápido, buen SEO |
| Estilos | **Tailwind CSS v4** con `@tailwindcss/vite` | Igual que el resto de productos Spira |
| Lenguaje | TypeScript (`strict`) | |
| Íconos | `astro-icon` + Iconify (`lucide`) o SVG en línea | |
| Fuentes | Autoalojadas con `@fontsource` (ver §6) | |
| Imágenes | `<Image />` / `<Picture />` de `astro:assets` | |
| SEO | `@astrojs/sitemap`, metadatos en el layout | |
| Salida | `output: 'static'` | Se sirve con nginx |
| Node | 22 LTS | |

**No usar:** React/Vue/Angular en la landing, jQuery, Bootstrap, plantillas compradas, librerías de animación pesadas. JavaScript solo para menú móvil y pestañas.

### Estructura de carpetas

```
landing-page-spira-grados/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── docs/ficha-tecnica-spiragrados.pdf   # cuando exista
│   └── robots.txt
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.astro  Hero.astro  Problem.astro  ProcessTimeline.astro
│   │   ├── Features.astro  Sunedu.astro  SignatureVerification.astro
│   │   ├── Roles.astro  Security.astro  ForIT.astro  AcademicSuite.astro
│   │   ├── ComingSoon.astro  Faq.astro  FinalCta.astro  Footer.astro
│   │   └── ui/          # Button, Section, Card, Badge, Tabs, WhatsAppButton
│   ├── data/site.ts     # TODOS los textos, enlaces y datos de contacto
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── privacidad.astro
│   │   └── 404.astro
│   └── styles/global.css
├── astro.config.mjs
├── Dockerfile
├── nginx.conf
└── package.json
```

**Regla:** ningún texto visible va escrito dentro de los componentes; todo sale de `src/data/site.ts`.

### Arranque

```bash
npm create astro@latest . -- --template minimal --typescript strict --install --git false
npx astro add tailwind sitemap
npm i @fontsource-variable/inter @fontsource-variable/outfit astro-icon @iconify-json/lucide
npm run dev        # http://localhost:4321
npm run build
```

`astro.config.mjs`: `site: 'https://spiragrados.spiratech.pe'` (dominio provisional, confirmar con el jefe de proyecto).

---

## 5. Contacto y CTA

Sin backend: los CTA abren WhatsApp o correo.

- WhatsApp: `+51 926 652 223` → `https://wa.me/51926652223?text=Hola%2C%20quisiera%20una%20demostraci%C3%B3n%20de%20SpiraGrados`
- Correo: `info@spiratech.pe` (asunto: "Demostración SpiraGrados")
- Teléfono: `+51 921 510 701`
- Empresa: SPIRA TECH S.A.C.S. · RUC 20616036603 · Jr. Otto Valladares I2 - 8, Ayacucho, Perú
- Facebook: `https://www.facebook.com/spiratech/`

Mostrar correo, teléfono y WhatsApp con el mismo peso en el CTA final (las universidades contactan por correo formal).

---

## 6. Identidad visual

### Estrategia de marca: producto propio, respaldado por Spira Tech

Modelo de **marca respaldada** (como "Teams, de Microsoft"), igual en los tres productos:

- **La protagonista es SpiraGrados**: nombre, acento e imágenes pensados para universidades.
- **El respaldo de Spira Tech es muy visible** (igual que en CertiSpira), porque la universidad contrata a una empresa: sello "un producto de Spira Tech" en el header, bloque corporativo con RUC en footer y sección para TI.
- **Sistema común de la familia:** mismas tipografías, azul marino `navy` en títulos y footer, isotipo de Spira dentro del logo, mismos componentes. Solo cambia el acento: Dental = teal, CertiSpira = ámbar, **SpiraGrados = índigo** (académico, toga, solemnidad).

Marca madre: **Spira Tech** (logo: "A" estilizada azul marino con triángulo celeste). Pedir los logos en PNG/SVG al jefe de proyecto.

| Token | Valor | Uso |
|---|---|---|
| `--color-navy` | `#0E1449` | Títulos, header, footer |
| `--color-sky` | `#4FA3D8` | Detalles del logo |
| `--color-brand` | `#0B6EDA` | Botones primarios, enlaces |
| `--color-grados` | `#4F46E5` (índigo) | Acento de SpiraGrados: íconos, línea de tiempo, badges; fondo suave `#EEF2FF` |
| `--color-bg` | `#F3F8FF` | Fondos alternos |
| Texto | `#1F2937` / secundario `#4B5563` | |

```css
@import "tailwindcss";
@theme {
  --color-navy: #0E1449;
  --color-sky: #4FA3D8;
  --color-brand: #0B6EDA;
  --color-grados: #4F46E5;
  --color-grados-soft: #EEF2FF;
  --color-bg: #F3F8FF;
  --font-display: "Outfit Variable", sans-serif;
  --font-sans: "Inter Variable", sans-serif;
}
```

- Tipografía: **Outfit** títulos, **Inter** texto; códigos de verificación en monoespaciada.
- Estilo: institucional, sobrio, mucho blanco; la línea de tiempo del proceso es el elemento visual principal.
- Logo de producto: wordmark "Spira**Grados**" + isotipo Spira; si no hay versión oficial, crear SVG y pedir aprobación.

---

## 7. Imágenes y capturas

- Capturas y documentos de ejemplo **solo con datos ficticios** y "Universidad Demo"; nunca nombres, DNI o escudos reales.
- Fotos de stock con licencia libre (ceremonias de graduación genéricas), descargadas a `src/assets/`.
- `alt` descriptivo en español en todas las imágenes.

---

## 8. SEO

- `<title>`: "SpiraGrados | Sistema de grados y títulos para universidades"
- `meta description`: "Expedientes, sesiones de consejo, resoluciones, diplomas firmados por lotes y padrón SUNEDU en un solo sistema. Solicite una demostración."
- Open Graph y Twitter Card.
- JSON-LD `SoftwareApplication` (`applicationCategory: "EducationalApplication"`, `operatingSystem: "Web"`) y `Organization` (Spira Tech, con `taxID`).
- Un solo `<h1>`, `lang="es-PE"`, sitemap y robots.

---

## 9. Calidad (criterios de aceptación)

- [ ] Lighthouse móvil ≥ 95 en las cuatro categorías.
- [ ] Responsive en 360, 768, 1024 y 1440 px.
- [ ] Contraste AA, navegación por teclado, `prefers-reduced-motion`.
- [ ] Sin errores en consola ni advertencias en `npm run build`.
- [ ] Textos en `src/data/site.ts`.
- [ ] Ninguna afirmación de "Lo que NO se debe afirmar"; "Próximamente" etiquetado.
- [ ] Ningún dato real de egresados ni nombre de universidad cliente.
- [ ] Enlaces de contacto probados.

---

## 10. Despliegue

Sitio estático con nginx en contenedor, detrás del proxy de la VPS de la empresa (dominio y SSL los configura el jefe de proyecto).

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

`nginx.conf`: `gzip on`, caché larga para `/_astro/*`, `try_files $uri $uri/ /404.html`, cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`).

---

## 11. Flujo de trabajo con Git

- `main` = producción. Ramas `feat/<seccion>` y Pull Request.
- Commits en español, en imperativo.
- No subir `node_modules/`, `dist/`, `.env` ni material con datos reales.

### Orden sugerido de construcción

1. Proyecto Astro + Tailwind + fuentes + tokens.
2. `BaseLayout.astro` (SEO) y `site.ts` con todos los textos de este README.
3. Header + Hero + Footer.
4. Línea de tiempo del proceso y resto de secciones del §3.
5. Capturas y diploma de ejemplo con datos ficticios.
6. Accesibilidad, Lighthouse, responsive.
7. Dockerfile + nginx.

---

## Productos de la familia Spira Tech

- **SpiraGrados** — grados y títulos universitarios (este repo).
- **CertiSpira** — certificados de estudios (`landing-page-certi-spira`).
- **SpiraDental** — gestión de clínicas dentales (`landing-page-spira-dental`).
- **SpiraDocs** — soluciones documentales para instituciones. **Solo nombre y esta frase:** no describir funciones, flujo, tecnología ni diferenciador de SpiraDocs en esta landing (información confidencial).

© SPIRA TECH S.A.C.S. — Ayacucho, Perú.
