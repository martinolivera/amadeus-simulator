# Guía para Docentes - Simulador Amadeus

> **Licencia:** MIT | **Versión:** 1.0.0 | **Actualizado:** 8 de marzo de 2026

## Descripción General

El **Simulador Amadeus** es una herramienta educativa interactiva diseñada para enseñar:

1. **A estudiantes de Turismo:** Operación básica de sistemas GDS (Global Distribution System)
2. **A estudiantes de Informática:** Arquitectura de aplicaciones interactivas, manejo de estado, interfaz de terminal

---

## Objetivos Pedagógicos

### Competencias de Turismo

- **Conocimiento técnico:** Entender la estructura de un PNR (Passenger Name Record)
- **Operación práctica:** Crear reservas siguiendo procedimientos estándar
- **Códificación:** Interpretar códigos IATA de ciudades, aeropuertos y aerolíneas
- **Procesos:** Comprender el flujo desde disponibilidad hasta confirmación
- **Documentación:** Generar registros de transacciones

### Competencias de Informática

- **Frontend development:** HTML5, CSS3, JavaScript puro
- **Arquitectura:** Patrón MVC simplificado (Model = estado, View = output, Control = comandos)
- **Manejo de estado:** Gestión de datos de sesión efímera
- **Interfaz de usuario:** Simulación de terminal retro
- **Validación:** Entrada de usuario y manejo de errores
- **Testing:** Creación de casos de prueba

---

## Estructura del Curso (Sugerencia)

### Clase 1: Introducción (30 min)
- **Tema:** ¿Qué es un GDS? Historia de Amadeus, Sabre, Galileo
- **Actividad:** Demostración del simulador
- **Tarea:** Leer README.md

### Clase 2: Códigos y Decodificación (45 min)
- **Tema:** Códigos IATA, ISO, estructura de datos
- **Práctica:** Ejercicios 4 (DAC, DNA)
- **Tarea:** Memorizar códigos principales

### Clase 3: Creación Básica de PNR (60 min)
- **Tema:** Flujo de reserva: AVL → SS → NM → TK → RF → ET/ER
- **Práctica:** Ejercicio 1
- **Tarea:** Crear 3 PNRs diferentes

### Clase 4: Nominaciones Complejas (45 min)
- **Tema:** Múltiples pasajeros, menores, infantes
- **Práctica:** Ejercicios 2 y 3
- **Tarea:** Crear PNR con 3+ pasajeros

### Clase 5: Manejo de Errores (30 min)
- **Tema:** Validación, restricciones del sistema
- **Práctica:** Ejercicios 7 y 8 (inducir errores)
- **Tarea:** Documentar errores encontrados

### Clase 6: Integración Final (60 min)
- **Tema:** Revisión completa, casos de uso reales
- **Práctica:** Proyecto integrador
- **Evaluación:** Examen práctico

---

## Materiales de Enseñanza

### Para Docentes

1. **README.md** - Referencia técnica del sistema
2. **EJERCICIOS.md** - Banco de prácticas
3. **data.json** - Base de datos de referencia
4. **Código fuente** - Para análisis y extensión

### Para Estudiantes

1. **index.html** - Acceso directo al simulador
2. **EJERCICIOS.md** - Guía de prácticas
3. **Videotutorial** (futuro)

---

## Ejercicios por Nivel

### NIVEL 1: Básico (Introductorio)

**Objetivos:**
- Familiarización con comandos básicos
- Comprensión de la secuencia de operación
- Creación de PNR simple

**Ejercicios sugeridos:**
- Ejercicio 1 (Creación básica)
- Decodificación de códigos

**Duración:** 1-2 clases

---

### NIVEL 2: Intermedio

**Objetivos:**
- Manejo de múltiples pasajeros
- Comprensión de tipos de pasajeros
- Validación y errores

**Ejercicios sugeridos:**
- Ejercicio 2 (Nominación múltiple)
- Ejercicio 3 (Menores)
- Ejercicios 7-8 (Manejo de errores)

**Duración:** 2-3 clases

---

### NIVEL 3: Avanzado

**Objetivos:**
- Proyectos integradores
- Análisis del código fuente
- Propuestas de mejora

**Ejercicios sugeridos:**
- Ejercicio 5 (Viajes redondos)
- Análisis de arquitectura
- Propuestas de extensión

**Duración:** 2-3 clases

---

## Rúbrica de Evaluación

### Para Turismo

| Criterio | Básico (60%) | Competente (80%) | Avanzado (100%) |
|----------|--------------|------------------|-----------------|
| Comandos | Conoce 3-4 comandos | Conoce 5-6 comandos | Domina todos los comandos |
| Secuencia | Requiere ayuda | Sigue secuencia correcta | Anticipa pasos |
| Códigos | Busca constantemente | Memoriza principales | Interpreta variaciones |
| Precisión | Requiere 3+ intentos | 2 intentos | 1 intento |
| Documentación | Desorganizada | Legible | Clara y completa |

### Para Informática

| Criterio | Básico (60%) | Competente (80%) | Avanzado (100%) |
|----------|--------------|------------------|-----------------|
| Comprensión | Usa el sistema | Entiende flujo | Analiza arquitectura |
| Código | Lee con dificultad | Lee y comenta | Propone mejoras |
| Extensión | No logra | Pequeña mejora | Mejora significativa |
| Documentación | Falta | Existe | Completa y clara |
| Presentación | Confusa | Ordenada | Profesional |

---

## Actividades Complementarias

