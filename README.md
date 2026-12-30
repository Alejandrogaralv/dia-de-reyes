# Día de Reyes

Minijuego para regalarle un tatuaje a Andrea. React + Vite, pensado para iPhone en vertical.

    npm install
    npm run dev

La terminal enseña una dirección "Network": ábrela en el iPhone con la misma wifi.

- **Diseños:** los PNG de `src/disenos/` (trazo con fondo transparente). Las fotos de partida están en `src/disenos/originales/` y no se publican.
- **Nombres y texto del vale:** `src/regalo.js`
- **Diálogos y chistes:** `src/guion.js`
- **Saltar a una parte (solo en desarrollo):** `/?escena=tatuar`; también `salon`, `kiosko`, `fans`, `camellos`, `pis`, `puerta`, `dentro`, `catalogo`, `descubrir`, `caja`, `vale`.
- **Música de la tienda:** deja un mp3 o m4a en `src/musica/`.
- **Publicarlo:** `npm run build` y sube la carpeta `dist` a cualquier hosting estático.
