#!/bin/sh
# El panel y el recolector deben detectar secciones con EL MISMO codigo (bloque SEC-BEGIN..SEC-END).
D="$(dirname "$0")/../abrandados-heatmap/assets/js"
ext() { awk '/\/\*SEC-BEGIN\*\//{f=1;next} /\/\*SEC-END\*\//{f=0} f' "$1" | sed 's/^[[:space:]]*//'; }
ext "$D/collector.js" > /tmp/abhm_sec_a.txt; ext "$D/admin.js" > /tmp/abhm_sec_b.txt
if diff -q /tmp/abhm_sec_a.txt /tmp/abhm_sec_b.txt >/dev/null && [ -s /tmp/abhm_sec_a.txt ]; then echo "OK: deteccion de secciones identica en recolector y panel"; else echo "FALLA: la deteccion de secciones difiere"; diff /tmp/abhm_sec_a.txt /tmp/abhm_sec_b.txt | head; exit 1; fi
