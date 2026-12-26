# Portafolio de Valeria Méndez

**[valeriamendez.github.io](https://valeriamendez.github.io/)**

Página de presentación en español e inglés: proyectos, experiencia, habilidades y formación en Business Intelligence y análisis de datos.

## Cómo editarla

Todo el texto está en `contenido.mjs`, con cada frase en los dos idiomas. Para cerrar un puesto, cambia `fin: null` por el último mes, por ejemplo `'2027-03'`.

```bash
npm run build   # genera index.html, sin instalar dependencias
```

GitHub Pages publica lo que hay en `main`, así que `index.html` se sube junto con el cambio de texto.

## Archivos

| Archivo | Contenido |
|---|---|
| `contenido.mjs` | Textos, fechas y enlaces |
| `construir.mjs` | Genera `index.html` |
| `estilos.css` | Diseño, tema claro y oscuro |
| `sitio.js` | Cambio de idioma |
| `img/` | Capturas e ícono |