### Actividad A: Comparativa GDS
**Tiempo:** 45 min  
**Descripción:** Mostrar similitudes/diferencias entre Amadeus, Sabre y Galileo  
**Recursos:** ManualAmadeus.pdf, videos de referencia  
**Entregable:** Tabla comparativa

---

### Actividad B: Análisis de Código
**Tiempo:** 90 min  
**Descripción:** Lectura y análisis del código fuente amadeus.js  
**Tareas:**
1. Identificar la clase principal y sus métodos
2. Mapear el flujo de datos
3. Explicar el manejo de errores
4. Proponer mejoras
**Entregable:** Documento técnico

---

### Actividad C: Extensión del Simulador
**Tiempo:** 2-3 clases  
**Descripción:** Agregar nuevas funcionalidades  
**Opciones:**
- Más ciudades/vuelos
- Comandos OSI, RM, RC
- Búsqueda bidireccional
- Validación de documentos
- Persistencia en localStorage

**Entregable:** Código funcional + documentación

---

### Actividad D: Proyecto Integrador
**Tiempo:** 2-3 clases  
**Descripción:** Crear un caso de uso completo simulado  
**Ejemplo:** Agencia de viajes crea 5 PNRs para grupo de turistas  
**Entregable:** Registro de transacciones (screenshot o print)

---

### Actividad E: Debate y Reflexión
**Tiempo:** 45 min  
**Preguntas guía:**
1. ¿Cuáles son las ventajas y desventajas de sistemas como Amadeus?
2. ¿Cómo ha evolucionado la tecnología en reservas?
3. ¿Qué desafíos tiene un agente de viajes en la práctica?
4. ¿Qué mejoras incluirías en el simulador?

**Formato:** Mesa redonda o debate

---

## Criterios de Logro

### Estudiante de Turismo - Competencias

✅ **Logro 1:** Crea PNR simple correctamente  
✅ **Logro 2:** Nomina múltiples pasajeros  
✅ **Logro 3:** Interpreta errores del sistema  
✅ **Logro 4:** Maneja códigos IATA  
✅ **Logro 5:** Documenta reserva correctamente  

---

### Estudiante de Informática - Competencias

✅ **Logro 1:** Comprende arquitectura MVC simplificada  
✅ **Logro 2:** Lee y analiza código JavaScript  
✅ **Logro 3:** Propone mejoras al sistema  
✅ **Logro 4:** Implementa extensiones funcionales  
✅ **Logro 5:** Documenta cambios profesionalmente  

---

## Preguntas de Control (Quiz)

### Nivel 1 (Básico)

1. ¿Cuántos caracteres tiene un código IATA de ciudad?
2. ¿Qué comando solicita disponibilidad?
3. ¿Qué significa "HK" en una reserva?
4. ¿Por qué es importante el Time Limit?
5. ¿Cuál es la diferencia entre ET y ER?

### Nivel 2 (Intermedio)

6. ¿Cómo se nomina a un infante?
7. ¿Puedo cambiar el apellido de un pasajero?
8. ¿Qué ocurre si cierro una reserva sin firmar?
9. ¿Qué comando deshace cambios no confirmados?
10. ¿Cuál es la secuencia correcta de comandos?

### Nivel 3 (Avanzado)

11. Describe la arquitectura del simulador
12. ¿Cómo manejaría viajes redondos?
13. ¿Qué validaciones faltarían en un sistema real?
14. Propone mejoras al manejo de errores
15. Analiza la persistencia de datos

---

## Recursos Adicionales

### Documentos Técnicos

- **ManualAmadeus.pdf** - Manual original de referencia
- **Unidad III.pdf** - Materia educativa original
- **data.json** - Base de datos de referencia

### Extensiones Sugeridas

1. **Bases de datos:** Migrar a localStorage o Firebase
2. **Interfaz:** Mejorar con gráficos/tablas
3. **Internacionalización:** Soporte multiidioma
4. **API:** Conectar con datos reales de vuelos
5. **Mobile:** Versión responsive completa

### Herramientas de Complemento

- Figma: Diseñar mejoras visuales
- GitHub: Control de versiones
- Postman: Testing de API (futura)
- Jest: Testing unitario (futuro)

---

## Troubleshooting

### Problema: El simulador no carga
**Solución:** Verificar que archivos HTML/CSS/JS estén en la misma carpeta

### Problema: Los comandos no funcionan
**Solución:** Verificar mayúsculas; Amadeus es sensible a mayúsculas

### Problema: No sé qué comando escribir
**Solución:** Escriba HELP para ver menú de ayuda

### Problema: Quiero extender el simulador
**Solución:** Ver sección "Actividad C: Extensión del Simulador"

---

## Evaluación General del Curso

### Rúbrica de Desempeño Global

| Aspecto | Peso | Forma de Evaluación |
|---------|------|-------------------|
| Participación activa | 20% | Observación y ejercicios |
| Creación de PNRs | 30% | Ejercicios prácticos |
| Análisis técnico | 20% | Actividades C y B |
| Proyecto integrador | 20% | Entregable final |
| Autoevaluación | 10% | Reflexión escrita |

---

## Contacto y Soporte

Para dudas, sugerencias o problemas técnicos:
- Revisar README.md y EJERCICIOS.md
- Analizar código fuente (amadeus.js)
- Contactar con autores/desarrolladores

---

## Versión

**Versión actual:** 1.0  
**Última actualización:** 8 de marzo de 2026  
**Próximas mejoras:** v1.1 (localStorage), v2.0 (API real)

---

¡Esperamos que este simulador contribuya significativamente a la formación de tus estudiantes! 🎓✈️
