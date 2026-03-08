# Guía de Contribución

Gracias por tu interés en contribuir al Simulador Amadeus. Este documento proporciona directrices para ayudarte a contribuir de forma efectiva.

## Código de Conducta

Esperamos que todos los participantes mantengan un ambiente respectuoso y profesional.

## Cómo Contribuir

### 1. Fork y Clone
```bash
# Fork el repositorio en GitHub
# Clone tu fork
git clone https://github.com/tu-usuario/amadeus-simulator.git
cd amadeus-simulator
```

### 2. Crea una rama para tu feature
```bash
git checkout -b feature/nombre-descriptivo
```

### 3. Haz tus cambios
- Mantén el código limpio y legible
- Agrega comentarios donde sea necesario
- Sigue el estilo de código existente

### 4. Commit
```bash
git commit -m "type(scope): descripción breve

Descripción más detallada si es necesario.
- Punto 1
- Punto 2"
```

### Tipos de commits
- `feat`: Nueva característica
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Cambios en formato (no afectan funcionalidad)
- `refactor`: Refactorización de código
- `test`: Agregar o actualizar tests
- `chore`: Cambios en herramientas o dependencias

### 5. Push y Pull Request
```bash
git push origin feature/nombre-descriptivo
```

Luego abre un Pull Request en GitHub con:
- Descripción clara del cambio
- Referencia a issues relacionados (#123)
- Evidencia de testing (si aplica)

## Estándares de Código

### JavaScript
- Usa ES6+ (const/let, arrow functions, template strings)
- Nombra variables de forma descriptiva
- Mantén funciones pequeñas y enfocadas
- Agrega comentarios para lógica compleja

### HTML/CSS
- Usa HTML5 semántico
- Mantén CSS organizado y modular
- Prefiere clases sobre IDs para estilos
- Asegúrate de que sea responsive

### Documentación
- Actualiza README.md si cambias funcionalidad
- Documenta nuevos comandos en GUIA_DOCENTES.md
- Mantén actualizado CHANGELOG.md

## Testing

Antes de enviar un PR, asegúrate de:
1. Probar manualmente en navegadores modernos
2. Probar los casos documentados en TESTING.md
3. Verificar que no rompas funcionalidad existente

## Áreas para Contribuir

### Necesitamos ayuda con:
- Nuevos comandos Amadeus
- Mejoras en la interfaz de usuario
- Más ejemplos de vuelos
- Traducción a otros idiomas
- Ejercicios adicionales para estudiantes
- Mejoras en documentación

### Ideas para nuevos comandos
- `PQ` - Precondiciones de itinerario
- `PR` - Revalidación de precio
- `FE` - Forma de pago
- `RM` - Información de remarking
- `AC` - Información de contacto del pasajero
- `AP` - Información de asociación de PNR

## Estructura del Proyecto

```
amadeus-simulator/
├── index.html           # Página principal
├── amadeus.js           # Lógica principal
├── style.css            # Estilos
├── data.json            # Datos de referencia
├── *.md                 # Documentación
├── .github/
│   └── CONTRIBUTING.md  # Este archivo
└── .gitignore
```

## Preguntas

Si tienes preguntas:
1. Revisa la documentación existente
2. Mira los issues abiertos
3. Crea un issue describiendo tu pregunta

## Licencia

Al contribuir, aceptas que tu código se distribuya bajo la misma licencia que el proyecto.

¡Gracias por contribuir!
