#!/bin/bash

# Script de verificación del Simulador Amadeus
# Verifica que todos los archivos están presentes

echo "═══════════════════════════════════════════════════════════"
echo "  SIMULADOR AMADEUS - VERIFICACIÓN DE INSTALACIÓN v1.0"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Directorio del script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Contador
total=0
encontrados=0
faltantes=0

# Array de archivos requeridos
declare -a archivos_requeridos=(
    "index.html"
    "style.css"
    "amadeus.js"
    "data.json"
    "run.sh"
)

declare -a archivos_docs=(
    "README.md"
    "INICIO_RAPIDO.md"
    "EJERCICIOS.md"
    "GUIA_DOCENTES.md"
    "SETUP.md"
    "TESTING.md"
    "RESUMEN.md"
    "ENTREGA.md"
    "INDICE.md"
)

echo "VERIFICACIÓN DE ARCHIVOS"
echo "═══════════════════════════════════════════════════════════"
echo ""

echo "📦 ARCHIVOS EJECUTABLES:"
for archivo in "${archivos_requeridos[@]}"; do
    total=$((total + 1))
    if [ -f "$archivo" ]; then
        size=$(wc -c < "$archivo")
        printf "  ✅ %-20s (%d bytes)\n" "$archivo" "$size"
        encontrados=$((encontrados + 1))
    else
        printf "  ❌ %-20s (FALTANTE)\n" "$archivo"
        faltantes=$((faltantes + 1))
    fi
done

echo ""
echo "📚 DOCUMENTACIÓN:"
for archivo in "${archivos_docs[@]}"; do
    total=$((total + 1))
    if [ -f "$archivo" ]; then
        lines=$(wc -l < "$archivo" 2>/dev/null || echo "0")
        printf "  ✅ %-20s (%d líneas)\n" "$archivo" "$lines"
        encontrados=$((encontrados + 1))
    else
        printf "  ❌ %-20s (FALTANTE)\n" "$archivo"
        faltantes=$((faltantes + 1))
    fi
done

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "RESULTADO:"
echo "  Total esperados: $total"
echo "  Encontrados: ✅ $encontrados"
if [ $faltantes -gt 0 ]; then
    echo "  Faltantes: ❌ $faltantes"
fi
echo ""

if [ $faltantes -eq 0 ]; then
    echo "✅ TODOS LOS ARCHIVOS PRESENTES"
    echo ""
    echo "═══════════════════════════════════════════════════════════"
    echo "PARA COMENZAR:"
    echo ""
    echo "  1. Abre: index.html en tu navegador"
    echo "  2. Lee: INICIO_RAPIDO.md"
    echo "  3. Crea: Tu primer PNR en 5 minutos"
    echo ""
    echo "═══════════════════════════════════════════════════════════"
else
    echo "⚠️  FALTANTES ARCHIVOS - REVISA INSTALACIÓN"
fi

echo ""
