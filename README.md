# Abrandados Heatmap

Plugin de WordPress de mapas de calor y feedback de diseño, un producto de **Abrandados | Brand Growth Company**.
Mide clics, clics en vano y muertos, scroll, movimiento del cursor y tiempo por sección, sin leer contenido de las personas.

## Qué incluye
- **Mapas de calor** por capas, con comparación entre períodos y capturas históricas de la página.
- **Secciones y componentes**: puntaje, uso real y auditoría de diseño (contraste, tipografía, zonas táctiles) con feedback en español.
- Ranking de elementos, embudo de compra (hasta "Agregar al carrito"), alertas, notas, informe imprimible.
- **Temas de marca** en Ajustes: Abrandados (base), ElectroPC, Compumar, Compumax, Múltiplo, Hardmaster y Astrohard.

## Privacidad
Carrito, checkout, mi cuenta y accesos nunca se miden. No se guarda IP ni se usan cookies. Apagado por defecto
(`abhm_enabled`) y con interruptor de corte `ABHM_DISABLED` en `wp-config.php`. Ver `docs/Abrandados-Heatmap-Plan.pdf`.

## Requisitos
WordPress 6+, PHP 7.4 o superior (probado en 7.4 y 8.3).

## Estructura
- `abrandados-heatmap/`: el plugin (carpeta que se instala en `wp-content/plugins/`).
- `tests/`: `privacy-check.sh` (reglas de privacidad y peso del recolector), `dom-sync.sh` (detección de secciones idéntica en recolector y panel) y `demo/` (vista previa con datos de ejemplo).
- `docs/`: plan de desarrollo, sistema de diseño y capturas.

## Temas
Los colores y tipografías de cada marca están en `abrandados-heatmap/assets/themes.css` (un bloque por tema).
Las tipografías están autoalojadas en `assets/fonts/themes/` (licencia OFL). La escala del mapa de calor no cambia con el tema.

## Versionado
Cada cambio visual o de JS sube `ABHM_VERSION` (se usa como `?ver=` para saltear la caché de CDN).
