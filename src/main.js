import * as THREE from 'three';

class Pong3D {
    constructor() {
        // Escena, cámara y renderizador
        this.scene = null;
        this.camera = null;
        this.renderer = null;

        // Esfera de juego
        this.gameSphere = null;

        // Referencia al contenedor
        this.container = document.getElementById('gameContainer');

        console.log('Iniciando Pong 3D...');
        this.init();
        this.animate();
    }

    init() {
        // 1. Crear la escena
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000033); // Fondo azul oscuro
        console.log('Escena creada');

        // 2. Crear la cámara (PerspectiveCamera)
        this.camera = new THREE.PerspectiveCamera(
            75, // FOV
            window.innerWidth / window.innerHeight, // Aspect ratio
            0.1, // Near
            1000 // Far
        );
        // Mover la cámara hacia atrás para poder ver la esfera completa
        this.camera.position.set(0, 0, 25); // Cámara a 25 unidades del centro
        this.camera.lookAt(0, 0, 0); // Apuntar hacia el centro donde está la esfera
        console.log('Cámara configurada en:', this.camera.position);

        // 3. Crear el renderizador
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);
        console.log('Renderizador creado y añadido al contenedor');

        // 4. Añadir fuentes de luz
        this.setupLights();

        // 5. Crear la esfera de juego
        this.createGameSphere();

        // 6. Manejar el redimensionamiento de la ventana
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }

    setupLights() {
        // Luz ambiental para iluminación general
        const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // Color gris claro, intensidad 1.5
        this.scene.add(ambientLight);

        // Luz puntual para dar más definición
        const pointLight = new THREE.PointLight(0xffffff, 1, 100);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        // Otra luz puntual desde el lado opuesto
        const pointLight2 = new THREE.PointLight(0xffffff, 0.5, 100);
        pointLight2.position.set(-5, -5, -5);
        this.scene.add(pointLight2);
    }

    createGameSphere() {
        // Geometría de la esfera
        const sphereGeometry = new THREE.SphereGeometry(10, 32, 32); // Radio 10, 32 segmentos

        // Material semi-transparente (transparente con un color azul claro)
        const sphereMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff, // Color cian
            transparent: true,
            opacity: 0.2,
            wireframe: false, // No mostrar solo las líneas
            side: THREE.DoubleSide // Renderizar ambos lados
        });

        // Alternativamente, podemos usar wireframe si lo preferimos
        // const sphereMaterial = new THREE.MeshBasicMaterial({
        //     color: 0x00ff00,
        //     wireframe: true,
        //     side: THREE.DoubleSide
        // });

        // Crear el mesh de la esfera
        this.gameSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        this.scene.add(this.gameSphere);

        // Opcional: Añadir un borde wireframe para mayor visibilidad
        const wireframeGeometry = new THREE.SphereGeometry(10.01, 32, 32); // Ligeramente más grande
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });

        const wireframeSphere = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
        this.gameSphere.add(wireframeSphere); // Añadir como hijo para que se mueva junto con la esfera

        console.log('Esfera de juego creada:', this.gameSphere);
        console.log('Inicialización completada exitosamente');
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        // Rotación sutil de la esfera para mejor visualización
        if (this.gameSphere) {
            this.gameSphere.rotation.y += 0.001;
            this.gameSphere.rotation.x += 0.0005;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Inicializar el juego cuando se carga la página
window.addEventListener('DOMContentLoaded', () => {
    new Pong3D();
});