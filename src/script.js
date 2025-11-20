import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Helpers
 */
// Grid helper (size, divisions)
const gridHelper = new THREE.GridHelper(10, 10);
scene.add(gridHelper);

// Axes helper (size)
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 3;
camera.position.y = 3;
camera.position.z = 3;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Cube
 */
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
cube.position.y = 0.5; // Position cube so bottom is at y=0
scene.add(cube);

/**
 * Plane
 */
const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(5, 5),
  new THREE.MeshBasicMaterial({ color: 0x808080, side: THREE.DoubleSide })
);
plane.rotation.x = -Math.PI / 2; // Rotate to be horizontal
scene.add(plane);

/**
 * Sphere
 */
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 32, 32),
  new THREE.MeshBasicMaterial({ color: 0x0000ff })
);
sphere.position.y = 0.5; // Position sphere so bottom is at y=0
sphere.position.x = 1.5; // Offset to the side so it doesn't overlap with cube
scene.add(sphere);

/**
 * Cone
 */
const cone = new THREE.Mesh(
  new THREE.ConeGeometry(0.5, 1, 32),
  new THREE.MeshBasicMaterial({ color: 0xffff00 })
);
cone.position.x = 3;
cone.position.y = 0.5; // Position cone so bottom is at y=0
scene.add(cone);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const clock = new THREE.Clock();
let lastElapsedTime = 0;

renderer.setAnimationLoop(() => {
  const elapsedTime = clock.getElapsedTime();
  const deltaTime = elapsedTime - lastElapsedTime;
  lastElapsedTime = elapsedTime;

  // Animate cube
  cube.rotation.y = Math.sin(elapsedTime / 10);

  // Animate sphere in a circle
  const radius = 1.5;
  sphere.position.x = Math.cos(elapsedTime) * radius;
  sphere.position.z = Math.sin(elapsedTime) * radius;

  // Animate cone scale on y-axis (keep bottom locked at y=0)
  const coneScale = 1 + Math.sin(elapsedTime * 2) * 0.5;
  cone.scale.y = coneScale;
  cone.position.y = 0.5 * coneScale; // Adjust position to keep bottom at y=0

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);
});
