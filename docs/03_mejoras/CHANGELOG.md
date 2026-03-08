# Changelog - Historial de Cambios

Todos los cambios notables en el Simulador Amadeus se documentan en este archivo.

---

## [1.1.2] - 2026-03-08 (Fix: Comando AN - Simplificación de Formatos)

### Corregido
- Comando AN simplificado: eliminado formato ambiguo `AN[destino]`
- Solo 2 formatos válidos que requieren origen y destino explícitos
- Mensajes de error actualizados reflejando los formatos válidos

### Cambios
- **Removido:** `regexSimple = /^AN([A-Z]{3})$/` (formato `ANMAD`)
- **Mantiene:** `regexComplete` y `regexShort` únicamente
- Todos los comandos AN ahora requieren especificar origen y destino

### Formatos Válidos
1. Corto: `AN[día][mes][destino]` → Ej: `AN20MAYBUE`
2. Completo: `AN[día][mes][año][origen][destino]` → Ej: `AN15AUG26MADMIA`

### Documentación Actualizada
- `docs/02_comandos/COMANDO_AN.md` - Removida sección "Disponibilidad Corta con Origen por Defecto"
- `docs/03_mejoras/FIX_v1_1_2.md` - Actualizado para reflejar 2 formatos

### Archivos Modificados
- amadeus.js (lines ~200-280)

---

## [1.1.1] - 2026-03-08 (PRIORIDAD 1 Completada)

### Mejorado
- Comando NM ahora soporta CHD (child) con fecha de nacimiento
- Comando NM ahora soporta INF (infant) con nombre
- Comando SS con presentación visual mejorada (box HK)
- Función parseAgeData() para validar fechas

### Agregado
- Soporte para formatos: `NM1PEREZ/JUAN(CHD/12MAR06)`
- Soporte para dos adultos + menor: `NM2GARCIA/ROSA/LUIS(CHD/15APR)`
- Almacenamiento de información de edad en objeto pasajero

### Documentación
- CHANGELOG_P1.md - Detalles de cambios
- TEST_P1.md - Suite de pruebas
- RESUMEN_P1.md - Resumen ejecutivo

### Archivos Modificados
- amadeus.js
- docs/02_comandos/COMANDO_NM.md
- docs/02_comandos/COMANDO_SS.md

---

## [1.1.0] - 2026-03-08 (Mejoras al Comando AN)

### Mejorado
- Comando AN completamente rediseñado según manual Amadeus oficial
- Soporte para 7 formatos diferentes de consulta
- Sistema de estados de disponibilidad estándar Amadeus (9, 8-1, L, W, R, C, S, X)
- Filtrado por aerolínea, clase, horario, asientos y conexiones
- Presentación mejorada con leyenda de disponibilidad
- Mejor manejo de errores con sugerencias de formato

### Agregado
- Nueva función `getClassAvailability()` para cálculo de estados
- Documentación detallada en COMANDO_AN.md
- Documentación de cambios en MEJORAS_COMANDO_AN.md

### Documentación
- docs/02_comandos/COMANDO_AN.md
- docs/03_mejoras/MEJORAS_COMANDO_AN.md

### Archivos Modificados
- amadeus.js
- amadeus.html
- amadeus.css

---

## [1.0.0] - 2026-03-08 (Versión Inicial)

### Agregado
- Sistema de reservas turísticas educativo basado en Amadeus GDS
- Terminal interactiva con interfaz retro (verde sobre negro)
- 12+ comandos implementados:
  - `AN` / `AVL` - Solicitud de disponibilidad de vuelos
  - `SS` - Venta de segmento
  - `NM` - Nominación de pasajeros
  - `TK` - Time limit (fecha de vencimiento)
  - `RF` - Firma de reserva
  - `ET` - Cierre de reserva
  - `ER` - Cierre y despliegue de reserva
  - `IG` - Ignorar cambios
  - `DAC` - Decodificar código de aeropuerto
  - `DNA` - Decodificar código de aerolínea
  - `HELP` - Mostrar ayuda
  - `CLEAR` - Limpiar pantalla

- Base de datos efímera con:
  - 7 aeropuertos (MAD, BUE, BCN, AQP, JFK, CDG, LHR)
  - 5 aerolíneas (IB, AR, BA, AA, LH)
  - 4 vuelos de ejemplo (MAY y JUN)

- Validación de formato de comandos con expresiones regulares
- Interfaz responsiva HTML5 + CSS3
- Sistema de estado de PNR en tiempo real
- Conversión automática a mayúsculas de entrada de usuario

### Documentación
- INICIO_RAPIDO.md - Guía de inicio rápido
- GUIA_DOCENTES.md - Guía completa para docentes
- EJERCICIOS.md - 8 ejercicios prácticos para estudiantes
- TESTING.md - Plan de testing con 20 casos de prueba
- README.md - Descripción del proyecto
- SETUP.md - Guía de configuración
- RESUMEN.md - Resumen ejecutivo

### Archivos Creados
- amadeus.html
- amadeus.js
- amadeus.css
- amadeus.json

---

## Formato de Changelog

Cada entrada sigue el formato [Keep a Changelog](https://keepachangelog.com/):

- **Agregado** - Nuevas funcionalidades
- **Mejorado** - Mejoras a funcionalidades existentes
- **Corregido** - Bugs corregidos
- **Removido** - Funcionalidades removidas
- **Deprecado** - Funcionalidades que serán removidas
- **Seguridad** - Fixes de seguridad

---

**Última actualización:** 8 de marzo de 2026  
**Versionado:** [Semantic Versioning](https://semver.org/)
