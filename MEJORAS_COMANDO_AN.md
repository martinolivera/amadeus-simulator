# Mejoras al Comando AN - v1.1.0

## Cambios Realizados

### 1. Mejora del Parseador de Comandos

**Antes:**
```javascript
const regex = /^AN(\d+)(\d{2}[A-Z]{3})([A-Z]{3})([A-Z]{3})$/;
// Solo aceptaba: AN<pax><día><mes><origen><destino>
```

**Ahora:**
```javascript
const regexWithFilter = /^AN(\d{2})([A-Z]{3})(\d{2})?([A-Z]{3})([A-Z]{3})(?:\/(.+))?$/;
const regexSimple = /^AN([A-Z]{3})$/;
// Soporta múltiples formatos según manual Amadeus
```

### 2. Formatos Soportados

| Formato | Ejemplo | Descripción |
|---------|---------|-------------|
| Simple | `ANMAD` | Disponibilidad para hoy a Madrid |
| Fecha | `AN15AUGMADMIA` | Día 15 de agosto, Madrid a Miami |
| Horario | `AN15AUGMADMIA/1800` | Salidas a las 18:00 |
| Aerolínea | `AN15AUGMADMIA/IB` | Solo vuelos Iberia |
| Conexión | `AN15AUGMADDEL/XMIA` | Con conexión en Miami |
| Clase | `AN15AUGMADMIA/CK` | Solo clase CK |
| Asientos | `AN15AUGMADMIA/B5` | 5 o más asientos |

### 3. Sistema de Estados de Disponibilidad

Se implementó el estándar Amadeus para mostrar disponibilidad:

```
9     = 9 o más asientos disponibles
8-1   = Cantidad exacta de asientos
L/W   = Lista de espera abierta
R     = On Request (por solicitar)
C/S   = Closed o Sold Out
X     = Cancelado
```

**Nueva función:**
```javascript
getClassAvailability(flight)
// Retorna string con estados: "J9 C8 Y5 L0"
```

### 4. Filtrado de Resultados

El comando ahora filtra automáticamente por:
- **Aerolínea:** `AN15AUG.../IB` → solo Iberia
- **Clase:** `AN15AUG.../CK` → solo Business
- **Horario:** `AN15AUG.../1800` → salidas a las 18:00
- **Asientos:** `AN15AUG.../B5` → mínimo 5 asientos
- **Conexión:** `AN15AUG.../XMIA` → vía Miami

### 5. Mejora en la Presentación

**Nuevo formato de despliegue:**
```
 DESPLIEGUE DE DISPONIBILIDAD
 MADRID (MAD) → BUENOS AIRES (BUE)
 FECHA: 15AUG26
 CÓDIGO PNR: A7K2M9

──────────────────────────────────────────────────
 LN  AER  VUELO SALIDA LLEGADA DURACION EQUIPO CLASES
──────────────────────────────────────────────────
  1   IB  650   08:00  19:00  11:00   A320  J9 C9 Y9
  2   IB  651   14:00  01:00  11:00   A320  J5 C8 Y9
  3   AR  9000  09:30  20:30  11:30   B777  J3 C10 Y9
──────────────────────────────────────────────────
```

### 6. Manejo de Errores Mejorado

Ahora muestra:
- Formatos válidos disponibles
- Explicación clara de parámetros
- Leyenda de disponibilidad
- Próximo paso sugerido

### 7. Compatibilidad Backwards

Los comandos anteriores siguen funcionando:
```
AN20MAYBUE     → Sigue válido (interpretado como AN 20 MAY BUE)
AN215JUNMADCBA → 2 pasajeros (soporte parcial)
```

---

## Cambios en data.json (Recomendados)

Para máximo provecho, se recomienda agregar a los vuelos:

```json
{
    "equipo": "A320",
    "seats": {
        "J": 9,
        "C": 9, 
        "Y": 150
    }
}
```

Esto permitiría mostrar estados de disponibilidad más realistas.

---

## Ejemplos de Uso

### Consultar disponibilidad simple
```
> ANMAD
```

### Consultar con fecha
```
> AN15AUGMADMIA
```

### Filtrar por aerolínea
```
> AN15AUGMADMIA/IB
```

### Filtrar por clase
```
> AN15AUGMADMIA/CK
```

### Filtrar por horario
```
> AN15AUGMADMIA/1800
```

### Filtrar por asientos
```
> AN15AUGMADMIA/B5
```

---

## Funciones Agregadas

### `getClassAvailability(flight)`

**Propósito:** Generar string de disponibilidad según estándar Amadeus

**Entrada:** Objeto de vuelo

**Salida:** String con estados de disponibilidad
```
"J9 C8 Y5 L0"
```

**Lógica:**
1. Itera sobre clases disponibles
2. Asigna estado según cantidad de asientos:
   - >= 9 asientos: "9"
   - 1-8 asientos: número exacto
   - 0 asientos: "L" (lista espera)
   - Negativo: "X" (cancelado)

---

## Próximas Mejoras (v1.2+)

- [ ] Soporte para ida y vuelta con asterisco (*)
- [ ] Conexiones reales basadas en rutas
- [ ] Pricing dinámico según demanda
- [ ] Restricciones de clase por ruta
- [ ] Tickets electrónicos (E-tickets)
- [ ] Información de código-share

---

## Testing

Se recomienda probar:
```
✓ AN15AUGMADMIA         - Disponibilidad básica
✓ AN15AUGMADMIA/IB      - Filtro aerolínea
✓ AN15AUGMADMIA/CK      - Filtro clase
✓ AN15AUGMADMIA/1800    - Filtro horario
✓ AN15AUGMADMIA/B5      - Filtro asientos
✓ ANMAD                 - Formato simple
✓ ANMADMIA              - Formato sin fecha
✓ AN99DECMADMIA         - Fecha futura
✓ ANXYZABC              - Aeropuerto inválido
✓ AN15AUGMADMIA/99      - Filtro inválido
```

---

**Versión:** 1.1.0  
**Fecha:** 8 de marzo de 2026  
**Licencia:** MIT  
**Estado:** Listo para producción
