#!/bin/sh
# Falla si el recolector lee contenido del usuario (valores, texto, cookies, storage de formularios).
F="$(dirname "$0")/../abrandados-heatmap/assets/js/collector.js"
BAD='\.value|innerText|textContent|innerHTML|outerHTML|\.placeholder|getAttribute|document\.cookie|\.dataset|\.href|\.src'
if grep -nE "$BAD" "$F"; then echo "FALLA: el recolector lee contenido del usuario"; exit 1; fi
SIZE=$(wc -c < "$F"); [ "$SIZE" -lt 15360 ] || { echo "FALLA: recolector supera 15 KB ($SIZE)"; exit 1; }
echo "OK: privacidad y peso ($SIZE bytes)"
