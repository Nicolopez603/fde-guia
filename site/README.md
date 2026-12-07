# Sitio de docs (VitePress)

Genera un sitio estático a partir del Markdown del repo, sin cambiar las consignas.

```bash
cd site
npm install
npm run dev    # http://localhost:5173
npm run build  # salida en .vitepress/dist
```

El `srcDir` apunta al raíz del repo. La barra lateral se arma sola desde las carpetas. Los `README.md` se publican como la página índice de cada carpeta.
