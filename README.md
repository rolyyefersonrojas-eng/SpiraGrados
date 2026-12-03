# Landing page — SpiraGrados

Página de venta de **SpiraGrados**, la solución de **gestión de grados académicos y títulos profesionales** de **Spira Tech** para universidades.

Este README es la especificación completa para construir la landing. Está escrito para el practicante y para el asistente de código que use: léelo entero antes de empezar. **Usa solo los textos y mensajes aprobados aquí**; no inventes funciones, precios, clientes ni testimonios, y no agregues detalles del sistema que no estén en este documento.

> **Documento confidencial.** El contenido de este README es información confidencial de SPIRA TECH S.A.C.S., protegida por el Acuerdo de Confidencialidad que firmaste. No lo copies, reenvíes, resumas ni compartas fuera de este repositorio. Su divulgación puede tener consecuencias legales y penales.

---

## 1. Regla de oro: vender resultados, no explicar cómo funciona

La landing vende lo que **la universidad logra**, no **cómo está hecho** el sistema. El detalle técnico y de funcionamiento se muestra solo en la **demostración** y en la **propuesta** que el equipo comercial envía después del contacto. Así protegemos el producto y, además, convertimos mejor: la demo se vuelve la única forma de ver el sistema.

**Nunca publicar en la página** (ni en textos, imágenes, metadatos, comentarios del código ni nombres de archivos):

- Tecnologías del producto (lenguajes, frameworks, base de datos, servidores, servicios de firma, proveedores en la nube) ni su arquitectura.
- Cómo funciona por dentro: pantallas completas, flujos paso a paso, estados internos de los documentos, orden o cantidad de firmantes, cantidad de campos de los reportes, convenciones de nombres de archivos, nombres de roles internos, formatos de códigos o rutas del sistema.
- Funciones en desarrollo, hoja de ruta, fechas o limitaciones actuales.
- Nombres, escudos o logos de universidades clientes, cifras de expedientes o diplomas, testimonios o precios (no hay nada aprobado todavía).
- Diplomas, resoluciones o datos de egresados reales.
- Afirmaciones de certificación u homologación por SUNEDU u otra entidad, o de envío automático a SUNEDU.

Si dudas de si algo se puede publicar, **no lo publiques** y consúltalo con el jefe de proyecto.

---

## 2. Para quién es y qué queremos lograr

- **Cliente:** universidades públicas y privadas del Perú y sus escuelas de posgrado.
- **Quién lee la página:** jefe/a de la unidad de grados y títulos, responsable del registro ante SUNEDU, Secretaría General y autoridades, Oficina de TI y área de compras.
- **Su dolor:** expedientes en Excel y papel, resoluciones y diplomas hechos uno por uno en Word, reportes a SUNEDU rehechos a mano, firmas de autoridades que tardan semanas.
- **Objetivo de la página:** que la universidad **solicite una demostración gratuita** (conversión principal) o **pida la ficha técnica** (secundaria; se envía por correo, no se descarga libremente).
- **Tono:** institucional, sobrio, confiable. Lenguaje del sector (expediente, sesión de consejo, resolución, diploma), sin jerga técnica. Español formal (usted).
- **Búsquedas objetivo (SEO):** "sistema de grados y títulos", "software grados y títulos universidad", "emisión de diplomas universitarios", "reporte SUNEDU grados y títulos".

---

## 3. Mensajes aprobados

### Propuesta de valor

> **Grados y títulos sin papeleo: del expediente al diploma firmado, en un solo sistema.**
> SpiraGrados ordena todo el proceso de grados y títulos de su universidad, genera resoluciones y diplomas de toda una sesión en minutos y deja listos sus reportes para SUNEDU.

### Los 6 beneficios (únicos que se comunican)

| Beneficio | Texto aprobado |
|---|---|
| **Todo el proceso en un solo lugar** | Expedientes, sesiones de consejo, resoluciones y diplomas, ordenados y con historial. |
| **Diplomas y resoluciones en minutos** | Genere los documentos de toda una sesión de una sola vez, con el formato oficial de su universidad. |
| **Reportes SUNEDU sin rehacer Excel** | La información queda lista para sus reportes ante SUNEDU, sin volver a digitarla. |
| **Firmas de autoridades más rápidas** | Decanos, Secretaría General y Rectorado firman desde el sistema, sin trasladar documentos. |
| **Diplomas verificables** | Cualquier empleador comprueba la autenticidad de un diploma con un código QR. |
| **Control y trazabilidad** | Cada acción queda registrada: quién hizo qué y cuándo, lista para cualquier auditoría. |

