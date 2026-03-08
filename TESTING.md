# 🧪 TESTING Y VALIDACIÓN

## Checklist de Validación

Use este documento para verificar que el simulador funciona correctamente.

---

## ✅ TEST 1: Carga Inicial

- [ ] `index.html` se abre en navegador
- [ ] Aparece banner de bienvenida
- [ ] Se ve terminal verde sobre fondo negro
- [ ] Panel lateral muestra "PNR: No iniciado"
- [ ] Campo de entrada está activo (cursor visible)

**Estado esperado:** Terminal lista para recibir comandos

---

## ✅ TEST 2: Comando HELP

```
Escriba: HELP
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra lista de comandos
- [ ] Aparecen ejemplos de cada comando
- [ ] El formato es legible

---

## ✅ TEST 3: Comando AVL (Disponibilidad)

```
Escriba: AN20MAYBUE
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se genera código PNR de 6 caracteres
- [ ] Se muestra tabla con vuelos disponibles
- [ ] Panel lateral actualiza "PNR: [código]"
- [ ] Se muestran instrucciones para próximo paso (SS)

---

## ✅ TEST 4: Comando SS (Venta de Segmento)

```
Escriba: SS1
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se confirma venta de vuelo
- [ ] Se muestra detalles del vuelo (aerolínea, ruta, fecha)
- [ ] Panel lateral actualiza "Segmentos: 1"
- [ ] Estado cambia a "HK" (confirmado)

---

## ✅ TEST 5: Comando NM (Nominación Simple)

```
Escriba: NM1FISCHER/VALERIA
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se nominan pasajeros
- [ ] Muestra "LÍNEA: 1"
- [ ] Muestra nombre completo
- [ ] Panel lateral actualiza "Pasajeros: 1"

---

## ✅ TEST 6: Comando NM (Nominación Múltiple)

```
(Primera limpiar con CLEAR)
Escriba: AN20MAYBUE
Escriba: SS1
Escriba: NM2PEREZ/JOSE/MARIA
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se nominan 2 pasajeros
- [ ] Muestra línea 1: PEREZ/JOSE
- [ ] Muestra línea 2: PEREZ/MARIA
- [ ] Panel lateral actualiza "Pasajeros: 2"

---

## ✅ TEST 7: Comando TK (Time Limit)

```
Escriba: TK20OCT26
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se acepta fecha
- [ ] Muestra "VENCIMIENTO: 20 de octubre de 2026"
- [ ] Indica que es obligatorio pagar antes de esa fecha

---

## ✅ TEST 8: Comando RF (Firma)

```
Escriba: RF FISCHER
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra confirmación de firma
- [ ] Panel lateral actualiza "Firmado: Sí"
- [ ] Se indica que ya puede cerrar (ET o ER)

---

## ✅ TEST 9: Comando ER (Cerrar y Desplegar)

```
Escriba: ER
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra confirmación con código PNR
- [ ] Se lista todos los pasajeros
- [ ] Se lista todos los segmentos
- [ ] Se muestra time limit
- [ ] Status = CERRADA
- [ ] Panel lateral se resetea

---

## ✅ TEST 10: Comando ET (Cerrar Sin Despliegue)

```
(Iniciar nuevo: AN20MAYBUE)
Escriba: SS1
Escriba: NM1TORRES/LUCIA
Escriba: TK20OCT26
Escriba: RF TORRES
Escriba: ET
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra solo código PNR
- [ ] No se despliega resumen completo
- [ ] Panel lateral se resetea

---

## ✅ TEST 11: Decodificación DAC

```
Escriba: DACMAD
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra "MADRID"
- [ ] Formato: CÓDIGO / NOMBRE

```
Escriba: DACBUE
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra "BUENOS AIRES"

---

## ✅ TEST 12: Decodificación DNA

```
Escriba: DNAIB
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra "IBERIA"

```
Escriba: DNAAR
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra "AEROLINEAS ARGENTINAS"

---

## ✅ TEST 13: Comando IG (Ignorar)

```
Escriba: AN20MAYBUE
Escriba: SS1
Escriba: NM1TORRES/LUCIA
Escriba: IG
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se muestra mensaje de ignorar
- [ ] Los cambios NO se han aplicado
- [ ] PNR se mantiene activo para nuevos intentos

---

## ✅ TEST 14: Comando CLEAR

```
Escriba: CLEAR
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se borra toda la terminal
- [ ] Solo queda la línea de entrada
- [ ] Panel lateral se resetea

---

## ✅ TEST 15: Error - Comando Inválido

```
Escriba: INVALID
Presione: ENTER
```

**Resultado esperado:**
- [ ] Mensaje de error en color rojo
- [ ] Dice "COMANDO NO RECONOCIDO"
- [ ] Sugiere escribir HELP

---

## ✅ TEST 16: Error - NM sin AVL

```
(Asuma que acaba de abrir)
Escriba: NM1TEST/TEST
Presione: ENTER
```

**Resultado esperado:**
- [ ] Mensaje de error
- [ ] Dice "Debe consultar disponibilidad primero"
- [ ] Sugiere usar comando AVL

---

## ✅ TEST 17: Error - Cerrar sin Firmar

```
Escriba: AN20MAYBUE
Escriba: SS1
Escriba: NM1TORRES/LUCIA
Escriba: ER
Presione: ENTER
```

**Resultado esperado:**
- [ ] Mensaje de error
- [ ] Dice "Debe firmar la reserva antes"
- [ ] Sugiere comando RF

---

## ✅ TEST 18: Formato de Fecha TK

```
Escriba: TK31OCT26
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se acepta
- [ ] Muestra octubre de 2026

