# Simulador Amadeus - Sistema de Reservas Turísticas

**Versión:** v1.1.2 | **Última actualización:** 8 de marzo de 2026

---

## 📚 ¿Por Dónde Empiezo?

> **[→ IR AL ÍNDICE COMPLETO](INDICE.md)** - Mapa completo de toda la documentación

---

## Descripción Rápida

Simulador educativo de terminal Amadeus para enseñanza de operación de sistemas de reservas turísticas (GDS - Global Distribution System) y programación.

- **Plataforma:** 100% Frontend (HTML/CSS/JavaScript)
- **Base de datos:** Efímera (en memoria)
- **Licencia:** MIT (Libre para uso educativo)
- **Requisitos:** Solo un navegador moderno

---

## ✨ Inicio Rápido (5 minutos)

### Opción 1: Abrir directamente
```bash
# Simplemente abre index.html en tu navegador
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

### Opción 2: Ver documentación
1. Lee [**docs/00_inicio/INICIO_RAPIDO.md**](docs/00_inicio/INICIO_RAPIDO.md) (5 minutos)
2. Prueba tu primer comando: `AN20MAYMADBUE`
3. Sigue con `HELP` en la terminal

---

## 🎯 ¿Qué tipo de usuario eres?

### 👨‍🎓 Estudiante
**→ [Guía para Estudiantes](docs/00_inicio/BIENVENIDA.md)**
- Aprende comandos Amadeus
- Practica creando PNRs
- Ejercicios 1-8 disponibles

### 👨‍🏫 Docente  
**→ [Guía para Docentes](docs/01_guias/GUIA_DOCENTES.md)**
- Plan de 6 clases
- Evaluación y rúbrica
- Casos de uso educativos

### 🧑‍💻 Desarrollador
**→ [Documentación Técnica](docs/03_mejoras/)**
- Analizar código (amadeus.js)
- Entender arquitectura
- Ver roadmap futuro

---

## 🚀 Características Principales

**Versión v1.1.2** incluye:

✅ **Comando AN** - Disponibilidad (3 formatos: simple, corto intuitivo, completo)  
✅ **Comando SS** - Venta de segmentos (presentación HK mejorada)  
✅ **Comando NM** - Nominación con soporte CHD/INF y edad  
✅ **Comando TK** - Time limit  
✅ **Comando RF** - Firma de reserva  
✅ **Comando ET/ER** - Cierre de reserva  
✅ **Comando DAC** - Decodificación de códigos IATA  
✅ **Comando DNA** - Decodificación de teléfonos  

---

## 📖 Documentación Organizada

La documentación se encuentra en carpetas temáticas:

```
docs/
├── 00_inicio/          🚀 Punto de entrada
├── 01_guias/           �� Para docentes y estudiantes  
├── 02_comandos/        🎮 Referencia de comandos
├── 03_mejoras/         ✨ Histórico y análisis
├── 04_testing/         🧪 Suite de pruebas
└── 05_legal/           ⚖️ Licencias
```

**[Ver índice completo →](INDICE.md)**

---

## 🎓 Ejemplos de Uso

### Crear una Reserva Simple

```
AN20MAYMADBUE
→ PNR O7K4X8 creado

NM1FISCHER/VALERIA
→ Pasajero nominado

SS1
→ Segmento vendido (HK)

TK
ET
→ Reserva cerrada
```

### Crear una Reserva con Menor

```
AN20MAYMADBUE
→ PNR generado

NM1PEREZ/JUAN(CHD/12MAR06)
→ Menor con edad registrado

SS1
→ Segmento HK confirmado

RF
ET
→ Reserva lista
```

---

## 📊 Estadísticas del Proyecto

| Métrica | Valor |
|---------|-------|
| Líneas de código | 720+ |
| Comandos implementados | 9 |
| Documentación | 18 archivos, 6,800+ líneas |
| Licencia | MIT (Open Source) |
| Compatibilidad | 100% JavaScript vanilla |
| Testing | 20+ casos de prueba |

---

## 📋 Versiones Recientes

### v1.1.2 (Actual)
- 🔧 Fix: Comando AN ahora soporta formato intuitivo `AN20MAYBUE`
- ✅ Todos los ejemplos de documentación funcionan perfectamente
- 📝 Documentación reorganizada en estructura clara
- ✅ 1 commit, 330+ líneas de cambios

### v1.1.1  
- ✨ Comando NM mejorado: soporte CHD con edad, INF con nombre
- ✨ Comando SS mejorado: presentación HK visual
- 📚 Documentación reorganizada
- ✅ 2 commits, 1,170+ líneas de cambios

### v1.1.0  
- 🎯 Comando AN rediseñado completamente
- ✨ Soporte de 7 formatos diferentes
- 🏆 Ajuste a estándares Amadeus

### v1.0
- 🚀 Lanzamiento inicial
- 9 comandos básicos

**[Ver CHANGELOG completo →](CHANGELOG.md)**

---

## ⚖️ Licencia y Legal

Este proyecto está licenciado bajo **MIT License**.

- ✅ Uso libre para educación
- ✅ Código abierto (ver `LICENSE`)
- ✅ Sin restricciones comerciales
- 📖 [Ver detalles legales](docs/05_legal/)

---

## 🧪 Testing

El proyecto incluye:
- Suite de 20+ casos de prueba
- 7 casos específicos PRIORIDAD 1  
- Cobertura de todos los comandos

**[Ver guía de testing →](docs/04_testing/)**

---

## 🔄 Control de Versiones

```bash
# Ver histórico
git log --oneline

# Ver cambios recientes
git log -p -5
```

**Repositorio:**  
- 15+ commits documentados
- Ramas principales: main
- Política: un commit por cambio significativo

---

## 💡 Próximos Pasos

1. **Estudiante:** [Inicia con EJERCICIO 1](docs/01_guias/EJERCICIOS.md)
2. **Docente:** [Lee la guía pedagógica](docs/01_guias/GUIA_DOCENTES.md)
3. **Desarrollador:** [Analiza ANALISIS_CONSISTENCIA.md](docs/03_mejoras/ANALISIS_CONSISTENCIA.md)

---

## 📞 Información del Proyecto

**Nombre:** Simulador Educativo Amadeus  
**Versión:** v1.1.1  
**Licencia:** MIT  
**Institución:** Salieri Development  
**Año:** 2026  

---

## 🗺️ Mapa de Navegación

```
README.md (estás aquí)
    ↓
INDICE.md (índice completo)
    ├── docs/00_inicio/ (empezar)
    ├── docs/01_guias/ (aprender)
    ├── docs/02_comandos/ (consultar)
    ├── docs/03_mejoras/ (entender evolución)
    ├── docs/04_testing/ (verificar)
    └── docs/05_legal/ (legal)
```

---

**[→ Ir al Índice Completo](INDICE.md)** - Para explorar toda la documentación

**[→ Comenzar Ahora](docs/00_inicio/INICIO_RAPIDO.md)** - Setup en 5 minutos
