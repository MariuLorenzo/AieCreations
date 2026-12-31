# AIE Creations by Mariü

Portfolio interactivo y galería de creaciones con Inteligencia Artificial de **Mariela Lorenzo** (`MariuLorenzo`), construido con **Vite + React** y **Vercel Functions + Resend**.

> Este proyecto nace como evolución independiente de `MyPortfolio` (la v1 estática permanece intacta).

## Características principales
- **Inicio (`/`):** Presentación, sobre mí, las 8 áreas de habilidades, espacio artístico, CTA hacia `AIE Creations` y formulario de contacto funcional.
- **AIE Creations (`/aie-creations`):** Galería filtrable por **tipo / despliegue** (`Video`, `Web desplegada`, `Repositorio`, `Prototipo UX`) y por las **8 áreas de habilidades** (sincronizadas desde `src/data/skills.js`).
- **3 espacios de video listos para YouTube No listado** (con fachada/miniatura liviana y crédito explícito: *Producción, guión y postproducción propias*).
- **Formulario de contacto (`api/contact.js`):** Endpoint serverless en Vercel usando **Resend**, validación en cliente y servidor, campo oculto anti-spam (*honeypot*) y `replyTo`.
- **Animaciones preservadas:** Corazones interactivos del footer y giro 3D del retrato al hover.
- **Imágenes optimizadas:** Assets convertidos a WebP/PNG livianos en `public/img/`.

## Desarrollo local

```bash
npm install
npm run dev
```

Para probar **también** la función `/api/contact` en local:

```bash
cp .env.example .env.local
# Completar RESEND_API_KEY en .env.local
npx vercel dev
```

## Cómo agregar tus videos, webs y Figma

Todo se administra en [`src/data/creations.js`](./src/data/creations.js):
- **Videos (YouTube No listado):** pegá el ID del video en `youtubeId`.
- **Miniaturas:** guardá tus capturas optimizadas en `public/thumbnails/` y referencialas como `/thumbnails/nombre.webp`.
- **Áreas:** usá cualquiera de los `id` definidos en [`src/data/skills.js`](./src/data/skills.js).

## Variables de entorno en Vercel
Configurá estas variables en el proyecto de Vercel (Settings → Environment Variables):
- `RESEND_API_KEY`: clave privada generada en [Resend](https://resend.com/api-keys).
- `CONTACT_EMAIL`: `mariulorenzo@gmail.com` *(sin dominio propio verificado en Resend, debe coincidir con el correo de tu cuenta de Resend)*.

## Documentación de planificación
- [`docs/CONTEXTO.md`](./docs/CONTEXTO.md)
- [`docs/PROGRESO.md`](./docs/PROGRESO.md)
