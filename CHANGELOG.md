# Changelog

Formato: Agregado / Cambiado / Corregido. Las versiones siguen `ABHM_VERSION`.

## 0.8.2
- **Cambiado:** el tema Noamdan ahora tiene todas las esquinas rectas (menú, botones, etiquetas, puntos, globo informativo) y el indicador de puntaje de cada sección es un cuadrado, como en noamdan.com.
- **Cambiado:** "Hot" va en rojo en el logotipo del panel.
- **Cambiado:** README reescrito con la voz de noamdan.com y la galería nueva, con el panel lateral.
- **Corregido:** capturas de la documentación y de noamdan.com actualizadas; algunas mostraban el panel anterior.

## 0.8.1
- **Nuevo logo:** isotipo propio de Hot Finger (una grilla de celdas de calor: de azul a rojo, con la celda más caliente en una esquina). Reemplaza al isotipo de Noamdan en el panel, el menú de WordPress y el informe.
- **Agregado:** `icon.png` e imagen para redes (`social-preview.png`, 1280×640) en `.github/assets/`.
- **Corregido:** las capturas de la documentación salían con un borde sobrante arriba y a los lados; ahora salen a ras del panel.

## 0.8.0
- **Agregado:** panel lateral junto al mapa con tres pestañas: **Lectura**, **Plan** (los 5 cambios más importantes) y **Sección** (detalle y componentes de la sección elegida).
- **Cambiado:** al hacer clic en una sección del mapa se abre su detalle en el panel lateral, sin tener que bajar; "← Todas las secciones" vuelve al panel general con las secciones numeradas y con color.
- **Mejorado:** las secciones sin título claro se nombran por su primer texto ("Sección «Armá tu PC…»") en vez de por una clase técnica como "grid".

## 0.7.0
- **Cambiado:** el plugin pasa a llamarse **Hot Finger** (carpeta `hot-finger`, archivo `hot-finger.php`). Autoría de Daniel Campos Lozada (noamdan.com), con Abrandados (abrandados.com) como crédito con su logo y link. Los datos internos conservan el prefijo `abhm`, así que no se pierde nada al migrar.
- **Agregado:** tema **Noamdan**, con la identidad de noamdan.com (hueso, negro y cobalto, Heebo e IBM Plex Mono, líneas gruesas y esquinas rectas). Es el tema por defecto; los demás se conservan.
- **Agregado:** marca Hot Finger en el panel (logo con la marca de Noamdan), logo de Abrandados con link en el pie y en "Acerca de y créditos".

## 0.6.2
- **Agregado:** al hacer clic en una sección (en la tabla, en el mapa o en la pestaña Secciones) se abre su detalle con los componentes.
- **Agregado:** botones para volver: "Volver a todas las secciones", "Ver todas las secciones numeradas" y "Quitar marcas del mapa".
- **Cambiado:** las secciones se marcan numeradas y con el color de su estado (verde, ámbar, rojo) sobre el mapa.

## 0.6.1
- **Agregado:** actualizaciones desde GitHub: WordPress avisa en Plugins cuando hay un release nuevo y lo instala con el botón habitual. Consulta solo la API pública de GitHub, sin enviar datos del sitio ni de las visitas. Se desactiva con `define( 'ABHM_NO_UPDATES', true );`.

## 0.6.0
- **Agregado:** inspector dentro del Mapa de calor: debajo del mapa de cada página hay un **Plan de mejoras** (top 5 con impacto, esfuerzo y confianza), las **secciones** de la página y los **elementos más usados**.
- **Agregado:** nombres humanos para los elementos ("Botón: Agregar al carrito", "Producto: Notebook Gamer 15") en lugar de selectores técnicos, con reconocimiento de piezas típicas de WooCommerce.
- **Agregado:** "uso sobre quienes lo ven" (clics divididos por las visitas que llegaron hasta ese punto de la página) y comparación contra el promedio de su tipo.
- **Agregado:** nivel de confianza en cada conclusión, según visitas de la página y clics del elemento.

## 0.5.0
- **Agregado:** informe mucho más detallado: hallazgos calculados en español, indicadores con tasas (clics por visita, % en vano y muertos, alcance de scroll), comparación de móvil, tablet y escritorio, zonas calientes por página, elementos con problemas, embudo con tasas, alertas y notas.
- **Agregado:** "Datos para IA": el informe se copia o descarga como Markdown compacto (con glosario e instrucciones) o como JSON.
- **Agregado:** capturas opcionales en el informe, con el mapa de calor de las 3 páginas principales (apagadas por defecto).
- **Agregado:** pie del panel con enlace a Abrandados y tarjeta "Acerca de y créditos" en Ajustes (autoría de Abrandados, diseño y desarrollo de Daniel Campos Lozada, noamdan.com, licencia MIT).
- **Cambiado:** cabecera del plugin con autor, URL del autor, URL del plugin y licencia.

## 0.4.2
- **Agregado:** velo oscuro ajustable entre la página y el calor, para leer mejor.

## 0.4.1
- **Corregido:** el mapa respeta el alto real de la página. Se fijan las unidades `vh`, se cargan las imágenes diferidas y se espera a que la altura se estabilice antes de dibujar. Antes, en páginas con secciones de `100vh` o imágenes diferidas, el calor se dibujaba para una altura y la página terminaba midiendo otra.
- **Corregido:** tope de tamaño del lienzo para páginas muy largas (se dibuja a menor resolución en vez de fallar).
- **Corregido:** el interruptor "Mapa visible" no apagaba el calor por un conflicto con la animación de entrada.

## 0.4.0
- **Agregado:** temas de marca (Abrandados y seis tiendas) con selector en Ajustes y tipografías autoalojadas.

## 0.3.1
- **Cambiado:** panel rediseñado sobre una retícula de 8 px, barra superior fija, navegación con íconos y grupos, motion con tokens de duración y curvas, respeto de `prefers-reduced-motion`, foco visible y puntaje en anillo.

## 0.3.0
- **Agregado:** panel nuevo con mapas por capas, comparación entre períodos, secciones y componentes con auditoría de diseño, ranking de elementos, embudo, capturas históricas, informe imprimible, alertas y notas.

## 0.2.x
- **Agregado:** recolector v0.3 (clics muertos, movimiento del cursor, tiempo por sección), agregados por elemento y sección, capturas del HTML público, alertas, notas y embudo.

## 0.1.x
- **Agregado:** primera versión: recolector de clics, clics en vano y scroll, agregación incremental, mapa de calor, ajustes y reglas de privacidad.