### Mensajes por persona (para la sección "Para cada área")

- **Unidad de grados y títulos:** "Prepare cada sesión de consejo en horas, no en semanas."
- **Responsable SUNEDU:** "Sus reportes listos, sin volver a digitar la información."
- **Autoridades y Secretaría General:** "Firme toda una sesión en minutos, sabiendo exactamente qué firma."
- **Oficina de TI:** "Una solución segura, con respaldos y soporte, que se adapta a la infraestructura de la universidad."

### Diferenciadores (decirlos así, sin explicar cómo se logran)

- Empresa peruana que conoce el proceso de grados y títulos de las universidades del país.
- Se adapta a los formatos y procedimientos de cada universidad.
- Implementación acompañada, capacitación y soporte cercano.
- Funciona integrado con **CertiSpira** (certificados de estudios).

### Llamadas a la acción

- Principal: **"Solicitar demostración gratuita"**
- Secundaria: **"Solicitar ficha técnica"** (abre correo prellenado)
- Final: **"Agende una demostración gratuita para su universidad"**

---

## 4. Estructura de la página

Una sola página (`/`) con anclas, más `/privacidad` y `404`.

1. **Header fijo:** logo SpiraGrados con "un producto de **Spira Tech**" visible; anclas (Beneficios, Cómo trabajamos, Preguntas); botón "Solicitar demostración gratuita".
2. **Hero:** eyebrow `GRADOS Y TÍTULOS UNIVERSITARIOS`, la propuesta de valor del §3 y los dos CTA. Visual: diploma **genérico estilizado** (sin datos legibles) con sello y QR, o una foto de graduación con licencia libre.
3. **El problema** (4 tarjetas): "Expedientes en Excel y papel" · "Resoluciones y diplomas hechos uno por uno" · "Reportes a SUNEDU rehechos a mano" · "Firmas que tardan semanas".
4. **De un proceso lento a uno ordenado** (comparación antes/después en 3 o 4 filas, en lenguaje de resultados; **no** describir los pasos internos del sistema).
5. **Beneficios:** los 6 del §3.
6. **Para cada área** (pestañas o tarjetas): mensajes por persona del §3.
7. **Cómo trabajamos con su universidad** (4 pasos del cliente): 1) Demostración · 2) Propuesta adaptada a sus formatos · 3) Implementación y capacitación · 4) Acompañamiento y soporte.
8. **Confianza:** SPIRA TECH S.A.C.S., RUC, domicilio, información protegida y privada de cada universidad, registro de actividad para auditorías, soporte. Sin detalles técnicos.
9. **Plataforma académica Spira:** bloque breve que presenta **CertiSpira** como complemento ("trabajan integrados") con enlace a su landing.
10. **Casos de éxito:** sección preparada en el código pero **oculta** hasta tener autorización expresa.
11. **Preguntas frecuentes** (`<details>`), respuestas aprobadas:
    - *¿Se adapta a nuestros formatos de diploma y resolución?* Sí. Trabajamos con los formatos oficiales de su universidad.
    - *¿Ayuda con los reportes para SUNEDU?* Sí. La información queda lista para sus reportes; la presentación la realiza la universidad.
    - *¿Podemos incorporar nuestros expedientes anteriores?* Lo evaluamos en la propuesta según el estado de su información.
    - *¿Dónde se guardan los datos?* En la nube o en los servidores de su universidad, según lo que se acuerde.
    - *¿Cuánto toma implementarlo?* Depende del volumen y de la integración; lo precisamos en la propuesta.
    - *¿Incluye capacitación y soporte?* Sí.
12. **CTA final:** "Agende una demostración gratuita y sin compromiso para su universidad", con correo, teléfono y WhatsApp **con el mismo peso**.
13. **Footer:** bloque corporativo de Spira Tech (razón social, RUC, dirección), otros productos, `/privacidad`, ©.

