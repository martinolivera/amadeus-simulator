# Changelog

Todos los cambios notables en el Simulador Amadeus se documentan en este archivo.

## [1.1.2] - 2026-03-08 (Fix: Comando AN Intuitivo)

### Corregido
- Comando AN ahora soporta formato intuitivo `AN[día][mes][destino]`
- Ejemplo `AN20MAYMADBUE` que estaba en documentación ahora funciona
- Origen por defecto es MAD cuando no se especifica (simplifica ejemplos)

### Mejorado
- Mensajes de error ahora muestran los 4 formatos principales
- Mejor feedback al usuario con ejemplos claros
- Regexes reorganizadas para máxima flexibilidad

### Archivos Modificados
- amadeus.js: Actualizar handleAVL() con 3 regexes en lugar de 2

### Ver
- FIX_v1_1_2.md para detalles técnicos completos

---

## [1.1.1] - 2026-03-08 (PRIORIDAD 1 Completada)

### Mejorado
- Comando NM ahora soporta CHD (child) con fecha de nacimiento
- Comando NM ahora soporta INF (infant) con nombre
- Comando SS con presentación visual mejorada (box HK)
- Función parseAgeData() para validar fechas

### Agregado
- Soporte para formatos: NM1PEREZ/JUAN(CHD/12MAR06)
- Soporte para dos adultos + menor: NM2GARCIA/ROSA/LUIS(CHD/15APR)
- Almacenamiento de información de edad en objeto pasajero

### Documentación
- CHANGELOG_P1.md - Detalles de cambios
- TEST_P1.md - Suite de pruebas
- RESUMEN_P1.md - Resumen ejecutivo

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
- Crear archivo COMANDO_AN.md con guía completa
- Crear archivo MEJORAS_COMANDO_AN.md con detalles técnicos

---

## [1.0.0] - 2026-03-08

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
- Guía de inicio rápido (`INICIO_RAPIDO.md`)
- Guía completa para docentes (`GUIA_DOCENTES.md`)
- 8 ejercicios prácticos para estudiantes (`EJERCICIOS.md`)
- Plan de testing con 20 casos de prueba (`TESTING.md`)
- README con descripción del proyecto (`README.md`)
- Guía de configuración (`SETUP.md`)
- Resumen ejecutivo (`RESUMEN.md`)
- Índice de documentación (`INDICE.md`)

### Licencia
- MIT License para máxima flexibilidad educativa
- Explicación detallada de licencia en español (`LICENSE-ES.md`)
- Headers de licencia en archivos fuente

### Tecnologías
- HTML5 semántico
- CSS3 con estilo retro terminal
- JavaScript ES6 (Vanilla, sin frameworks)
- 100% cliente, sin servidor requerido
- Funciona offline completamente

## Notas de Desarrollo

Este es el primer lanzamiento del Simulador Amadeus. El código está diseñado para ser:
- **Educativo**: Fácil de entender y modificar para estudiantes
- **Mantenible**: Código limpio con comentarios explicativos
- **Extensible**: Fácil de agregar nuevos comandos y aeropuertos
- **Offline**: No requiere conexión a internet ni servidor backend

## Commits Relacionados
- `0c459a7` - Initial commit: Amadeus GDS Simulator v1.0
