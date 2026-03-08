# Ejercicios Prácticos - Simulador Amadeus

## Ejercicio 1: Creación Básica de PNR

**Objetivo:** Crear una reserva simple para 1 pasajero

**Instrucciones:**
1. Solicitar disponibilidad de vuelos Madrid a Buenos Aires para 1 pasajero el 20 de mayo
2. Vender el primer segmento disponible
3. Nominar al pasajero: FISCHER / VALERIA
4. Establecer vencimiento para el 20 de octubre de 2026
5. Firmar la reserva
6. Cerrar y desplegar

**Comandos a ejecutar (en orden):**

```
AN20MAYBUE
SS1
NM1FISCHER/VALERIA
TK20OCT26
RF FISCHER
ER
```

**Resultado esperado:** Código PNR de 6 caracteres alfanuméricos

---

## Ejercicio 2: Nominación Múltiple

**Objetivo:** Crear una reserva para 2 pasajeros con el mismo apellido

**Instrucciones:**
1. Solicitar disponibilidad para 1 pasajero, pero van a viajar 2 personas (mismo apellido)
2. Vender segmento
3. Nominar 2 pasajeros: PEREZ / JOSE y PEREZ / MARIA
4. Time limit: 25 de septiembre de 2026
5. Firmar con firma "AGENCIA VIAJES CENTRAL"
6. Cerrar sin despliegue (ET)

**Comandos a ejecutar:**

```
AN20MAYBUE
SS1
NM2PEREZ/JOSE/MARIA
TK25SEP26
RF AGENCIA VIAJES CENTRAL
ET
```

**Nota:** El primer comando dice 1 pasajero porque el sistema busca disponibilidad para 1, pero se pueden nominar 2 en la misma reserva.

---

## Ejercicio 3: Nominación con Menor

**Objetivo:** Crear una reserva con un adulto y un menor

**Instrucciones:**
1. Solicitar disponibilidad
2. Vender segmento
3. Nominar: GARCIA / CARLOS (adulto) y GARCIA / ANA (menor/child)
4. Time limit: 31 de octubre de 2026 a las 18:00
5. Firmar
6. Cerrar y desplegar

**Comandos a ejecutar:**

```
AN20MAYBUE
SS1
NM2GARCIA/CARLOS/ANA(CHD)
TK31OCT26
RF GARCIA CARLOS
ER
```

---

## Ejercicio 4: Decodificación de Códigos

**Objetivo:** Aprender a usar los comandos de decodificación

**Instrucciones:**
1. Decodificar el aeropuerto de Madrid
2. Decodificar la aerolínea Iberia
3. Decodificar el aeropuerto de Buenos Aires

**Comandos a ejecutar:**

```
DACMAD
DNAIB
DACBUE
```

**Resultado esperado:**
- MAD → MADRID
- IB → IBERIA
- BUE → BUENOS AIRES

---

## Ejercicio 5: Viaje de Ida y Vuelta (Variación)

**Objetivo:** Entender cómo se manejarían viajes redondos

**Instrucciones:**
1. Solicitar disponibilidad de Madrid a Buenos Aires el 20 de mayo
2. Vender segmento (ida)
3. Volver a solicitar disponibilidad (simular vuelta): Buenos Aires a Madrid el 25 de mayo
4. Vender segundo segmento (vuelta)
5. Nominar pasajero: LOPEZ / FRANCISCO
6. Time limit: 15 de octubre
7. Firmar
8. Cerrar y desplegar

**Comandos a ejecutar:**

```
AN20MAYBUE
SS1
AN1BUE MAD
SS1
NM1LOPEZ/FRANCISCO
TK15OCT26
RF LOPEZ
ER
```

**Nota:** Este es un ejercicio conceptual. Dependiendo de cómo se desarrolle el sistema, los viajes redondos pueden requerir una sintaxis mejorada.

---

## Ejercicio 6: Deshacer Cambios

**Objetivo:** Aprender a ignorar cambios no confirmados

**Instrucciones:**
1. Solicitar disponibilidad
2. Vender segmento
3. Nominar pasajero
4. Deshacer los cambios (IG)
5. Solicitar nuevamente disponibilidad (con otros parámetros si es posible)

**Comandos a ejecutar:**

```
AN20MAYBUE
SS1
NM1TORRES/LUCIA
IG
```

**Resultado esperado:** El PNR se resetea, como si no se hubiera hecho nada

---

## Ejercicio 7: Error - Cerrar sin Firmar

**Objetivo:** Aprender que hay pasos obligatorios

**Instrucciones:**
1. Solicitar disponibilidad
2. Vender segmento
3. Nominar pasajero
4. Intentar cerrar DIRECTAMENTE sin firmar (ER)

**Comandos a ejecutar:**

```
AN20MAYBUE
SS1
NM1MARTIN/DIEGO
ER
```

**Resultado esperado:** Mensaje de error indicando que debe firmar primero

---

## Ejercicio 8: Error - Nominación sin Disponibilidad

**Objetivo:** Aprender la secuencia correcta de pasos

**Instrucciones:**
1. Intentar nominar pasajero SIN haber consultado disponibilidad

**Comandos a ejecutar:**

```
NM1SANCHEZ/PABLO
```

**Resultado esperado:** Mensaje de error

---

## Soluciones Esperadas

### Ejercicio 1:
```
PNR Code: ABC123
FISCHER/VALERIA 
IB 650, Madrid-Buenos Aires, 20MAY26
Time Limit: 20OCT26
Status: CERRADA
```

### Ejercicio 2:
```
PNR Code: XYZ789
PEREZ/JOSE
PEREZ/MARIA
IB 650, Madrid-Buenos Aires, 20MAY26
Time Limit: 25SEP26
```

---

## Preguntas de Reflexión (Educativas)

1. **¿Por qué es importante el Time Limit?**
   - Respuesta: Indica hasta cuándo la agencia tiene para cobrar/confirmar la reserva

2. **¿Qué diferencia hay entre ET y ER?**
   - Respuesta: ET cierra sin mostrar detalles, ER muestra resumen completo

3. **¿Se puede nominar a más pasajeros que lo indicado en AVL?**
   - Respuesta: Sí, el sistema es flexible. AVL es solo para consultar disponibilidad.

4. **¿Qué significa el estado "HK" del segmento?**
   - Respuesta: HOLD CONFIRMATION - El vuelo está confirmado/reservado

5. **¿Por qué hay que codificar/decodificar ciudades?**
   - Respuesta: Los GDS usan códigos IATA internacionalmente estandarizados para eficiencia

---

## Autoevaluación

- [ ] Logré crear un PNR simple
- [ ] Entiendo la secuencia de comandos requerida
- [ ] Puedo nominar múltiples pasajeros
- [ ] Conozco los códigos básicos (MAD, BUE, IB, AR)
- [ ] Entiendo la importancia del Time Limit
- [ ] Entiendo la firma (RF) como paso obligatorio
- [ ] Puedo usar DAC y DNA para decodificar

---

## Nivel Avanzado (Futuro)

Cuando se implemente:
- [ ] Modificación de PNR existentes
- [ ] Búsquedas bidireccionales
- [ ] Múltiples ciudades
- [ ] Validación de documentos
- [ ] Cálculo de precios dinámicos
