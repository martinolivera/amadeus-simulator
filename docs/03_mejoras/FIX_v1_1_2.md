# Fix v1.1.2 - Comando AN Intuitivo

**Fecha:** 8 de marzo de 2026  
**Versión:** v1.1.2  
**Tipo:** Bug Fix + UX Improvement

---

## Problema Reportado

La documentación recomendaba usar `AN20MAYBUE` como ejemplo introductorio, pero el simulador rechazaba este comando con error de formato.

```
A> AN20MAYBUE
ERROR: Formato incorrecto.
```

**Causa:** La regex solo soportaba:
1. `AN[destino]` (ej: `ANMAD`)
2. `AN[día][mes][año][origen][destino]` (ej: `AN20MAY26MADBUE`)

Pero no soportaba el formato intuitivo: `AN[día][mes][destino]` (ej: `AN20MAYBUE`)

---

## Solución Implementada

### Nuevos Formatos Soportados

Se agregó soporte para 3 formatos, procesados en orden:

| Formato | Ejemplo | Significado |
|---------|---------|-------------|
| **Simple** | `ANMAD` | Disponibilidad a MAD hoy |
| **Corto** ✨ | `AN20MAYBUE` | 20 de mayo, MAD→BUE (NUEVO) |
| **Completo** | `AN20MAY26MADBUE` | 20 mayo 2026, MAD→BUE |
| **Con filtro** | `AN20MAYBUE/IB` | Con filtro (aerolínea, clase, hora) |

### Cambios en Código

**Archivo:** `amadeus.js` (líneas 210-280)

#### Antes (v1.1.1):
```javascript
const regexWithFilter = /^AN(\d{2})([A-Z]{3})(\d{2})?([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;
const regexSimple = /^AN([A-Z]{3})$/;

let match = command.match(regexWithFilter);
if (match) {
    // Solo formato completo
} else {
    match = command.match(regexSimple);
    // Solo formato simple
}
```

#### Después (v1.1.2):
```javascript
const regexComplete = /^AN(\d{2})([A-Z]{3})(\d{2})?([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;
const regexShort = /^AN(\d{2})([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;      // ✨ NUEVO
const regexSimple = /^AN([A-Z]{3})$/;

// Intentar formatos en orden: completo, corto, simple
match = command.match(regexComplete);
if (match) {
    // Formato completo
} else {
    match = command.match(regexShort);
    if (match) {
        // Formato corto - ✨ NUEVO - MAD por defecto
        origin = 'MAD';
        destination = match[3];
    } else {
        match = command.match(regexSimple);
        // Formato simple
    }
}
```

### Mejoras de UX

**Mensajes de error mejorados:**

Antes:
```
AN[destino] - Hoy (ej: ANMAD)
AN[día][mes][año][origen][destino] (ej: AN15AUGMADMIA)
```

Después:
```
ANMAD              - Disponibilidad a MAD hoy
AN20MAYBUE         - 20 mayo MAD→BUE
AN20MAY26MADBUE    - 20 mayo 2026 MAD→BUE (completo)
AN20MAYBUE/IB      - Con filtro (aerolínea, clase, hora)
```

---

## Lógica del Formato Intuitivo

El nuevo formato corto `AN[día][mes][destino]` asume:
- **Origen:** MAD (Madrid - hub principal)
- **Año:** 26 (2026)
- **Origen fijo:** Simplifica los comandos comunes

### Por qué MAD es la opción por defecto:

1. **Contexto de la documentación:** Usada en ejemplos españoles
2. **Hub principal:** Centro de operaciones típico
3. **Simplificación:** Reduce escritura en casos comunes

### Ejemplos que ahora funcionan:

```
AN20MAYBUE        → 20 mayo 2026, MAD→BUE
AN15JUNMIA        → 15 junio 2026, MAD→MIA
AN22AUGCDG        → 22 agosto 2026, MAD→CDG
AN01OCTLHR        → 1 octubre 2026, MAD→LHR
```

---

## Casos de Uso

### Caso 1: Usuario Nuevo (Formato Intuitivo)
```
A> AN20MAYBUE        # Fácil de recordar
PNR O7K4X8 generado
Vuelos mostrados
```

### Caso 2: Usuario Avanzado (Formato Completo)
```
A> AN20MAY26BCNMIA   # BCN→MIA en lugar de MAD
PNR generado
```

### Caso 3: Con Filtro
```
A> AN20MAYBUE/IB     # Solo Iberia
A> AN20MAYBUE/1800   # Solo vuelos a las 18:00
```

---

## Impacto

### ✅ Beneficios

- **UX Mejorada:** Formato más intuitivo y fácil de recordar
- **Documentación Consistente:** Todos los ejemplos ahora funcionan
- **Retrocompatibilidad:** Los formatos anteriores siguen funcionando
- **Educación:** Los estudiantes aprenden la forma intuitiva primero

### 📊 Cobertura

Todos estos comandos ahora funcionan:
```
ANMAD              ✓ (simple)
AN20MAYBUE         ✓ (corto - NUEVO)
AN20MAY26MADBUE    ✓ (completo)
AN20MAYBUE/IB      ✓ (corto + filtro)
AN20MAY26MADBUE/CK ✓ (completo + filtro)
```

---

## Archivos Modificados

| Archivo | Líneas | Cambios |
|---------|--------|---------|
| `amadeus.js` | 210-280 | Agregar regex corto, ajustar lógica de procesamiento |
| `amadeus.js` | 21 | Versión actualizada a v1.1.2 |

---

## Testing

### Casos Cubiertos

✓ `AN20MAYBUE` - Formato corto nuevo
✓ `ANMAD` - Formato simple existente
✓ `AN20MAY26MADBUE` - Formato completo existente
✓ `AN20MAYBUE/IB` - Corto con filtro
✓ `AN20MAY26MADBUE/CK` - Completo con filtro

### Validación Manual

```bash
# Prueba los siguientes comandos
AN20MAYBUE         # Debe funcionar
AN15JUNMIA         # Debe funcionar
ANMAD              # Debe funcionar (existente)
AN20MAY26MADBUE    # Debe funcionar (existente)
ANXYZ              # Error: puerto desconocido
```

---

## Notas Técnicas

### Orden de Procesamiento

Las regexes se intentan en este orden:
1. **regexComplete:** `AN\d{2}[A-Z]{3}\d{2}[A-Z]{3}[A-Z]{3}` - Cubre el formato completo
2. **regexShort:** `AN\d{2}[A-Z]{3}[A-Z]{3}` - Cubre el formato nuevo
3. **regexSimple:** `AN[A-Z]{3}` - Cubre formato para hoy

Este orden garantiza:
- Máxima flexibilidad
- Mínima ambigüedad
- Retrocompatibilidad

### Por qué MAD es el origin por defecto

```javascript
origin = 'MAD'; // Asume origen Madrid
```

Se puede cambiar en el futuro si se usa otro hub, editando esta línea.

---

## Próximas Mejoras Posibles

1. Hacer configurable el airport por defecto (no solo MAD)
2. Agregar validación de fecha (no permitir fechas pasadas)
3. Alertar si se usa airport incorrecto
4. Sugerir correcciones en caso de typo

---

## Resumen

Este fix transforma `AN20MAYBUE` de "comando rechazado" a "comando intuitivo y recomendado".

**Antes:** Documentación decía "use AN20MAYBUE" pero fallaba  
**Después:** `AN20MAYBUE` funciona perfectamente y es la forma recomendada para principiantes

**Versión:** v1.1.1 → v1.1.2
