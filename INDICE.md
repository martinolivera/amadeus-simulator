# 📚 Índice de Documentación - Amadeus Simulator

**Versión:** v1.1.2 | **Último actualizado:** 8 de marzo de 2026

---

## 🚀 [Inicio Rápido](docs/00_inicio/)

Comienza aquí si es tu primer contacto con el proyecto.

| Documento | Descripción |
|-----------|-------------|
| [**00_COMIENZA_AQUI.md**](docs/00_inicio/00_COMIENZA_AQUI.md) | Punto de entrada principal del proyecto |
| [**BIENVENIDA.md**](docs/00_inicio/BIENVENIDA.md) | Bienvenida y descripción general |
| [**INICIO_RAPIDO.md**](docs/00_inicio/INICIO_RAPIDO.md) | Setup rápido en 5 minutos |
| [**SETUP.md**](docs/00_inicio/SETUP.md) | Instalación detallada del proyecto |

---

## 📖 [Guías Educativas](docs/01_guias/)

Recursos para docentes y estudiantes.

| Documento | Descripción | Audiencia |
|-----------|-------------|-----------|
| [**GUIA_DOCENTES.md**](docs/01_guias/GUIA_DOCENTES.md) | Guía pedagógica completa | Docentes |
| [**EJERCICIOS.md**](docs/01_guias/EJERCICIOS.md) | 8+ ejercicios prácticos | Estudiantes |
| [**ENTREGA.md**](docs/01_guias/ENTREGA.md) | Criterios de evaluación | Docentes/Estudiantes |

---

## 🎮 [Referencia de Comandos](docs/02_comandos/)

Documentación de los comandos Amadeus implementados.

| Documento | Descripción |
|-----------|-------------|
| [**COMANDO_AN.md**](docs/02_comandos/COMANDO_AN.md) | Comando AN - Solicitud de disponibilidad (3 formatos) |

**Comandos implementados en `amadeus.js`:**
- `AN` - Disponibilidad de vuelos
- `SS` - Venta de segmentos
- `NM` - Nominación de pasajeros
- `TK` - Time limit
- `RF` - Firma de reserva
- `ET` - Cierre de reserva
- `ER` - Cierre y despliegue
- `DAC` - Decodificador de códigos IATA
- `DNA` - Decodificador de números de teléfono

---

## ✨ [Mejoras e Iteraciones](docs/03_mejoras/)

Documentación de mejoras implementadas y análisis futuro.

| Documento | Descripción | Versión |
|-----------|-------------|---------|
| [**FIX_v1_1_2.md**](docs/03_mejoras/FIX_v1_1_2.md) | Fix: AN intuitivo `AN20MAYMADBUE` | v1.1.2 |
| [**RESUMEN_P1.md**](docs/03_mejoras/RESUMEN_P1.md) | Resumen ejecutivo PRIORIDAD 1 | v1.1.1 |
| [**CHANGELOG_P1.md**](docs/03_mejoras/CHANGELOG_P1.md) | Changelog detallado PRIORIDAD 1 | v1.1.1 |
| [**MEJORAS_COMANDO_AN.md**](docs/03_mejoras/MEJORAS_COMANDO_AN.md) | Detalles técnicos mejora AN | v1.1.0 |
| [**RESUMEN_MEJORAS_AN.md**](docs/03_mejoras/RESUMEN_MEJORAS_AN.md) | Resumen AN mejorado | v1.1.0 |
| [**CHANGELOG.md**](CHANGELOG.md) | Changelog histórico del proyecto | v0.1+ |
| [**ANALISIS_CONSISTENCIA.md**](docs/03_mejoras/ANALISIS_CONSISTENCIA.md) | Análisis para próximas mejoras | v1.1.2 |

---

## 🧪 [Testing y QA](docs/04_testing/)

Suite de pruebas y casos de test.

| Documento | Descripción | Cobertura |
|-----------|-------------|-----------|
| [**TESTING.md**](docs/04_testing/TESTING.md) | Suite de 20+ test cases | AN, SS, NM, TK, RF, ET |
| [**TEST_P1.md**](docs/04_testing/TEST_P1.md) | Tests PRIORIDAD 1 (7 cases) | NM mejorado, SS mejorado |

---

## ⚖️ [Información Legal](docs/05_legal/)

Licencias y documentación legal.

| Documento | Descripción |
|-----------|-------------|
| [**LICENSE**](LICENSE) | Licencia MIT (archivo principal) |
| [**LICENSE-ES.md**](docs/05_legal/LICENSE-ES.md) | Licencia MIT explicada en español |
| [**RESUMEN_LICENCIA.md**](docs/05_legal/RESUMEN_LICENCIA.md) | Resumen FAQ de la licencia |

---

## 📋 Archivos Principales

| Archivo | Descripción |
|---------|-------------|
| [**README.md**](README.md) | Presentación principal del proyecto |
| [**amadeus.js**](amadeus.js) | Código fuente - Simulador (790+ líneas) |
| [**index.html**](index.html) | Interfaz de usuario |
| [**style.css**](style.css) | Estilos CSS |

---

## 🗂️ Estructura de Carpetas

