# DethKat Studio, web (React + Vite)

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # versión de producción en /dist
```

## Que el formulario te llegue al correo
El navegador no puede enviar correos por sí solo: hace falta algo en un servidor. El visitante
NO necesita ninguna aplicación de correo; escribe en la web y el mensaje te llega a ti. Dos formas:

### A) Web3Forms (la más fácil, gratis, funciona también en local)
1. En web3forms.com escribe tu Gmail y crea una Access Key (te llega por email).
2. Copia `.env.example` como `.env` y pon `VITE_WEB3FORMS_KEY=tu_clave`.
3. Reinicia `npm run dev`.

### B) Tu propio servidor con Gmail (sin servicios de terceros)
La carpeta `api/` ya incluye la función `api/contact.js`. Funciona al desplegar en **Vercel**:
1. En Google activa la verificación en dos pasos y crea una "contraseña de aplicación" (myaccount.google.com/apppasswords).
2. En Vercel, Settings > Environment Variables: `GMAIL_USER` y `GMAIL_APP_PASSWORD` (y opcional `CONTACT_TO`).
3. Despliega. Para probarlo en local usa `npx vercel dev`.
Si `VITE_WEB3FORMS_KEY` existe se usa A; si no, se usa B.

## Estructura
- `src/data/worlds.js`: colores, portadas, capturas y galería. `IMG_BASE` apunta a tu web actual; si descargas las imágenes a `public/img/juegos`, cámbialo a `'/img/juegos'`.
- `src/i18n.jsx`: todos los textos en ES/EN.
- `src/components/`: Hero (letras + logo 3D), Cards (cartas), Table (fotos arrastrables), Oath (pacto), Letter (carta de contacto), Ticker, Embers, Cursor, Dock.
- `src/styles.css`: estilos y paleta por mundo (`body[data-w=...]`).
