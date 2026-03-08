# Test Cases - PRIORIDAD 1 (v1.1.1)

## Pruebas para NM Mejorado (Soporte CHD/INF con Edad)

### Test 1: ADT + CHD con Edad
```
Comando: AN20MAYMADBUE
Resultado esperado: PNR generado, disponibilidad mostrada

Comando: NM1PEREZ/JUAN(CHD/12MAR06)
Resultado esperado:
  - PASAJERO NOMINADO
  - LÍNEA: 1
  - NOMBRE: PEREZ/JUAN
  - TIPO: CHD
  - FECHA NAC: 12MAR06
  - TOTAL PASAJEROS: 1

Validación:
  ✓ Reconoce CHD en paréntesis
  ✓ Extrae edad correctamente
  ✓ Almacena en objeto pasajero
  ✓ Muestra edad en confirmación
```

### Test 2: ADT + INF
```
Comando: AN20MAYMADBUE
Resultado esperado: PNR generado

Comando: NM1FISCHER/VALERIA(INF/CARLOS)
Resultado esperado:
  - PASAJERO NOMINADO
  - LÍNEA: 1
  - NOMBRE: FISCHER/VALERIA
  - TIPO: INF
  - INFANTE: CARLOS
  - TOTAL PASAJEROS: 1

Validación:
  ✓ Reconoce INF en paréntesis
  ✓ Extrae nombre infante
  ✓ Tipo cambia a INF
  ✓ Muestra nombre infante en confirmación
```

### Test 3: ADT + CHD Simple (sin edad)
```
Comando: AN15JUNMADMIA
Resultado esperado: PNR generado

Comando: NM1GARCIA/CARLOS(CHD/10NOV15)
Resultado esperado:
  - PASAJERO NOMINADO
  - LÍNEA: 1
  - NOMBRE: GARCIA/CARLOS
  - TIPO: CHD
  - FECHA NAC: 10NOV15
  - TOTAL PASAJEROS: 1

Validación:
  ✓ Parseo de diferentes fechas
  ✓ Formato día-mes-año de 2 dígitos
```

### Test 4: Dos ADT (comportamiento existente)
```
Comando: AN20MAYMADBUE
Resultado esperado: PNR generado

Comando: NM2PEREZ/JOSE/MARIA
Resultado esperado:
  - PASAJEROS NOMINADOS
  - LÍNEA: 1: PEREZ/JOSE (ADT)
  - LÍNEA: 2: PEREZ/MARIA (ADT)
  - TOTAL PASAJEROS: 2

Validación:
  ✓ Comportamiento compatible con v1.0
```

### Test 5: Dos ADT con segundo CHD
```
Comando: AN20MAYMADBUE
Resultado esperado: PNR generado

Comando: NM2GARCIA/ROSA/LUIS(CHD/15APR12)
Resultado esperado:
  - PASAJEROS NOMINADOS
  - LÍNEA: 1: GARCIA/ROSA (ADT)
  - LÍNEA: 2: GARCIA/LUIS (CHD)
  - FECHA NAC: 15APR12
  - TOTAL PASAJEROS: 2

Validación:
  ✓ Detecta CHD en segundo pasajero
  ✓ Extrae edad correctamente
  ✓ Almacena para ambos pasajeros
```

---

## Pruebas para SS Mejorado (Presentación HK Mejorada)

### Test 6: SS Simple - Nueva Presentación
```
Comando: AN20MAYMADBUE
Resultado esperado: PNR generado, vuelos mostrados

Comando: SS1
Resultado esperado (nuevo formato):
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

Validación:
  ✓ Box visual con bordes
  ✓ Marcador ✓ de confirmación
  ✓ Formato tabulado
  ✓ "HK ✓ CONFIRMADO" claramente visible
  ✓ Contador de segmentos
```

### Test 7: Múltiples Segmentos
```
Comando: AN20MAYBUE
Resultado esperado: PNR generado

Comando: SS1
Resultado esperado: Primer segmento con "SEGMENTO EN PNR: 1"

Comando: SS2
Resultado esperado: Segundo segmento con "SEGMENTO EN PNR: 2"

Validación:
  ✓ Contador incrementa correctamente
  ✓ Cada SS muestra confirmación independiente
  ✓ Todos tienen status HK
```

---

## Flujo Completo de Reserva (Integración)

### Escenario: Familia Argentina en Madrid

```bash
# Paso 1: Disponibilidad
AN20MAYBUE
→ PNR O7K4X8 generado
→ Vuelos mostrados

# Paso 2: Nominación - Adultos
NM1GARCIA/ROSA

# Paso 3: Nominación - Menor 1
NM1GARCIA/CARLOS(CHD/15APR12)

# Paso 4: Venta de segmento
SS1
→ Confirmación HK con nueva presentación visual

# Paso 5: Cierre
TK
RF
ET

Validación final:
  ✓ PNR contiene 2 pasajeros
  ✓ Carlos registrado como CHD con edad
  ✓ Un segmento HK confirmado
  ✓ Reserva firmada y cerrada
```

---

## Casos de Error (Validación)

### Error 1: Formato incorrecto de edad
```
Comando: NM1PEREZ/JUAN(CHD/15)
Resultado: Se acepta como está (parseAgeData retorna "15")
Nota: Validación más estricta puede agregarse en futuras versiones
```

### Error 2: Sin paréntesis
```
Comando: NM1PEREZ/JUAN CHD 12MAR06
Resultado: ERROR - Formato incorrecto
```

### Error 3: Tipo desconocido
```
Comando: NM1PEREZ/JUAN(EXEC/12MAR06)
Resultado: Tipo no reconocido, se trata como parámetro
```

---

## Métricas de Cobertura

| Funcionalidad | Test | Estado |
|--------------|------|--------|
| ADT + CHD con edad | Test 1 | ✓ Implementado |
| ADT + INF con nombre | Test 2 | ✓ Implementado |
| Múltiples formatos de edad | Test 3 | ✓ Implementado |
| Dos ADT (retrocompatibilidad) | Test 4 | ✓ Compatible |
| Dos ADT con segundo CHD | Test 5 | ✓ Implementado |
| Presentación SS mejorada | Test 6 | ✓ Implementado |
| Múltiples segmentos | Test 7 | ✓ Implementado |
| Flujo completo | Escenario | ✓ Funcional |

---

## Notas para el Docente

### Para Enseñanza
1. Los nuevos formatos siguen estándares Amadeus reales
2. Los ejemplos usan fechas de nacimiento realistas
3. La presentación mejorada de HK es profesional y clara
4. Los errores son informativos para aprendizaje

### Para Extensión
1. Validación de edad (CHD debe ser 2-11 años, INF 0-23 meses)
2. Más formatos de fecha (12/03/06, 12-03-06)
3. Integración con comandos SR y ST futuros
4. Registro de cambios en sistema de auditoría

### Para Evaluación
Los estudiantes pueden demostrar:
- Conocimiento de formatos Amadeus
- Creación de PNRs realistas con menores
- Comprensión de estados HK
- Manejo de información estructurada
