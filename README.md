# La Puerta de Michoacán — sitio web

Restaurant boutique. Sitio de una sola página (one-page), estático (HTML/CSS/JS puro, sin build step).

## Cómo correrlo local

```bash
npm install
npm run dev
```

Esto levanta un servidor local con live-reload en `http://localhost:5500`.

Si no quieres instalar nada, también puedes abrir `index.html` directo en el navegador — funciona igual, solo sin live-reload.

## Estructura

```
.
├── index.html          # todo el markup, secciones comentadas
├── css/
│   └── styles.css      # variables de color/tipografía al inicio del archivo
├── js/
│   └── main.js         # efecto de reveal por cursor en el hero
├── assets/
│   └── img/            # aquí van las fotos reales cuando lleguen
└── package.json
```

## Paleta y tipografía

- Colores en `:root` al inicio de `css/styles.css` (`--cream`, `--ink`, `--teal`, `--navy`, `--monarch`, `--rose`).
- Fraunces (títulos) + Work Sans (cuerpo) + IBM Plex Mono (etiquetas) vía Google Fonts.

## Pendientes (buscar `[texto pendiente]` y comentarios en el código)

- [ ] Fotos reales: interior/cocina (`historia-img`), 5 fotos de galería, logos de productos.
      Cuando lleguen, van en `assets/img/` y se reemplazan los placeholders en `index.html`
      (cada uno tiene un comentario `<!-- ... -->` explicando qué línea cambiar).
- [ ] Texto real de la historia del restaurante.
- [ ] Descripciones de San Chepito Toscano y Productos Josefinos.
- [ ] Dirección exacta + iframe de Google Maps embed (sección `#ubicacion`).
- [ ] Horario y teléfono/WhatsApp de reservas.
- [ ] Links reales de Instagram / Facebook / WhatsApp (footer).
- [ ] Correo y teléfono de contacto (footer).

## Deploy

Al ser estático, se puede subir tal cual a Vercel, Netlify, o cualquier hosting básico —
no necesita build step ni variables de entorno.
