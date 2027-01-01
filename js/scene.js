import { mideTechos } from './techos.js';
import { Mesher } from './mesher.js';
// Monta renderer, isla, vegetación y vida ambiental.
import * as THREE from '../vendor/three.module.min.js';
import * as T from './terrain.js';
import { Sky } from './sky.js';
import { makeMaterials, buildWorld } from './world.js';
import { buildPlants } from './plants.js';
import { Colliders } from './colliders.js';

export const wait = () => new Promise((r) => setTimeout(r, 16));
export async function createScene(canvas, quality, progress = () => {}) {
  Mesher.basto = quality < 1; // en calidad baja, los cantos del exterior van vivos: un tercio menos de triángulos. Los interiores se levantan después y los llevan siempre
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = quality > 0; renderer.shadowMap.type = quality > 1 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, 0.15, 1600);
  progress(0.1, 'Levantando la montaña…'); await wait(); T.buildTerrainData();
  progress(0.3, 'Construyendo el pueblo…'); await wait();
  const mats = makeMaterials(), col = new Colliders(), world = buildWorld(scene, mats, col); T.buildTextures(); mideTechos(renderer, scene, quality);
  progress(0.55, 'Extendiendo los senderos…'); await wait(); scene.add(T.terrainMesh());
  progress(0.7, 'Plantando el bosque…'); await wait(); const plants = buildPlants(scene, mats, mats.grad, quality, world.blocked, col);
  const sky = new Sky(scene, quality);
  progress(0.85, 'Despertando a los vecinos…'); await wait();
  Mesher.basto = false;
  return { renderer, scene, camera, sky, world, plants, col, mats };
}
