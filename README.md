<div align="center">
  <img src=".github/assets/icon.png" width="112" alt="Logo de Hot Finger: grilla de celdas de calor, de azul a rojo, con la celda más caliente abajo a la derecha">
  <h1>Hot Finger</h1>
  <p><b>Mapa de calor gratis para WordPress y WooCommerce.<br>Mide dónde hace clic la gente y te dice qué sección de la página mejorar.</b></p>
  <img src="https://img.shields.io/badge/WordPress-6%2B-blue?style=flat-square" alt="WordPress 6+">
  <img src="https://img.shields.io/badge/PHP-7.4%20a%208.3-777bb3?style=flat-square" alt="PHP 7.4 a 8.3">
  <img src="https://img.shields.io/badge/recolector-7.7%20KB-1f3fe0?style=flat-square&labelColor=141413" alt="Recolector de 7.7 KB">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-1f3fe0?style=flat-square&labelColor=141413" alt="Licencia MIT"></a>
  <img src="https://img.shields.io/badge/privacidad-sin%20cookies%20ni%20IP-141413?style=flat-square" alt="Sin cookies ni IP">
  <br><br>
  <img src=".github/assets/hero-mapa.jpg" width="900" alt="Hot Finger: mapa de calor de clics sobre la página de una tienda, con las secciones numeradas y la lectura al costado">
</div>

**Hot Finger es un plugin gratuito y de código abierto (MIT) que agrega mapas de calor, feedback de diseño por sección e informes listos para IA a sitios WordPress y tiendas WooCommerce, sin cookies, sin guardar la IP y sin leer lo que escribe la gente.**