```
Escriba: TK01JAN27
Presione: ENTER
```

**Resultado esperado:**
- [ ] Se acepta
- [ ] Muestra enero de 2027

---

## ✅ TEST 19: Interfaz - Scrollbar

- [ ] Terminal tiene scrollbar en lado derecho
- [ ] Scrollbar es verde (color terminal)
- [ ] Se puede hacer scroll al terminal cuando hay muchos comandos

---

## ✅ TEST 20: Interfaz - Responsive

- [ ] En pantalla ancha: Terminal a izq, panel a derecha
- [ ] En pantalla estrecha: Terminal arriba, panel abajo
- [ ] Texto es legible en todas las resoluciones

---

## 📊 MATRIZ DE CASOS DE USO

### Uso Normal (Happy Path)

```
INICIO
  ↓
AVL (disponibilidad) ✅
  ↓
SS (venta segmento) ✅
  ↓
NM (nominación) ✅
  ↓
TK (time limit) ✅
  ↓
RF (firma) ✅
  ↓
ET/ER (cierre) ✅
  ↓
FIN (PNR creado)
```

### Uso Alternativo (Error Recovery)

```
INICIO
  ↓
AVL ✅
  ↓
SS ✅
  ↓
NM ✅
  ↓
IG (ignorar cambios) ✅
  ↓
VOLVER A INICIAR
```

### Edge Cases

- [ ] Código IATA inválido (ej: `ANXXX20MAYBUE`)
- [ ] Número de pasajero fuera de rango (ej: `SS999`)
- [ ] Fecha mal formada (ej: `TK99DEC99`)
- [ ] Comando sin parámetros (ej: `SS`)
- [ ] Comando con espacio extra (ej: `  AVL  `)
- [ ] Mixtura de mayús y minús (ej: `AvL`)

---

## 🔍 VALIDACIONES QUE DEBE HACER EL SISTEMA

| Validación | Test # | Resultado Esperado |
|------------|--------|-------------------|
| AVL válido | 3 | Muestra vuelos |
| AVL inválido | 15 | Error |
| NM sin AVL | 16 | Error |
| ER sin RF | 17 | Error |
| Código IATA | 11 | Decodifica |
| Código aéreo | 12 | Decodifica |
| Múltiples pax | 6 | Acepta formato |
| Time limit | 7 | Acepta fecha |

---

## 📈 MÉTRICAS DE ÉXITO

Para considerar el simulador **funcional** debe pasar:

- ✅ 18+ de 20 tests básicos
- ✅ 0 errores de consola (F12)
- ✅ Interfaz legible en resoluciones 1024x768+
- ✅ Comandos responden en <500ms
- ✅ Sin pérdida de datos durante sesión

---

## 🐛 REPORTE DE BUGS

Si encuentra un error, documéntelo así:

```
BUG #001
Título: Comando AVL no acepta fechas de julio
Paso a reproducir:
  1. Escriba: AN20JULBUE
  2. Presione ENTER
Resultado esperado:
  Muestra vuelos para julio
Resultado actual:
  Error: Fecha no reconocida
Versión: 1.0
Navegador: Chrome 90
```

---

## ✨ PRUEBAS DE USUARIO

### Test con Usuario Novato (Turismo)

Permita que una persona sin experiencia previa:
- [ ] Abra el simulador
- [ ] Entienda qué hacer (sin ayuda)
- [ ] Cree su primer PNR
- [ ] Tiempo: < 15 minutos

### Test con Usuario Experto (GDS real)

Permita que un operador real de Amadeus:
- [ ] Use el simulador
- [ ] Reconozca comandos familiares
- [ ] Encuentre útil para enseñanza
- [ ] Sugiera mejoras

---

## 🎓 PRUEBAS PEDAGÓGICAS

- [ ] Los ejercicios son progresivos
- [ ] Las instrucciones son claras
- [ ] Los mensajes de error ayudan
- [ ] El código es legible
- [ ] La documentación es completa

---

## ✅ CHECKLIST FINAL

Antes de entregar, verifique:

- [ ] Todos los archivos presentes (10 archivos)
- [ ] index.html se abre sin errores
- [ ] Los 3 comandos básicos funcionan (AVL, SS, NM)
- [ ] Al menos 15 tests pasan correctamente
- [ ] Documentación es legible
- [ ] No hay errores en consola (F12)
- [ ] Se puede crear un PNR completo

---

**Estado:** ✅ Listo para prueba  
**Versión:** 1.0  
**Fecha:** 8 de marzo de 2026
