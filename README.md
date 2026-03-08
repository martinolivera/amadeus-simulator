# Simulador Amadeus - Sistema de Reservas Turísticas

## Descripción

Simulador educativo de terminal Amadeus para enseñanza de operación de sistemas de reservas turísticas (GDS - Global Distribution System) y programación.

**Versión:** 1.0  
**Plataforma:** 100% Frontend (HTML/CSS/JavaScript)  
**Base de datos:** Efímera (en memoria)

---

## Características

✅ Emulación de terminal Amadeus  
✅ Solicitud de disponibilidad (AVL)  
✅ Venta de segmentos (SS)  
✅ Nominación de pasajeros (NM)  
✅ Time limit / vencimiento (TK)  
✅ Firma de reserva (RF)  
✅ Cierre de reserva (ET/ER)  
✅ Decodificación de códigos (DAC, DNA)  
✅ Interfaz estilo terminal retro  

---

## Instalación

1. Descargar/clonar el repositorio
2. Abrir `index.html` en un navegador moderno (Chrome, Firefox, Edge, Safari)

**No requiere servidor ni instalación de dependencias.**

---

## Guía de Uso

### Comandos Principales

#### 1. **AN - Solicitar Disponibilidad**

Comando completo según estándar Amadeus GDS.

**Formatos disponibles:**

```
AN[destino]                          - Disponibilidad para hoy
AN[día][mes][año][origen][destino]  - Con fecha específica
AN[día][mes][año][origen][destino]/[aerolínea]  - Filtro por aerolínea
AN[día][mes][año][origen][destino]/[clase]      - Filtro por clase
AN[día][mes][año][origen][destino]/[hora]       - Filtro por horario
```

**Ejemplos:**
```
ANMAD                   # Disponibilidad a Madrid hoy
AN15AUGMADMIA          # 15 de agosto, Madrid→Miami
AN15AUGMADMIA/IB       # Solo vuelos Iberia
AN15AUGMADMIA/CK       # Solo clase Business
AN15AUGMADMIA/1800     # Salidas a las 18:00
```

**Indicadores de disponibilidad (estándar Amadeus):**
```
9     = 9+ asientos disponibles
8-1   = Número exacto de asientos
L/W   = Lista de espera
R     = On Request
C/S   = Cerrado/Agotado
X     = Cancelado
```

**Ver:** [COMANDO_AN.md](COMANDO_AN.md) para guía completa

---

#### 2. **SS - Venta de Segmento**

Después de consultar disponibilidad, seleccione un vuelo:

```
SS<número de línea>
```

**Ejemplo:**
```
SS1
```

Vende el primer vuelo de la disponibilidad.

---

#### 3. **NM - Nominación de Pasajeros**

**Formato simple:**
```
NM1APELLIDO/NOMBRE
```

**Ejemplo:**
```
NM1FISCHER/VALERIA
```

**Dos pasajeros del mismo apellido:**
```
NM2APELLIDO/NOMBRE1/NOMBRE2
```

**Ejemplo:**
```
NM2PEREZ/JOSE/MARIA
```

**Con menor (CHD):**
```
NM2APELLIDO/NOMBRE1/NOMBRE2(CHD)
```

**Con infante (INF):**
```
NM1APELLIDO/NOMBRE(INF/APELLIDOINFANTE/NOMBREINFANTE)
```

---

#### 4. **TK - Time Limit (Fecha de Vencimiento)**

```
TK<día><mes><año>
```

**Ejemplo:**
```
TK20OCT26
```

Establece vencimiento para el 20 de octubre de 2026.

---

#### 5. **RF - Firmar Reserva**

```
RF<firma opcional>
```

**Ejemplo:**
```
RF FISCHER
```

Firma la reserva. **Requerido** antes de cerrar.

---

#### 6. **ET - Cerrar Reserva (sin despliegue)**

```
ET
```

Cierra la reserva y devuelve el código PNR.

---

#### 7. **ER - Cerrar y Desplegar**

```
ER
```

Cierra la reserva y muestra un resumen completo.

---

#### 8. **IG - Ignorar Cambios**

```
IG
```

Descarta cambios no confirmados.

---

#### 9. **Decodificación - DAC (Decodificar Ciudades/Aeropuertos)**

```
DAC<código IATA>
```

**Ejemplo:**
```
DACCBA
```