```
amadeus-simulator/
├── docs/                           # 📚 Documentación organizada
│   ├── 00_inicio/                  # 🚀 Comenzar aquí
│   │   ├── 00_COMIENZA_AQUI.md
│   │   ├── BIENVENIDA.md
│   │   ├── INICIO_RAPIDO.md
│   │   └── SETUP.md
│   │
│   ├── 01_guias/                   # 📖 Guías educativas
│   │   ├── GUIA_DOCENTES.md
│   │   ├── EJERCICIOS.md
│   │   └── ENTREGA.md
│   │
│   ├── 02_comandos/                # 🎮 Referencia de comandos
│   │   └── COMANDO_AN.md
│   │
│   ├── 03_mejoras/                 # ✨ Mejoras e iteraciones
│   │   ├── FIX_v1_1_2.md
│   │   ├── RESUMEN_P1.md
│   │   ├── CHANGELOG_P1.md
│   │   ├── ANALISIS_CONSISTENCIA.md
│   │   ├── MEJORAS_COMANDO_AN.md
│   │   └── RESUMEN_MEJORAS_AN.md
│   │
│   ├── 04_testing/                 # 🧪 Testing y QA
│   │   ├── TESTING.md
│   │   └── TEST_P1.md
│   │
│   └── 05_legal/                   # ⚖️ Legal y licencias
│       ├── LICENSE-ES.md
│       └── RESUMEN_LICENCIA.md
│
├── README.md                        # Presentación principal
├── INDICE.md                        # Este archivo
├── CHANGELOG.md                     # Histórico de cambios
├── amadeus.js                       # Código fuente
├── index.html                       # Interfaz
├── style.css                        # Estilos
├── LICENSE                          # Licencia MIT
└── .git/                            # Control de versiones
```

---

## 🎯 Cómo Navegar Esta Documentación

### Si eres nuevo:
1. Lee [**BIENVENIDA.md**](docs/00_inicio/BIENVENIDA.md) - ¿Qué es Amadeus Simulator?
2. Sigue [**INICIO_RAPIDO.md**](docs/00_inicio/INICIO_RAPIDO.md) - Setup en 5 minutos
3. Revisa [**COMANDO_AN.md**](docs/02_comandos/COMANDO_AN.md) - Primer comando

### Si eres docente:
1. Lee [**GUIA_DOCENTES.md**](docs/01_guias/GUIA_DOCENTES.md) - Pedagogía y objetivos
2. Revisa [**EJERCICIOS.md**](docs/01_guias/EJERCICIOS.md) - Actividades para clase
3. Consulta [**ENTREGA.md**](docs/01_guias/ENTREGA.md) - Evaluación

### Si eres estudiante:
1. Haz [**INICIO_RAPIDO.md**](docs/00_inicio/INICIO_RAPIDO.md) - Setup rápido
2. Practica con [**EJERCICIOS.md**](docs/01_guias/EJERCICIOS.md) - Ejercicios
3. Consulta [**COMANDO_AN.md**](docs/02_comandos/COMANDO_AN.md) - Referencia

### Si quieres entender las mejoras:
1. Lee [**RESUMEN_P1.md**](docs/03_mejoras/RESUMEN_P1.md) - Resumen v1.1.1
2. Consulta [**CHANGELOG_P1.md**](docs/03_mejoras/CHANGELOG_P1.md) - Detalles técnicos
3. Revisa [**TEST_P1.md**](docs/04_testing/TEST_P1.md) - Pruebas
4. Lee [**FIX_v1_1_2.md**](docs/03_mejoras/FIX_v1_1_2.md) - Fix más reciente

### Si quieres revisar legal:
1. Lee [**LICENSE-ES.md**](docs/05_legal/LICENSE-ES.md) - MIT License explicada
2. Consulta [**RESUMEN_LICENCIA.md**](docs/05_legal/RESUMEN_LICENCIA.md) - FAQ

---

## 📊 Estadísticas de Documentación

| Categoría | Archivos | Líneas | Propósito |
|-----------|----------|--------|-----------|
| 🚀 Inicio | 4 | 1,000+ | Onboarding |
| 📖 Guías | 3 | 1,500+ | Educación |
| 🎮 Comandos | 1 | 300+ | Referencia |
| ✨ Mejoras | 7 | 3,500+ | Evolución |
| 🧪 Testing | 2 | 600+ | QA |
| ⚖️ Legal | 2 | 400+ | Cumplimiento |
| **TOTAL** | **19** | **7,300+** | **Completa** |

---

## 🔄 Control de Versiones

Este proyecto usa **Git** para control de versiones.

```bash
# Ver historial completo
git log --oneline

# Ver cambios recientes
git log --oneline -n 5

# Ver ramas
git branch -a
```

**Última versión:** v1.1.2  
**Última actualización:** Fix formato AN intuitivo (8 de marzo de 2026)

---

## 💡 Consejos Rápidos

- 📌 **Bookmark this page** - Es tu mapa de navegación
- 🔍 **Usa Ctrl+F** - Para buscar en este índice
- 📖 **Lee en orden** - Especialmente si eres nuevo
- 💬 **Consulta la terminal** - Ejecuta comandos si es necesario
- ❓ **Revisa HELP** - En el simulador mismo (`HELP` comando)

---

## 📞 Información de Contacto

**Proyecto:** Simulador Educativo Amadeus GDS  
**Licencia:** MIT  
**Institución:** Salieri Development  
**Contacto:** dev@amadeus-simulator.local  

---

**¡Bienvenido! Comienza en [docs/00_inicio/](docs/00_inicio/)**
