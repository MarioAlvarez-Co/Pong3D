# Pong 3D - Campo de Juego

Este proyecto implementa la primera historia de usuario para el juego Pong 3D: **Creación de la Esfera de Juego**.

## Historia de Usuario 1: El Campo de Juego

**Título:** Creación de la Esfera de Juego

**Como jugador,** quiero ver una esfera transparente que actúe como el campo de juego, para entender los límites del espacio 3D donde me moveré.

### Criterios de Aceptación ✅

- ✅ **Dado que el juego se carga, cuando abro la página en el navegador, entonces debo ver una esfera renderizada en el centro de la pantalla.**
- ✅ **Dado que la esfera existe, cuando se renderiza, entonces su material debe ser semi-transparente o de tipo wireframe (solo las líneas), permitiéndome ver a través de sus paredes.**
- ✅ **Dado que la cámara se inicializa, cuando la escena aparece, entonces la posición de la cámara debe estar en el centro de la esfera (coordenadas 0, 0, 0).**
- ✅ **Dado que la escena es 3D, cuando se renderiza, entonces debe haber al menos una fuente de luz ambiental para que los objetos interiores sean visibles.**

### Características Implementadas

1. **Escena 3D completa** con Three.js
2. **Esfera semi-transparente** con material cian (20% de opacidad)
3. **Borde wireframe** para mejor visibilidad de los límites
4. **Cámara en el centro** (0, 0, 0)
5. **Sistema de iluminación** ambiental y puntual
6. **Renderizado responsivo** que se adapta al tamaño de la ventana
7. **Animación sutil** de la esfera para mejor visualización

## Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- NPM

### Instalación
```bash
# Instalar dependencias
npm install
```

### Ejecutar el Proyecto
```bash
# Modo desarrollo (abre automáticamente en http://localhost:3000)
npm run dev
```

### Construir para Producción
```bash
# Construir el proyecto
npm run build

# Previsualizar la construcción
npm run preview
```

## Estructura del Proyecto

```
Pong3D/
├── index.html          # Archivo HTML principal
├── src/
│   └── main.js        # Lógica principal del juego con Three.js
├── package.json       # Configuración de dependencias
├── vite.config.js     # Configuración de Vite
└── README.md          # Esta documentación
```

## Tecnologías Utilizadas

- **Three.js**: Biblioteca para gráficos 3D en el navegador
- **Vite**: Herramienta de construcción y desarrollo rápido
- **WebGL**: Renderizado de gráficos 3D a través del navegador

## Próximos Pasos

Esta implementación establece las bases para las siguientes historias de usuario:
- Movimiento de la cámara dentro de la esfera
- Implementación de las paletas (jugadores)
- Física de la pelota
- Sistema de puntuación
- Controles de usuario

## Notas Técnicas

- La esfera tiene un radio de 10 unidades
- El material es semi-transparente con borde wireframe para máxima visibilidad
- La cámara está configurada con un FOV de 75 grados
- Se incluyen múltiples fuentes de luz para una mejor visualización