Muestra el nombre completo de la ciudad/aeropuerto.

---

#### 10. **Decodificación - DNA (Decodificar Aerolíneas)**

```
DNA<código IATA>
```

**Ejemplo:**
```
DNAIB
```

Muestra el nombre completo de la aerolínea.

---

#### 11. **HELP**

Muestra todos los comandos disponibles.

---

#### 12. **CLEAR**

Limpia la pantalla de la terminal.

---

## Flujo Completo - Ejemplo de Creación de PNR

```
A> HELP
[Muestra ayuda]

A> AN20MAYBUE
[Muestra disponibilidad de vuelos para 1 pasajero, 20 de mayo, Madrid a Buenos Aires]

A> SS1
[Vende el primer vuelo]

A> NM1FISCHER/VALERIA
[Nominación del pasajero]

A> TK20OCT26
[Establece vencimiento para el 20 de octubre]

A> RF FISCHER
[Firma la reserva]

A> ER
[Cierra la reserva y muestra confirmación con código PNR]
```

---

## Códigos Disponibles

### Ciudades/Aeropuertos

| Código | Ciudad/Aeropuerto |
|--------|-------------------|
| MAD    | Madrid            |
| BUE    | Buenos Aires      |
| BCN    | Barcelona         |
| AQP    | Arequipa          |
| JFK    | New York          |
| CDG    | Paris             |
| LHR    | London            |

### Aerolíneas

| Código | Aerolínea                  |
|--------|----------------------------|
| IB     | Iberia                     |
| AR     | Aerolineas Argentinas      |
| BA     | British Airways            |
| AA     | American Airlines          |
| LH     | Lufthansa                  |

---

## Características Técnicas

### Estructura de Archivos

```
amadeus-simulator/
├── index.html      # Interfaz HTML
├── style.css       # Estilos de terminal retro
├── amadeus.js      # Lógica de simulador
└── README.md       # Esta documentación
```

### Base de Datos

Los datos se almacenan **en memoria JavaScript**. Cuando se cierra la pestaña/navegador, se pierden todos los datos (comportamiento intencional para ejercicio educativo).

### Datos Precargados

- **Vuelos:** Madrid ↔ Buenos Aires (20 de mayo, 15 de junio)
- **Ciudades:** 7 códigos IATA
- **Aerolíneas:** 5 códigos de líneas aéreas

---

## Próximas Mejoras

- [ ] Más ciudades y vuelos
- [ ] Comandos adicionales (OSI, RM, RC)
- [ ] Persistencia en localStorage
- [ ] Validación de DNI/Pasaporte
- [ ] Precios dinámicos
- [ ] Modificaciones de PNR existentes
- [ ] Búsqueda bidireccional (round-trip)

---

## Notas Educativas

Este simulador es una **herramienta educativa simplificada**. Los GDS reales (Amadeus, Sabre, Galileo) son sistemas mucho más complejos con:

- Miles de ciudades y códigos
- Validaciones rigurosas
- Integración con sistemas de pago
- Sincronización en tiempo real con inventarios de aerolíneas
- Funcionalidades avanzadas de pricing
- Control de acceso y permisos

El objetivo aquí es enseñar:
1. **A agentes de turismo:** Cómo operar comandos básicos
2. **A estudiantes de informática:** Arquitectura de aplicaciones interactivas, manejo de estado, interfaz retro-estilo terminal

---

## Licencia

Este proyecto está licenciado bajo la **Licencia MIT** - Una licencia de software libre permisiva ideal para proyectos educativos.

### ¿Qué significa?

✅ **Puedes usar** el código en proyectos personales, educativos o comerciales  
✅ **Puedes modificar** el código fuente  
✅ **Puedes distribuir** copias del software  
✅ **Puedes crear** trabajos derivados  

📋 **Solo debes:** Incluir una copia de la licencia y el aviso de copyright

Ver `LICENSE` para el texto completo, o `LICENSE-ES.md` para una explicación detallada en español.

---

## Autores

Desarrollado como herramienta educativa para programas de:
- Carrera de Turismo (operación de GDS)
- Carrera de Informática (desarrollo de aplicaciones)

**Universidades / Instituciones:** [Pendiente información]

---

## Contacto

Para sugerencias, mejoras o reportar bugs, contacte a los desarrolladores.
