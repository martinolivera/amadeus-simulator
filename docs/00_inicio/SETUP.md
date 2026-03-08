# SETUP E INSTALACIÓN

## Requisitos del Sistema

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Sin dependencias externas requeridas
- Sin necesidad de servidor backend

## Instalación (3 pasos)

### Opción 1: Directa (Recomendado)

1. Descarga todos los archivos a una carpeta
2. Abre `index.html` en tu navegador
3. ¡Listo! El simulador está activo

### Opción 2: Desde línea de comandos (Linux/Mac)

```bash
cd /ruta/a/amadeus-simulator
chmod +x run.sh
./run.sh
```

### Opción 3: Desde servidor local (Opcional)

Si tienes Python instalado:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Luego abre: `http://localhost:8000`

---

## Archivos Necesarios

Para funcionamiento básico **requiere:**

- ✅ `index.html` (interfaz)
- ✅ `style.css` (estilos)
- ✅ `amadeus.js` (lógica)

Para documentación **se recomienda:**

- 📄 `README.md` (referencia)
- 📄 `EJERCICIOS.md` (prácticas)
- 📄 `GUIA_DOCENTES.md` (enseñanza)
- 📄 `data.json` (referencia de datos)

---

## Estructura de Carpeta

```
amadeus-simulator/
├── index.html              ← ARCHIVO PRINCIPAL (abrir aquí)
├── style.css               ← Estilos de terminal
├── amadeus.js              ← Lógica de simulador
├── data.json               ← Base de datos (referencia)
├── README.md               ← Documentación general
├── EJERCICIOS.md           ← Banco de ejercicios
├── GUIA_DOCENTES.md        ← Guía para instructores
├── SETUP.md                ← Este archivo
└── run.sh                  ← Script para lanzar (Linux/Mac)
```

---

## Primeros Pasos

1. **Abre index.html** en tu navegador
2. **Lee el mensaje de bienvenida** que aparece
3. **Escribe HELP** y presiona ENTER
4. **Sigue un ejercicio básico** de EJERCICIOS.md

---

## Navegadores Soportados

| Navegador | Versión Mínima | Estado |
|-----------|-----------------|--------|
| Chrome | 60+ | ✅ Totalmente soportado |
| Firefox | 55+ | ✅ Totalmente soportado |
| Edge | 79+ | ✅ Totalmente soportado |
| Safari | 12+ | ✅ Totalmente soportado |
| Opera | 47+ | ✅ Totalmente soportado |
| IE 11 | - | ❌ No soportado |

---

## Características por Navegador

Todos los navegadores modernos soportan:
- ✅ HTML5
- ✅ CSS3 Flexbox
- ✅ JavaScript ES6
- ✅ Terminal emulada con fuente monoespaciada
- ✅ Scrollbar customizado (webkit)

---

## Personalización Básica

### Cambiar colores de terminal

Edita `style.css` líneas 20-25:

```css
body {
    color: #00ff00;  /* Color de texto */
    background-color: #000;  /* Fondo */
}
```

### Agregar más vuelos

Edita `amadeus.js` líneas 35-51, en la sección `this.flights = {...}`

### Agregar más códigos

Edita `amadeus.js` líneas 53-65 para airports y líneas 67-84 para airlines

---

## Troubleshooting

### "El simulador no carga"

**Solución:**
1. Verifica que todos los archivos estén en la misma carpeta
2. Recarga la página (F5)
3. Abre la consola del navegador (F12) y busca errores
4. Verifica permisos de archivo (chmod 644 para archivos)

### "Los comandos no funcionan"

**Solución:**
1. Asegúrate de escribir en MAYÚSCULAS
2. Verifica que presiones ENTER después del comando
3. Escribe `HELP` para ver la sintaxis correcta
4. Revisa EJERCICIOS.md para ejemplos

### "¿Cómo agrego una nueva ciudad?"

1. Abre `amadeus.js`
2. Busca la sección `this.airports = {`
3. Agrega una nueva entrada como:
   ```javascript
   'SAO': 'SAO PAULO',
   'RIO': 'RIO DE JANEIRO'
   ```
4. Guarda y recarga el navegador

### "¿Se guardan las reservas?"

**No.** Los datos son efímeros (solo en memoria). Esto es intencional para:
- Simplificar el desarrollo inicial
- Permitir reset rápido entre prácticas
- No consumir almacenamiento

**Para futuro:** Se puede agregar localStorage o base de datos

---

## Obtener Soporte

1. **Documentación:** Lee README.md y GUIA_DOCENTES.md
2. **Ejercicios:** Consulta EJERCICIOS.md
3. **Código:** Revisa amadeus.js con editor de texto
4. **Datos:** Analiza data.json como referencia

---

## Versión y Actualizaciones

**Versión actual:** 1.0  
**Fecha:** 8 de marzo de 2026  

**Próximas mejoras planeadas:**
- v1.1: localStorage para persistencia
- v1.2: Más ciudades y rutas
- v2.0: Backend opcional (Node.js)
- v2.1: API con datos reales
- v3.0: Aplicación móvil (React Native)

---

## Licencia y Uso

✅ **Permitido:** Uso educativo, modificación, distribución (con atribución)  
❌ **No permitido:** Uso comercial sin permiso, plagio

---

## Contribuir

¿Quieres mejorar el simulador?

1. Fork del repositorio
2. Crea rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit: `git commit -m "Agrega nueva funcionalidad"`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Pull Request al repositorio principal

---

## Contacto

Para preguntas, sugerencias o reportar bugs:
- Email: [contacto pendiente]
- GitHub Issues: [repositorio pendiente]
- Discord/Slack: [canal pendiente]

---

¡Gracias por usar el Simulador Amadeus! 🎓✈️
