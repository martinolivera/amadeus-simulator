# Comando AN - Solicitud de Disponibilidad (Despliegue de Cupos)

## Descripción General

La solicitud de proyección de cupos (**AN**) nos muestra la operación de todas las aerolíneas en la fecha determinada, con las clases de servicios disponibles o que aceptan listas de espera, entre un par de ciudades.

**Rango de despliegue:** Hasta 361 días en el futuro

---

## Formatos Básicos

### 1. Disponibilidad Simple (Mismo Día)
```
AN<ciudad_destino>
```
**Ejemplo:** `ANMAD`  
**Descripción:** Despliega disponibilidad a Madrid para hoy

---

### 2. Disponibilidad con Fecha Específica
```
AN<día><mes><año><origen><destino>
```
**Ejemplo:** `AN15AUGMADMIA`  
**Descripción:** Despliega disponibilidad para el 15 de agosto, Madrid a Miami

**Formato de fecha:**
- Día: 2 dígitos (01-31)
- Mes: 3 letras (JAN, FEB, MAR... DEC)
- Año: 2 dígitos (26, 27, etc.)

---

### 3. Disponibilidad por Horario de Salida
```
AN<día><mes><año><origen><destino>/<hora>
```
**Ejemplo:** `AN15AUGMADMIA/1800`  
**Descripción:** Despliega disponibilidad para salidas a las 18:00

---

### 4. Disponibilidad Filtrando por Aerolínea
```
AN<día><mes><año><origen><destino>/<código_aerolínea>
```
**Ejemplo:** `AN15AUGMADMIA/IB`  
**Descripción:** Despliega disponibilidad solo para Iberia

---

### 5. Disponibilidad Filtrando por Conexión
```
AN<día><mes><año><origen><destino>/X<punto_conexión>
```
**Ejemplo:** `AN15AUGMADDEL/XMIA`  
**Descripción:** Despliega disponibilidad con conexión en Miami

---

### 6. Disponibilidad Filtrando por Clase de Servicio
```
AN<día><mes><año><origen><destino>/<clase>
```
**Ejemplo:** `AN15AUGTFNBCN/CK`  
**Descripción:** Despliega disponibilidad en clase CK (Business)

**Clases disponibles:**
- **F** - Primera clase (First)
- **C, J** - Clase ejecutiva (Business/Club)
- **D, I, Z** - Premium economy
- **Y, B, M, etc.** - Economía (Economy)

---

### 7. Disponibilidad Filtrando por Número de Plazas
```
AN<día><mes><año><origen><destino>/<número_plazas>
```
**Ejemplo:** `AN25AUGMADNYC/B5`  
**Descripción:** Despliega disponibilidad con 5 o más asientos disponibles

---

## Estados de Disponibilidad de Clases

Los siguientes símbolos indican el estado de cada clase de servicio:

| Estado | Significado | Acción |
|--------|-------------|--------|
| **9** | 9 o más espacios disponibles | Venta libre |
| **8-1** | Cantidad exacta de asientos | Venta limitada (X asientos) |
| **L** | Lista de espera abierta (Waitlist) | Posible aceptar en espera |
| **W** | Waitlist (similar a L) | Posible aceptar en espera |
| **0** | Abierto a lista de espera | Posible aceptar en espera |
| **R** | On Request | Requiere solicitud/confirmación |
| **C** | Closed (Cerrado) | No vender |
| **S** | Sold Out (Agotado) | No vender |
| **X** | Cancelado | No vender |

---

## Componentes del Despliegue

Cuando ejecutas un comando AN, el resultado muestra:

| Comp. | Campo | Descripción |
|-------|-------|-------------|
| **A** | Línea | Número de referencia del vuelo en el despliegue |
| **B** | Aerolínea | Código de aerolínea (IB, AA, AR, etc.) e indicadores de codeshare |
| **C** | Vuelo | Número de vuelo |
| **D** | Clases | Clases disponibles con indicadores de disponibilidad |
| **E** | Origen | Código IATA del aeropuerto de salida |
| **F** | Terminal Origen | Terminal del aeropuerto de origen (si aplica) |
| **G** | Destino | Código IATA del aeropuerto de llegada |
| **H** | Terminal Destino | Terminal del aeropuerto de destino (si aplica) |
| **I** | Hora Salida | Hora local de despegue (HHMM) |
| **J** | Hora Llegada | Hora local de aterrizaje (HHMM) |
| **K** | Paradas | Número de paradas e indicador de ticket electrónico |
| **L** | Tipo de Acceso | Indicador de acceso (directo, conexión, etc.) |
| **M** | Equipo | Código de aeronave (A320, B777, etc.) |
| **N** | Duración | Tiempo de vuelo |

---

## Disponibilidad de Doble Destino (Ida y Vuelta)

Para consultar disponibilidad de ida y vuelta, usa el asterisco (*):

### 1. Ida y Vuelta Mismo Día
```
AN<día><mes><origen><destino>*
```
**Ejemplo:** `AN12JUNLPAMAD*`  
**Descripción:** Disponibilidad ida y vuelta Lima-Madrid en el mismo día (LP→MAD→LP)

---

### 2. Ida y Vuelta en Fechas Diferentes
```
AN<día_ida><mes><origen><destino>*<día_vuelta><mes>
```
**Ejemplo:** `AN18MARMADPAR*12FEB`  
**Descripción:** Ida el 18 de marzo (MAD→PAR), vuelta el 12 de febrero (PAR→MAD)

