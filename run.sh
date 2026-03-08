#!/bin/bash

# Script para lanzar el Simulador Amadeus

echo "╔════════════════════════════════════════════════╗"
echo "║   Simulador Amadeus - GDS Educativo v1.0       ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "Abriendo simulador en navegador..."
echo ""

# Obtener la ruta del directorio actual
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Abrir index.html en el navegador predeterminado
if command -v xdg-open > /dev/null; then
    xdg-open "$DIR/index.html"
elif command -v open > /dev/null; then
    open "$DIR/index.html"
elif command -v firefox > /dev/null; then
    firefox "$DIR/index.html"
elif command -v chromium-browser > /dev/null; then
    chromium-browser "$DIR/index.html"
else
    echo "No se encontró navegador automático."
    echo "Abra manualmente: $DIR/index.html"
fi

echo "Simulador iniciado. ¡Disfrute!"
