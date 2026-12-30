# Wooutfit — sitio legal

Sitio estático con las páginas legales y de soporte de Wooutfit:

- `index.html` (portada / landing)
- `terminos/index.html`
- `privacidad/index.html`
- `eliminar-cuenta/index.html`
- `soporte/index.html`
- `404.html` (mismo diseño que la landing)

Titular: Adam y Hector (provincia de Madrid, España). Contacto: `wooutfit.support@gmail.com`.

El contenido legal se corresponde con la versión 1.8 de `src/content/legal.ts` de la app.

Las páginas incluyen temporalmente `<meta name="robots" content="noindex, nofollow">`. Hay que quitarlo antes del lanzamiento público.

No hay teléfono ni dirección en la página de soporte. El único contacto de soporte es `wooutfit.support@gmail.com`.

## Landing (rama `landing`)

- `landing.css`: estilos de la portada y de la 404. Las páginas legales siguen usando `styles.css` sin cambios.
- `assets/images/`: icono, favicon, `apple-touch-icon`, imagen Open Graph (`og-image.png`) y capturas reales en WebP.
- `assets/store-badges/`: insignias oficiales de App Store y Google Play, sin modificar (ver su `LEEME.md`).
- Las URLs de las tiendas están solo en `STORE_LINKS`, al final de `index.html`. Con `ready: false` las insignias se muestran como «Próximamente» y sin enlace activo. El día del lanzamiento: poner `ready: true` y la URL de Apple con el número real de app.
- `robots.txt.draft` y `sitemap.xml.draft`: borradores preparados, sin activar. El día del lanzamiento (al quitar `noindex`), renombrarlos a `robots.txt` y `sitemap.xml`.

### Ver en local

```powershell
cd C:\Users\adamx\Documents\wooutfit-web
python -m http.server 4173 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4173/`.
