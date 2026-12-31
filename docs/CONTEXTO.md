# Contexto del Proyecto — AIE Creations by Mariü (`MyArt`)

> **Última actualización:** 2026-12-30  
> **Estado de `MyPortfolio`:** **Intacto (0 modificaciones)**.  
> **Estado de `MyArt`:** Proyecto base Vite + React + `api/contact.js` creado y listo para pruebas locales y carga de contenido real.

---

## 1. Identidad y Repositorios
- **Marca:** AIE Creations by Mariü
- **Autora:** Mariela Lorenzo (`MariuLorenzo`)
- **Contexto académico:** Proyecto 2026 — *Desarrollo de Sistemas Web - Front End* (IFTS N°29, Argentina).
- **Proyecto base (solo lectura):** `c:\Users\mariu\Documents\HACKER\MyPortfolio` (`https://mariu-lorenzo.vercel.app/`).
- **Proyecto activo:** `c:\Users\mariu\Documents\HACKER\MyArt`
- **Repositorio GitHub vinculado (`origin`):** `https://github.com/MariuLorenzo/AieCreations.git`
- **Email destino confirmado:** `mariulorenzo@gmail.com`

---

## 2. Arquitectura Implementada en `MyArt`
- **Frontend:** Vite 5 + React 18 + `react-router-dom` v6.
- **Rutas:**
  - `/` (`HomePage.jsx`) — Hero con logotipo, Sobre Mí con giro 3D, 8 tarjetas de habilidades (conectadas al filtro de `AIE Creations`), bloque teaser a `AIE Creations`, El Factor Artístico, y `ContactForm`.
  - `/aie-creations` (`AieCreationsPage.jsx`) — Galería filtrable por tipo/despliegue (`Video`, `Web desplegada`, `Repositorio`, `Prototipo UX`) y por las 8 áreas exactas de `src/data/skills.js`.
- **Backend (Serverless):** `api/contact.js` (Vercel Function Node.js runtime, Web Standard `POST`/`GET`) usando `resend` v4 → `mariulorenzo@gmail.com`.
  - Validaciones en cliente y servidor, escape HTML en el cuerpo del correo, campo oculto anti-spam (*honeypot* `website`) y `replyTo`.
- **Routing SPA en Vercel:** `vercel.json` redirige rutas de React a `/index.html` excluyendo `/api/*`.
- **Variables de entorno (nunca en Git):** `RESEND_API_KEY`, `CONTACT_EMAIL=mariulorenzo@gmail.com` (plantilla en `.env.example`).

---

## 3. Contenidos y Datos Editables
- **`src/data/skills.js`:** Única fuente de verdad para las 8 tarjetas de la Landing y los filtros por Área en `AIE Creations`.
- **`src/data/creations.js`:**
  - **3 espacios de video** (`youtubeId: ''`) listos para YouTube *No listado*, con crédito obligatorio: *"Producción, guión y postproducción propias."*
  - Base real de `Web desplegada` (`https://mariu-lorenzo.vercel.app/`), `Repositorio` (`https://github.com/MariuLorenzo/AieCreations`) y un espacio `Prototipo UX` (Figma) listo para completar.
- **Miniaturas futuras:** `public/thumbnails/`.
- **Imágenes optimizadas:** `public/img/aie-logo.webp`, `public/img/portrait.webp`, `public/img/favicon.png`.

---

## 4. Estilos y Animaciones Preservadas
- **Header, Logo y Navegación:** Conservan las clases y colores originales (`.site-header`, `.logo-brand`, `.logo`, `.site-nav`, `.linkedin-link`, `.github-link`), además del logotipo gráfico de `AIE Creations` en el Hero.
- **Animaciones JS/CSS:** Corazones interactivos que laten y se pausan al clic (`Footer.jsx`), giro 3D del retrato al hover, transiciones suaves y efectos glow.
- **Fondos por vista (confirmado):**
  - **`/` (Home / Index) y demás secciones de la landing:** fondo **negro** (`#000000`).
  - **`/aie-creations` (solapa de proyectos):** fondo con el **degradado arcoíris** original de `MyArt` (`#00A6ED → #8B5CF6 → #FF5A5F → #FFB400 → #3DDC84`), aplicado vía clase `body.creations-page` con contraste reforzado en header, hero, botón de retorno y footer.

---

## 5. Pendientes Próximos (Post-scaffolding)
- [ ] Cargar los links reales, títulos, descripciones y miniaturas de tus webs desplegadas y prototipos en Figma en `src/data/creations.js`.
- [ ] Cuando subas los 3 videos a YouTube *No listado*, pegar sus IDs en `youtubeId`.
- [ ] Crear cuenta en Resend con `mariulorenzo@gmail.com`, generar `RESEND_API_KEY`, configurar `.env.local` y variables en Vercel.
- [ ] Decidir si limpiar los archivos legados viejos de `MyArt/` (`home.html`, `css/`, `js/`, `img/` raíz) una vez revisada la nueva versión.
- [ ] Hacer `git add`, `commit`, `push` a `AieCreations` y conectar el repo a un proyecto nuevo en Vercel.