Creado por [Daniel Campos Lozada (Noamdan)](https://noamdan.com/hot-finger), director creativo en Buenos Aires, junto a [Abrandados | Brand Growth Company](https://abrandados.com), la agencia que lo usa en producción.

<p>
  <a href="https://noamdan.com/hot-finger"><b>noamdan.com</b></a> &nbsp;·&nbsp;
  <a href="https://abrandados.com"><img src=".github/assets/abrandados-logo.svg" height="22" alt="Abrandados | Brand Growth Company" align="center"></a>
</p>

## Por qué

- **Ves lo que la gente hace, no lo que suponés.** Clics, clics en vano, clics muertos, scroll y movimiento del cursor sobre la página real.
- **Feedback por sección y por componente.** Cada bloque de la página recibe un puntaje y recomendaciones en español: qué se ve, qué se usa, qué estorba.
- **Liviano y privado.** Un recolector de 7,7 KB, sin cookies, sin IP y sin leer nunca lo que escribe la persona. Carrito, checkout y mi cuenta quedan fuera.
- **Una marca, un panel.** El panel se viste con los colores y la tipografía de cada tienda.

## Funciones

### Mapas de calor
- Cinco capas: **Clics**, **En vano** (clics repetidos), **Muertos** (clics en algo que no responde), **Movimiento** y **Scroll**.
- Globo informativo que aparece solo donde hay calor: qué elemento es, cuánta gente lo usa y una sugerencia.
- **Comparación con el período anterior**: rojo donde ganó clics, celeste donde perdió.
- **Velo oscuro** ajustable para leer el calor sobre cualquier diseño, e intensidad regulable.
- Filtros por hora, día, semana, mes, semestre y año, y por escritorio, tablet o móvil.

### Secciones y componentes
- Detecta las secciones de la página y mide, para cada una, cuánta gente la ve, cuánto tiempo la mira y cuántos clics recibe.
- **Auditoría de diseño**: contraste, tamaño de letra, zonas táctiles, exceso de botones, espacio vacío y exceso de texto.
- Puntaje de 0 a 100 (Bien, Atención, Revisar) y feedback en español.
- "Ver componentes": botones, enlaces, imágenes y títulos de cada sección, con su tasa de uso.

### Seguimiento
- **Capturas históricas**: guarda cómo se veía la página (hace un día, una semana, un mes, un año) y muestra el mapa de calor sobre cada versión.
- **Embudo**: visitas, producto visto, "Agregar al carrito" y pedidos de WooCommerce, con variación contra el período anterior.
- **Alertas** cuando algo cambia fuerte (clics por visita, clics en vano, scroll) y **notas** de cambios de diseño marcadas sobre el gráfico.
- **Informe detallado** para imprimir o guardar como PDF: hallazgos calculados, indicadores contra el período anterior, móvil/tablet/escritorio, zonas calientes por página, elementos con problemas y embudo con tasas.
- **Datos para IA**: copiá o descargá el informe como Markdown compacto (con glosario e instrucciones) o JSON, listo para pegar en ChatGPT, Claude u otra IA. Pesa unos 6 KB y no incluye datos personales. [Ver un ejemplo](docs/ejemplo-informe-ia.md).
- **Capturas opcionales** en el informe: las 3 páginas principales con su mapa de calor. Vienen apagadas porque cargan las páginas reales y lo hacen más pesado.

### Temas
Noamdan (por defecto, la identidad de noamdan.com), Abrandados, ElectroPC, Compumar, Compumax, Múltiplo, Hardmaster y Astrohard. Los colores y las tipografías de cada marca están en [`assets/themes.css`](hot-finger/assets/themes.css). La escala del mapa de calor no cambia con el tema: el color significa lo mismo en todas las tiendas.

## Galería

#### Secciones y componentes
![Lista de secciones con puntaje, métricas y feedback](.github/assets/secciones.png)

#### Comparación con el período anterior
![Mapa de diferencias: rojo gana clics, celeste pierde](.github/assets/comparar-periodos.jpg)

#### Resumen
![KPIs con variación, tendencia con notas y tabla de páginas](.github/assets/seccion-resumen.png)

#### Embudo de compra
![Etapas desde la visita hasta el pedido](.github/assets/embudo.png)

#### Capturas históricas
![Versiones guardadas de la página y atajos por época](.github/assets/capturas-historicas.png)

#### Informe
![Informe detallado con hallazgos, indicadores, dispositivos y botones para copiar los datos a una IA](.github/assets/informe.png)

#### Créditos dentro del plugin
![Ajustes con la tarjeta Acerca de y créditos y el pie del panel](.github/assets/ajustes-creditos.png)

#### Temas por marca
![Selector de temas en Ajustes](.github/assets/temas.png)

| Compumax | Hardmaster |
|---|---|
| ![Mapa de calor con el tema Compumax](.github/assets/tema-compumax.jpg) | ![Resumen con el tema Hardmaster](.github/assets/tema-hardmaster.png) |

> Las capturas usan datos de demostración, no datos de ninguna tienda.

## Instalación

1. Descargá el repo (**Code → Download ZIP**), copiá la carpeta [`hot-finger/`](hot-finger) en `wp-content/plugins/` (o bajá el `.zip` del [último release](https://github.com/danielcamposlozada/hot-finger/releases/latest) desde **Plugins → Añadir nuevo → Subir plugin**) y activá el plugin.
2. Entrá en **Hot Finger → Ajustes** y activá **Medir visitas** (viene apagado).
3. Elegí el tema de la marca y el muestreo (porcentaje de visitas que se miden).

Después de actualizar archivos del plugin, dejá las carpetas en `755` y los archivos en `644`, o el servidor web no podrá leer el recolector ni el CSS.

> **Actualizaciones:** el plugin consulta los releases de este repositorio (API pública de GitHub, sin datos del sitio) y WordPress avisa cuando hay una versión nueva. Para desactivarlo: `define( 'ABHM_NO_UPDATES', true );` en `wp-config.php`.

## Cómo funciona

1. Un recolector liviano envía eventos con `sendBeacon` cada 10 segundos y al salir de la página.
2. Cada 5 minutos (y al abrir el panel) se agregan en una grilla de calor, por hora y luego por día. Los eventos crudos se borran a los 30 días.
3. El panel dibuja el calor sobre la página real y calcula las secciones con el mismo algoritmo que usa el recolector.

## Privacidad

- No se guarda la IP ni se usan cookies. La sesión es un código aleatorio con hash.
- Nunca se lee texto, valores de formularios, enlaces ni contenido de la página. El selector es estructural (`tag#id.clase`).
- **Nunca se mide** carrito, checkout, finalizar compra, mi cuenta, accesos ni el panel de WordPress. Esta exclusión no es configurable.
- Administradores y bots quedan fuera. Un interruptor de corte (`ABHM_DISABLED` en `wp-config.php`) apaga todo al instante.
- Las pruebas [`tests/privacy-check.sh`](tests/privacy-check.sh) impiden que el recolector lea contenido y limitan su peso.

## Requisitos

WordPress 6 o superior y PHP 7.4 a 8.3. WooCommerce es opcional (se usa para contar pedidos en el embudo).

## Pruebas

```bash
sh tests/privacy-check.sh   # privacidad y peso del recolector
sh tests/dom-sync.sh        # detección de secciones idéntica en recolector y panel
```

La vista previa con datos de demostración está en `tests/demo/preview.html` (abrila en el navegador desde el repo).

## Estructura

| Carpeta | Contenido |
|---|---|
| `hot-finger/` | El plugin: recolector, API REST, agregación, capturas, alertas y panel |
| `tests/` | Pruebas de privacidad, de sincronía de secciones y la vista previa de demostración |
| `docs/` | Plan de desarrollo (PDF), sistema de diseño y capturas de trabajo |

## Estado

Versión **0.7.0**. En producción en seis tiendas de Abrandados. Ver [`CHANGELOG.md`](CHANGELOG.md).

## Preguntas frecuentes

**¿Qué es Hot Finger?** Un plugin de WordPress que muestra dónde hacen clic, hasta dónde bajan y qué ignoran las personas que visitan tu sitio, con un puntaje y recomendaciones por cada sección.

**¿Es gratis?** Sí. Es de código abierto con licencia MIT: podés usarlo, modificarlo y distribuirlo sin costo.

**¿Necesita cookies o un aviso de cookies?** No usa cookies ni guarda la IP. Aun así, revisá la normativa de tu país con tu asesor legal.

**¿Funciona con WooCommerce?** Sí. Mide categorías y fichas de producto, y suma un embudo de visitas, producto visto, agregar al carrito y pedidos. Carrito, checkout y mi cuenta nunca se miden.

**¿Hace más lento el sitio?** El recolector pesa 7,7 KB y envía datos en segundo plano. Podés bajar el muestreo si el sitio tiene mucho tráfico.

**¿Puedo usarlo con ChatGPT o Claude?** Sí. El informe se exporta en Markdown o JSON compactos, sin datos personales, para pegarlos en una IA y pedirle un plan de mejoras.

**¿Cómo se actualiza?** WordPress avisa cuando hay un release nuevo en este repositorio.

## English summary

Hot Finger is a free, open-source (MIT) WordPress/WooCommerce heatmap plugin with per-section design feedback: clicks, rage clicks, dead clicks, scroll depth and cursor movement, period comparison, historical page snapshots, a purchase funnel, alerts, printable reports and AI-ready exports (Markdown/JSON). The collector is 7.7 KB, cookieless, IP-free and never reads user content; cart, checkout and account pages are never measured. Created by [Daniel Campos Lozada (Noamdan)](https://noamdan.com/hot-finger) with [Abrandados | Brand Growth Company](https://abrandados.com).

## Autor y licencia

Creado por [Daniel Campos Lozada](https://noamdan.com), director creativo en Buenos Aires, dentro del [Laboratorio de Noamdan](https://noamdan.com/laboratorio#herramientas), junto a [Abrandados | Brand Growth Company](https://abrandados.com).

Licencia [MIT](LICENSE): es gratis, podés usarlo, modificarlo y distribuirlo.