---

## 5. Identidad visual

### Estrategia de marca: producto propio, respaldado por Spira Tech

Modelo de **marca respaldada** (como "Teams, de Microsoft"):

- **La protagonista es SpiraGrados**, con un tono académico y solemne.
- **El respaldo de Spira Tech es muy visible** (igual que en CertiSpira), porque la universidad contrata a una empresa formal: sello en el header, bloque de confianza con RUC y footer corporativo.
- **Sistema común de la familia:** mismas tipografías, azul marino en títulos y footer, isotipo de Spira dentro del logo, mismos componentes. Solo cambia el acento: Dental = teal, CertiSpira = ámbar, **SpiraGrados = índigo** (académico, toga, solemnidad).

Pide los logos oficiales al jefe de proyecto. Logo de producto: wordmark "Spira**Grados**" con el isotipo; si no existe versión oficial, prepárala en SVG y pide aprobación.

| Token | Valor | Uso |
|---|---|---|
| `--color-navy` | `#0E1E3D` | Títulos, header, footer |
| `--color-sky` | `#4F9DD6` | Detalles del logo |
| `--color-brand` | `#0B6EDA` | Botones primarios, enlaces |
| `--color-grados` | `#4F46E5` | Acento de SpiraGrados; fondo suave `#EEF2FF` |
| `--color-bg` | `#F3F8FF` | Fondos alternos |
| Texto | `#1F2937` / `#4B5563` | Principal / secundario |

```css
@import "tailwindcss";
@theme {
  --color-navy: #0E1E3D;
  --color-sky: #4F9DD6;
  --color-brand: #0B6EDA;
  --color-grados: #4F46E5;
  --color-grados-soft: #EEF2FF;
  --color-bg: #F3F8FF;
  --font-display: "Outfit Variable", sans-serif;
  --font-sans: "Inter Variable", sans-serif;
}
```

Estilo: institucional y sobrio, mucho blanco; la comparación antes/después es el elemento visual principal.

---

## 6. Imágenes

- **No usar capturas del sistema.** Usar ilustraciones o composiciones estilizadas: diploma genérico sin texto legible, sello, QR, fotos de graduación.
- Si se necesita una imagen de producto, la entrega o aprueba el jefe de proyecto.
- Sin escudos ni nombres de universidades reales; si hace falta un nombre, "Universidad Demo".
- Fotos de stock con licencia libre, descargadas a `src/assets/`.
- `alt` descriptivo en español.

---

## 7. Contacto

Sitio estático: los CTA abren correo o WhatsApp.

- Correo (principal para universidades): `info@spiratech.pe`
  - Demo: asunto "Demostración SpiraGrados", cuerpo prellenado con universidad, cargo, nombre, teléfono y número aproximado de graduados al año.
  - Ficha técnica: asunto "Ficha técnica SpiraGrados", mismo cuerpo prellenado.
- WhatsApp: `+51 926 652 223` → `https://wa.me/51926652223?text=Hola%2C%20quisiera%20una%20demostraci%C3%B3n%20de%20SpiraGrados`
- Teléfono: `+51 921 510 701`
- Empresa: SPIRA TECH S.A.C.S. · RUC 20616036603 · Jr. Otto Valladares Mz. I2 Lt. 8A, Ayacucho, Perú
- Facebook: `https://www.facebook.com/spiratech/`

---

## 8. Stack de la landing

> Esto es la tecnología **de la landing**, no del producto. No la menciones en la página.

| Pieza | Elección |
|---|---|
| Framework | **Astro** (última versión estable: `npm create astro@latest`), `output: 'static'` |
| Estilos | **Tailwind CSS v4** con `@tailwindcss/vite` |
| Lenguaje | TypeScript `strict` |
| Íconos | `astro-icon` + `@iconify-json/lucide`, o SVG en línea |
| Fuentes | Autoalojadas: `@fontsource-variable/outfit` e `@fontsource-variable/inter` |
| Imágenes | `<Image />` / `<Picture />` de `astro:assets` |
| SEO | `@astrojs/sitemap` + metadatos en el layout |
| Node | 22 LTS |

