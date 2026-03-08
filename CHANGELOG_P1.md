# Changelog - PRIORIDAD 1 (v1.1.1)

**Fecha:** 8 de marzo de 2026  
**Versión:** v1.1.1  
**Tema:** Implementación de mejoras PRIORIDAD 1 para nominación y venta de segmentos

## Resumen de Cambios

Se implementaron las mejoras identificadas en PRIORIDAD 1 del análisis de consistencia, enfocadas en mejorar la experiencia educativa sin agregar complejidad innecesaria.

---

## 1. Comando NM - Nominación de Pasajeros (MEJORADO)

### Cambios Realizados

#### Antes (v1.0):
```
- Solo soportaba formato básico: NM1FISCHER/VALERIA
- Soporte limitado para menores: (INF/ANA) sin edad
- No guardaba información de edad/fecha de nacimiento
```

#### Después (v1.1.1):
```
- Soporte completo para CHD con fecha de nacimiento: NM1PEREZ/JUAN(CHD/12MAR06)
- Soporte para INF con nombre del infante: NM1PEREZ/JUAN(INF/ANA)
- Almacenamiento de información de edad: campo 'age' en objeto pasajero
- Función auxiliar parseAgeData() para validar fechas
- Mensajes mejorados que muestran edad cuando existe
```

### Nuevos Formatos Soportados

| Formato | Ejemplo | Descripción |
|---------|---------|-------------|
| ADT Simple | `NM1FISCHER/VALERIA` | Adulto individual |
| Dos ADT | `NM2PEREZ/JOSE/MARIA` | Dos adultos mismo apellido |
| ADT + CHD | `NM1PEREZ/JUAN(CHD/12MAR06)` | Adulto acompañando menor (edad) |
| ADT + INF | `NM1PEREZ/JUAN(INF/ANA)` | Adulto acompañando infante |
| CHD Directo | `NM1PEREZ/MARIA(CHD/08DEC19)` | Menor como pasajero principal |

### Ejemplo de Uso

```
AN20MAYBUE
→ PNR: O7K4X8 creado

NM1PEREZ/JUAN(CHD/12MAR06)
→ Pasajero nominado: PEREZ/JUAN (CHD)
  Fecha nac: 12MAR06

SS1
→ Segmento HK confirmado
```

### Campos del Objeto Pasajero

```javascript
{
    lastName: "PEREZ",           // Apellido
    firstName: "JUAN",           // Nombre
    type: "CHD",                 // ADT | CHD | INF
    age: "12MAR06",              // Fecha nacimiento (opcional)
    infantName: "ANA"            // Nombre infante (solo si INF)
}
```

---

## 2. Comando SS - Venta de Segmento (MEJORADO)

### Cambios Realizados

#### Antes (v1.0):
```
Presentación simple sin énfasis en la confirmación HK
```

#### Después (v1.1.1):
```
Presentación mejorada con:
- Box visual con bordes ASCII
- Marcador de confirmación "✓ CONFIRMADO"
- Formato tabulado y organizado
- Información clara de estado HK
```

### Nuevo Formato de Salida

```
┌─ CONFIRMACIÓN DE VENTA HK ─────────────────────────┐
│                                                     │
│ VUELO:      IBERIA IB650                            │
│ RUTA:       MAD → BUE                               │
│ FECHA:      20MAY26                                 │
│ CLASE:      ECONOMY (Y)                             │
│ STATUS:     HK ✓ CONFIRMADO                         │
│                                                     │
│ SEGMENTO EN PNR: 1                                  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Mejoras Educativas

- **Énfasis HK**: Muestra claramente que es una confirmación (HK = HOLD CONFIRMED)
- **Presentación Profesional**: Formato similar al de sistemas reales
- **Confirmación Visual**: El símbolo ✓ refuerza la confirmación
- **Claridad**: Fácil identificación de detalles del vuelo

---

## 3. Funcionalidad Nueva: parseAgeData()

Se agregó una función auxiliar para validar y procesar datos de edad:

```javascript
parseAgeData(dateStr) {
    // Soporta formatos: 12MAR06, 12/03/06, 12-03-06
    // Retorna fecha en formato Amadeus si es válida
}
```

Esta función puede extenderse para validación más estricta en futuras versiones.

---

## Impacto Educativo

### Para Estudiantes de Turismo
- ✅ Pueden crear PNRs más realistas con menores
- ✅ Aprenden los formatos correctos de Amadeus para CHD/INF
- ✅ Entienden la información de edad/nacimiento en reservas
- ✅ Ven confirmaciones HK de forma profesional

### Para Estudiantes de Informática
- ✅ Parseo mejorado de expresiones regulares
- ✅ Manejo de estructuras con campos opcionales
- ✅ Función auxiliar para validación de datos
- ✅ Mejora de presentación sin cambiar lógica

---

## Archivos Modificados

| Archivo | Líneas | Cambios |
|---------|--------|---------|
| `amadeus.js` | 379-510 | Métodos handleSS() y handleNM() mejorados + nueva función parseAgeData() |
| `amadeus.js` | 21 | Versión actualizada a v1.1.1 |

---

## Testing Recomendado

```bash
# Caso 1: Nominación de adulto + menor
AN20MAYBUE
NM1PEREZ/JUAN(CHD/12MAR06)
SS1
RF

# Caso 2: Nominación de adulto + infante
AN15JUNMADMIA
NM1FISCHER/VALERIA(INF/CARLOS)
SS1
RF

# Caso 3: Dos adultos
AN15JUNMADMIA
NM2GARCIA/CARLOS/ROSA
SS1
RF

# Caso 4: Confirmación SS mejorada
AN20MAYBUE
SS1  # Observe el nuevo formato de confirmación HK
```

---

## Próximos Pasos

Estas mejoras cierran la lista de PRIORIDAD 1. Las siguientes mejoras potenciales (PRIORIDAD 2) incluyen:

- **ST** (Seat Selection): Reserva de asientos con 4 formatos
- **SR** (Special Requests): Solicitudes especiales (WCHR, CHLD, UM, PETC, AVIH)

Se recomienda aguardar confirmación del usuario antes de implementar PRIORIDAD 2.

---

## Notas Técnicas

- La función `parseAgeData()` puede retornar null si el formato no es válido
- Los campos age e infantName son opcionales en el objeto pasajero
- El parseo de CHD vs INF se realiza automáticamente en la regex
- La presentación mejorada de SS usa caracteres ASCII universales para compatibilidad
