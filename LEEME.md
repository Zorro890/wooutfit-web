# Wooutfit — sitio legal

Sitio estático con las páginas legales, de soporte y la landing de Wooutfit:

- `index.html` (portada / landing)
- `terminos/index.html`
- `privacidad/index.html`
- `eliminar-cuenta/index.html`
- `soporte/index.html`
- `404.html` (mismo diseño que la landing)

Titular: Adam y Hector (provincia de Madrid, España). Contacto: `wooutfit.support@gmail.com`.

El contenido legal se corresponde con la versión 1.8 de `src/content/legal.ts` de la app.

No hay teléfono ni dirección en la página de soporte. El único contacto de soporte es `wooutfit.support@gmail.com`.

## Landing

- `landing.css`: estilos de la portada y de la 404. Las páginas legales siguen usando `styles.css` sin cambios.
- `assets/images/`: icono, favicon, `apple-touch-icon`, imagen Open Graph (`og-image.png`) y capturas reales en WebP.
- `assets/store-badges/`: insignias oficiales de App Store y Google Play, sin modificar (ver su `LEEME.md`).
- Las URLs y el estado de las tiendas están solo en `STORE_LINKS`, al final de `index.html`. Ahora mismo App Store está activa (`ready: true`) y Google Play sigue como «Próximamente» (`ready: false`). Para activar Google Play: cambiar su `ready` a `true` cuando la ficha pública esté disponible.
- `robots.txt` y `sitemap.xml`: activos. Las páginas ya no llevan `noindex, nofollow`.
- La landing y la 404 incluyen un botón de cambio de tema claro/oscuro en la cabecera; guarda solo la preferencia de tema en `localStorage` (`wooutfit-theme`). Sin cookies ni analítica.

### Ver en local

```powershell
cd C:\Users\adamx\Documents\wooutfit-web
python -m http.server 4173 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4173/`.
