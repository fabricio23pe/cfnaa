// --- CONFIGURACIÓN GENERAL Y FLUJO DE PANTALLAS ---
const backgroundMusic = document.getElementById('background-music');

// Iniciar música, interactividad y la lluvia de corazones global al abrir la primera carta
document.getElementById('open-card').addEventListener('click', function() {
    this.classList.add('open');
    
    // Reproducir música
    backgroundMusic.volume = 0.5;
    backgroundMusic.play().catch(error => {
        console.log("Reproducción automática bloqueada por el navegador:", error);
    });

    // ACTIVAR LA LLUVIA DE CORAZONES GLOBAL EN TODA LA PÁGINA
    startGlobalHeartRain();

    setTimeout(() => {
        document.getElementById('start-screen').classList.add('hidden');
        startCountdown();
    }, 500);
});

// Lluvia de corazones global que corre constantemente de fondo
function startGlobalHeartRain() {
    setInterval(() => {
        let heart = document.createElement('div');
        heart.classList.add('falling-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}

// Conteo Regresivo
function startCountdown() {
    const countdownScreen = document.getElementById('countdown-screen');
    const countdownNumber = document.getElementById('countdown-number');
    countdownScreen.classList.remove('hidden');

    let count = 3;
    countdownNumber.textContent = count;

    let timer = setInterval(() => {
        count--;
        if (count > 0) {
            countdownNumber.textContent = count;
        } else if (count === 0) {
            countdownNumber.textContent = "¡Sorpresa!";
        } else {
            clearInterval(timer);
            countdownScreen.classList.add('hidden');
            startMainScreen();
        }
    }, 1000);
}

// Pantalla de Palabras Grandes
function startMainScreen() {
    const mainScreen = document.getElementById('main-screen');
    const animatedTitle = document.getElementById('animated-title');
    mainScreen.classList.remove('hidden');

    const text = "¡Feliz Cumpleaños!";
    animatedTitle.textContent = "";
    let i = 0;

    let typing = setInterval(() => {
        if (i < text.length) {
            animatedTitle.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            setTimeout(() => {
                mainScreen.classList.add('hidden');
                startFinalScreen();
            }, 1800);
        }
    }, 120);
}

// Pantalla del Gatito
function startFinalScreen() {
    const finalScreen = document.getElementById('final-screen');
    finalScreen.classList.remove('hidden');
    createStars();

    setTimeout(() => {
        finalScreen.classList.add('hidden');
        startGalleryScreen();
    }, 5000);
}

// Generador de Estrellas para Fondos
function createStars() {
    const starsContainer = document.getElementById('stars-background');
    if (!starsContainer) return;
    starsContainer.innerHTML = "";
    for (let i = 0; i < 50; i++) {
        let star = document.createElement('div');
        star.classList.add('star');
        star.style.top = Math.random() * 100 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.width = (Math.random() * 3 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        starsContainer.appendChild(star);
    }
}

// --- PANTALLA 4: ÁLBUM DE FOTOS DOBLES ---
function startGalleryScreen() {
    const galleryScreen = document.getElementById('gallery-screen');
    galleryScreen.classList.remove('hidden');
    
    const galleryStars = document.getElementById('gallery-stars');
    if (galleryStars) {
        galleryStars.innerHTML = "";
        for (let i = 0; i < 40; i++) {
            let star = document.createElement('div');
            star.classList.add('star');
            star.style.top = Math.random() * 100 + '%';
            star.style.left = Math.random() * 100 + '%';
            star.style.width = (Math.random() * 2 + 1) + 'px';
            star.style.height = star.style.width;
            galleryStars.appendChild(star);
        }
    }

    let currentPage = 0;
    const pages = document.querySelectorAll('.book-page');
    const pageIndicator = document.getElementById('pageIndicator');
    const bookContainer = document.getElementById('bookContainer');

    bookContainer.onclick = function() {
        pages[currentPage].classList.remove('active');
        pages[currentPage].classList.add('flipped');
        currentPage++;

        if (currentPage < pages.length) {
            pages[currentPage].classList.add('active');
            pageIndicator.textContent = `Página ${currentPage + 1} de ${pages.length} 📖`;
        } else {
            setTimeout(() => {
                galleryScreen.classList.add('hidden');
                startHeartGalleryScreen();
            }, 600);
        }
    };
}

// --- PANTALLA 5: CORAZÓN TUPIDO DE FOTOS ---
function startHeartGalleryScreen() {
    const heartGalleryScreen = document.getElementById('heart-gallery-screen');
    heartGalleryScreen.classList.remove('hidden');

    const heartStars = document.getElementById('heart-stars');
    if (heartStars) {
        heartStars.innerHTML = "";
        for (let i = 0; i < 40; i++) {
            let star = document.createElement('div');
            star.classList.add('star');
            star.style.top = Math.random() * 100 + '%';
            star.style.left = Math.random() * 100 + '%';
            star.style.width = (Math.random() * 2 + 1) + 'px';
            star.style.height = star.style.width;
            heartStars.appendChild(star);
        }
    }

    setTimeout(() => {
        heartGalleryScreen.classList.add('hidden');
        startGalaxyScreen();
    }, 5500);
}

// --- PANTALLA 6: GALAXIA 3D CON THREE.JS ---
function startGalaxyScreen() {
    const galaxyScreen = document.getElementById('galaxy-screen');
    galaxyScreen.classList.remove('hidden');

    const canvas = document.getElementById('galaxy-canvas');
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 35;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesCount = 6000;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    const colorInside = new THREE.Color('#ff2a85');
    const colorOutside = new THREE.Color('#ff69b4');
    const colorLetter = new THREE.Color('#ffffff');

    // Plantilla de la letra J
    const letterCanvas = document.createElement('canvas');
    letterCanvas.width = 200;
    letterCanvas.height = 200;
    const lCtx = letterCanvas.getContext('2d');
    
    lCtx.fillStyle = '#000000';
    lCtx.fillRect(0, 0, 200, 200);
    
    lCtx.fillStyle = '#ffffff';
    lCtx.font = '900 120px Arial, sans-serif';
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.fillText('J', 100, 100);

    const imgData = lCtx.getImageData(0, 0, 200, 200).data;
    const letterPoints = [];

    for (let y = 0; y < 200; y += 2) {
        for (let x = 0; x < 200; x += 2) {
            const index = (y * 200 + x) * 4;
            if (imgData[index] > 128) {
                letterPoints.push({
                    x: (x - 100) * 0.10,
                    y: -(y - 100) * 0.10
                });
            }
        }
    }

    const letterParticlesCount = Math.floor(particlesCount * 0.35);

    for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;

        if (i >= letterParticlesCount || letterPoints.length === 0) {
            const t = Math.random() * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
            const z = (Math.random() - 0.5) * 8;

            positions[i3]     = x * 0.9 + (Math.random() - 0.5) * 2;
            positions[i3 + 1] = y * 0.9 + (Math.random() - 0.5) * 2;
            positions[i3 + 2] = z + (Math.random() - 0.5) * 2;

            const mixedColor = colorInside.clone();
            mixedColor.lerp(colorOutside, Math.random());
            colors[i3]     = mixedColor.r;
            colors[i3 + 1] = mixedColor.g;
            colors[i3 + 2] = mixedColor.b;
        } else {
            const randomPoint = letterPoints[Math.floor(Math.random() * letterPoints.length)];
            
            positions[i3]     = randomPoint.x + (Math.random() - 0.5) * 0.2;
            positions[i3 + 1] = randomPoint.y + (Math.random() - 0.5) * 0.2;
            positions[i3 + 2] = (Math.random() - 0.5) * 1.0;

            colors[i3]     = colorLetter.r;
            colors[i3 + 1] = colorLetter.g;
            colors[i3 + 2] = colorLetter.b;
        }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTexture = createHeartParticleTexture();
    const material = new THREE.PointsMaterial({
        size: 0.9,
        sizeAttenuation: true,
        vertexColors: true,
        map: particleTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const galaxyPoints = new THREE.Points(geometry, material);
    scene.add(galaxyPoints);

    // Fotos flotantes
    const photoElements = document.querySelectorAll('#galaxy-screen .planet-photo');
    const photoMeshes = [];
    const textureLoader = new THREE.TextureLoader();

    photoElements.forEach((imgElem, index) => {
        textureLoader.load(imgElem.src, (texture) => {
            const photoGeo = new THREE.PlaneGeometry(3.5, 4.5);
            const photoMat = new THREE.MeshBasicMaterial({ 
                map: texture, 
                side: THREE.DoubleSide,
                transparent: true 
            });
            const mesh = new THREE.Mesh(photoGeo, photoMat);

            const angle = (index / photoElements.length) * Math.PI * 2;
            const radius = 12;
            mesh.position.x = Math.cos(angle) * radius;
            mesh.position.z = Math.sin(angle) * radius;
            mesh.position.y = (Math.random() - 0.5) * 6;

            scene.add(mesh);
            photoMeshes.push({ mesh, angle, speed: 0.005 + index * 0.001 });
        });
    });

    function createHeartParticleTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255,255,255,1)');
        gradient.addColorStop(0.5, 'rgba(255,42,133,0.8)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
        
        return new THREE.CanvasTexture(canvas);
    }

    let animationFrameId;
    let startTime = Date.now();

    function animate() {
        animationFrameId = requestAnimationFrame(animate);
        let elapsed = Date.now() - startTime;

        galaxyPoints.rotation.y += 0.0025;

        const positionsAttribute = galaxyPoints.geometry.attributes.position;
        for (let i = 0; i < letterParticlesCount; i++) {
            const i3 = i * 3;
            let ox = positionsAttribute.array[i3];
            let oy = positionsAttribute.array[i3 + 1];
            let pulse = 1 + Math.sin(elapsed * 0.004) * 0.03;

            positionsAttribute.array[i3] = ox * pulse;
            positionsAttribute.array[i3 + 1] = oy * pulse;
        }
        positionsAttribute.needsUpdate = true;

        photoMeshes.forEach(item => {
            item.angle += item.speed;
            const radius = 12;
            item.mesh.position.x = Math.cos(item.angle) * radius;
            item.mesh.position.z = Math.sin(item.angle) * radius;
            item.mesh.rotation.y = -item.angle;
        });

        renderer.render(scene, camera);
    }
    animate();

    // --- NUEVO: BOTÓN DE CORAZÓN PARA ABRIR CARTA SECRETA / FINAL ---
    const heartBtn = document.getElementById('heart-btn') || document.getElementById('replay-btn');
    const secretLetterModal = document.getElementById('secret-letter-modal'); // Asegúrate de tener este elemento en tu HTML

    if (heartBtn) {
        heartBtn.onclick = function() {
            // Si tienes un modal o contenedor de carta adicional, lo muestras aquí:
            if (secretLetterModal) {
                secretLetterModal.classList.remove('hidden');
            } else {
                // Alternativa por si quieres abrir una alerta o reiniciar abriendo otra sección
                alert("❤️ ¡Te amo muchísimo, gracias por tanto!");
            }
        };
    }

    window.addEventListener('resize', onWindowResize);
    function onWindowResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
}


// Lógica para abrir y cerrar la carta flotante final
const heartBtn = document.getElementById('heart-btn');
const letterModal = document.getElementById('floating-letter-modal');
const closeLetterBtn = document.getElementById('close-letter-btn');

if (heartBtn && letterModal) {
    heartBtn.addEventListener('click', () => {
        letterModal.classList.remove('hidden');
    });

    closeLetterBtn.addEventListener('click', () => {
        letterModal.classList.add('hidden');
    });

    // Opcional: cerrar si hace clic fuera de la cartita
    letterModal.addEventListener('click', (e) => {
        if (e.target === letterModal) {
            letterModal.classList.add('hidden');
        }
    });
}