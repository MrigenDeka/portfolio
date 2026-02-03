
 // 1. SCENE SETUP
const scene = new THREE.Scene();
        
// Add a subtle fog to fade particles in the distance (Depth effect)
// Color matches background (#050505), density is 0.002
scene.fog = new THREE.FogExp2(0x050505, 0.002);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 200; // Move camera back to see the cloud

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio); // Sharpness on Retina screens
document.body.appendChild(renderer.domElement);

// 2. CREATE PARTICLES
// Geometry: Holds the position of every dot
const geometry = new THREE.BufferGeometry();
const particlesCount = 3000; // How many dots?

const posArray = new Float32Array(particlesCount * 3); // x, y, z for each

// Fill array with random positions
for(let i = 0; i < particlesCount * 3; i++) {
    // (Math.random() - 0.5) * 2000 gives a range roughly -1000 to 1000
    posArray[i] = (Math.random() - 0.5) * 1500; 
}

geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Material: How the dots look
const material = new THREE.PointsMaterial({
    size: 2,               // Size of dots
    color: 0x00ffff,       // Cyan/Teal color
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending // Makes overlapping dots glow
});

// Mesh: Combining geometry and material
const particlesMesh = new THREE.Points(geometry, material);
scene.add(particlesMesh);

// 3. MOUSE INTERACTION VARIABLES
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

// Event Listener for Mouse Movement
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
});

 // Resize handler (Responsive)
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 4. ANIMATION LOOP
const clock = new THREE.Clock();

const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Self-rotation (Always moving slightly)
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // Interactive Rotation (Mouse)
    // We use simple easing here: 
    // current_rotation += (target_rotation - current_rotation) * smoothness_factor
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    particlesMesh.rotation.y += 0.5 * (targetX - particlesMesh.rotation.y);
    particlesMesh.rotation.x += 0.5 * (targetY - particlesMesh.rotation.x);

    // Render
    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
}

tick();