No usar React/Vue/Angular, jQuery, Bootstrap, plantillas compradas ni librerías de animación pesadas. JavaScript solo para menú móvil y pestañas.

```
landing-page-spira-grados/
├── public/            favicon.svg · og-image.png · robots.txt
├── src/
│   ├── assets/
│   ├── components/    Header · Hero · Problem · BeforeAfter · Benefits · Audiences
│   │                  HowWeWork · Trust · AcademicSuite · CaseStudies (oculto) · Faq · FinalCta · Footer
│   │   └── ui/        Button · Section · Card · Tabs · WhatsAppButton
│   ├── data/site.ts   TODOS los textos, enlaces y contactos
│   ├── layouts/BaseLayout.astro
│   ├── pages/         index.astro · privacidad.astro · 404.astro
│   └── styles/global.css
├── astro.config.mjs · Dockerfile · nginx.conf · package.json
```

**Regla:** ningún texto visible va dentro de los componentes; todo sale de `src/data/site.ts`.

```bash
npm create astro@latest . -- --template minimal --typescript strict --install --git false
npx astro add tailwind sitemap
npm i @fontsource-variable/inter @fontsource-variable/outfit astro-icon @iconify-json/lucide
npm run dev        # http://localhost:4321
npm run build
```

`astro.config.mjs`: `site: 'https://spiragrados.spiratech.pe'` (provisional, confirmar con el jefe de proyecto).

---

## 9. SEO

- `<title>`: "SpiraGrados | Sistema de grados y títulos para universidades"
- `meta description`: "Expedientes, resoluciones, diplomas firmados y reportes SUNEDU en un solo sistema. Solicite una demostración gratuita."
- Open Graph y Twitter Card.
- JSON-LD `SoftwareApplication` (nombre, descripción corta, `applicationCategory: "EducationalApplication"`, `operatingSystem: "Web"`) y `Organization` (Spira Tech, `taxID` con el RUC). Sin listas de funciones.
- Un solo `<h1>`, `lang="es-PE"`, sitemap y robots.
- Medición: lugar preparado para la analítica que indique el jefe de proyecto; clics en correo, teléfono y WhatsApp marcados como conversiones.

---

## 10. Criterios de aceptación

- [ ] Ninguna de las cosas del §1 aparece en la página, el código fuente público ni las imágenes.
- [ ] Solo se usan los mensajes del §3.
- [ ] Lighthouse móvil ≥ 95 en las cuatro categorías.
- [ ] Responsive en 360, 768, 1024 y 1440 px.
- [ ] Contraste AA, navegación por teclado, `prefers-reduced-motion`.
- [ ] Sin errores en consola ni advertencias en `npm run build`.
- [ ] Textos en `src/data/site.ts`.
- [ ] Enlaces de contacto probados.

---

## 11. Despliegue

Sitio estático con nginx en contenedor; el jefe de proyecto configura dominio y SSL.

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

`nginx.conf`: `gzip on`, caché larga para `/_astro/*`, `try_files $uri $uri/ /404.html`, cabeceras `X-Content-Type-Options`, `Referrer-Policy` y `X-Frame-Options: DENY`.

---

## 12. Git y orden de trabajo

- `main` = producción. Ramas `feat/<seccion>` y Pull Request.
- Commits en español e imperativo.
- No subir `node_modules/`, `dist/`, `.env` ni material interno.

Orden sugerido: 1) proyecto Astro, Tailwind, fuentes y tokens · 2) `BaseLayout` con SEO y `site.ts` con los mensajes del §3 · 3) Header, Hero y Footer · 4) resto de secciones · 5) ilustraciones aprobadas · 6) accesibilidad, Lighthouse y responsive · 7) Docker.

---

## Familia Spira Tech

- **SpiraGrados** — grados y títulos universitarios (este repo).
- **CertiSpira** — certificados de estudios (`landing-page-certi-spira`).
- **SpiraDental** — software para clínicas dentales (`landing-page-spira-dental`).
- **SpiraDocs** — soluciones documentales para instituciones. **Solo nombre y esta frase.**

© SPIRA TECH S.A.C.S. — Ayacucho, Perú.
