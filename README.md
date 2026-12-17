# Portafolio de Génesis Ondarza

SPA en Angular 21: portada, proyectos por categoría, sobre mí, experiencia y contacto, en español e inglés.

Sitio: https://mqe10.github.io/genesis-ondarza/ (se publica solo con cada push a `main`)

- `npm start`: desarrollo en http://localhost:4200
- `npm run build`: genera `dist/genesis-portfolio/browser`, listo para un hosting estático (incluye `404.html` para rutas directas). En una subcarpeta: `npm run build -- --base-href /carpeta/`

## Dónde editar

- `src/app/data/projects.ts`: proyectos, textos y orden de la galería
- `src/app/data/profile.ts`: experiencia, herramientas, formación y contacto
- `public/art/`: imágenes. Si cambias el tamaño de una, actualiza sus medidas en `src/app/data/art.ts`
- `src/styles.css`: colores, tipografía y espaciado