---

### 3. Ida y Vuelta con Misma Aerolínea
```
AN<día><mes><origen><destino>/<aerolínea>*<día_vuelta><mes>/<aerolínea>
```
**Ejemplo:** `AN25JULMADMIA/AAA*12AUG`  
**Descripción:** Ida y vuelta con American Airlines

---

### 4. Ida y Vuelta con Diferentes Clases
```
AN<día><mes><origen><destino>/<clase>*<día_vuelta><mes>/<clase>
```
**Ejemplo:** `AN12OCTMADAMS/ALH/CY*15OCT/CK`  
**Descripción:** Ida en clase LH, vuelta en clase CK

---

### 5. Ida y Vuelta Rutas Complejas
```
AN<día><mes><origen1><destino1>*<día><mes><origen2><destino2>
```
**Ejemplo:** `AN17SEPBCNMIL*19SEPMILDUS`  
**Descripción:** BCN→MIL el 17/sep, MIL→DUS el 19/sep

---

## Ejemplos Prácticos en el Simulador

### Ejemplo 1: Disponibilidad Simple
```
> AN20MAYBUE
```
Resultado: Despliega vuelos Madrid→Buenos Aires para el 20 de mayo

### Ejemplo 2: Con Múltiples Pasajeros
```
> AN215JUNMADCBA
```
Resultado: 2 pasajeros, 15 junio, Madrid→Caracas

### Ejemplo 3: Por Aerolínea
```
> AN20MAYIBMADMIA
```
Resultado: Solo vuelos Iberia para esa ruta/fecha

---

## Interpretación de Resultados

Cuando ves un despliegue como:
```
LN  VUELO  SALIDA  LLEGADA  DURACION  CLASES    ASIENTOS  PRECIO
 1   IB650  08:00   19:00    11:00    J9C9Y150   Y:150     350.00
 2   IB651  14:00   01:00    11:00    J5C8Y150   Y:150     350.00
 3   AR9000 09:30   20:30    11:30    J3C10Y200  Y:200     320.00
```

**Significa:**
- **Línea 1 (IB650):** Iberia, 9 asientos Business, 9 asientos Club, 150 economy
- **Línea 2 (IB651):** Iberia, 5 asientos Business, 8 asientos Club, 150 economy
- **Línea 3 (AR9000):** Aerolineas, 3 asientos Business, 10 asientos Club, 200 economy

---

## Restricciones y Limitaciones

| Restricción | Descripción |
|------------|-------------|
| **Rango de fechas** | Máximo 361 días en el futuro |
| **Códigos IATA** | Solo códigos válidos de 3 letras |
| **Horarios** | Formato 24h (0000-2359) |
| **Clases** | Solo clases operadas por las aerolíneas |
| **Conexiones** | Sistema muestra conexiones automáticamente |

---

## Casos de Uso Educativos

### Para Estudiantes de Turismo:
1. Consultar disponibilidad para distintos destinos
2. Comparar precios y horarios
3. Identificar mejores opciones según criterios
4. Aplicar filtros por aerolínea/clase
5. Analizar capacidad de vuelos

### Para Estudiantes de Informática:
1. Analizar la estructura de respuesta
2. Validación de entrada (fecha, códigos)
3. Parseo de formato de respuesta
4. Implementación de filtros
5. Extensión con nuevos parámetros

---

## Relación con Otros Comandos

```
AN (Disponibilidad)
  ↓
SS (Vender Segmento - seleccionar vuelo)
  ↓
NM (Nominación - agregar pasajeros)
  ↓
TK (Time Limit - fecha de vencimiento)
  ↓
RF (Firma - confirmar)
  ↓
ET/ER (Cierre - finalizar)
```

---

## Errores Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| "Formato incorrecto" | Fecha o códigos inválidos | Verifica formato DDMMMYYY |
| "Código de aeropuerto inválido" | Ciudad no existe | Verifica código IATA válido |
| "No hay disponibilidad" | No hay vuelos para esa fecha | Intenta otra fecha |
| "Aerolínea desconocida" | Código de aerolínea inválido | Usa códigos válidos |

---

## Referencias

- **IATA codes:** Códigos internacionales de ciudades y aeropuertos
- **ICAO codes:** Códigos de aeropuertos de aviación civil
- **Amadeus documentation:** Manual oficial de GDS Amadeus
- **Sistema de clases:** Estándar internacional de cabinas aéreas

---

## Ejercicios Prácticos

### Ejercicio 1: Disponibilidad Básica
```
Consulta vuelos de Madrid a Nueva York para el 25 de julio
Formato: AN25JULMDNYC
```

### Ejercicio 2: Filtrado por Clase
```
Consulta vuelos en clase Business (J) para esa misma ruta
Formato: AN25JULMDNYC/J
```

### Ejercicio 3: Ida y Vuelta
```
Consulta ida 25 de julio y vuelta 3 de agosto
Formato: AN25JULMDNYC*03AUG
```

### Ejercicio 4: Múltiples Pasajeros
```
Consulta para 3 pasajeros
Formato: AN325JULMDNYC
```

---

**Última actualización:** 8 de marzo de 2026  
**Versión:** 1.0.0  
**Licencia:** MIT
