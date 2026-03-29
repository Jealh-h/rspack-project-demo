import { useEffect, useRef } from 'react';
import * as THREE from 'three';
// import bgimg from '../../assets/f2895211e9354598d240380f8b387110.jpeg';

/** 创建场景 */
export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000);
  return scene;
}

/** 创建相机 */
export function createCamera() {
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camera.position.z = 5;
  return camera;
}

export function createRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  //   document.body.appendChild(renderer.domElement);
  return renderer;
}

export function createCube() {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
  const cube = new THREE.Mesh(geometry, material);
  return cube;
}

export function animate(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  cube: THREE.Mesh,
) {
  function render() {
    requestAnimationFrame(render);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
  }
  render();
}

const changeSceneBackground = (scene: THREE.Scene, color: number) => {
  scene.background = new THREE.Color(color);
};

export default () => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = createScene();
    const camera = createCamera();
    camera.position.z = 5;

    // 背景色
    // changeSceneBackground(scene, 0x0094ff);

    // 贴图
    const loader = new THREE.TextureLoader();
    loader.load(
      //   '../../assets/f2895211e9354598d240380f8b387110.jpeg',
      'https://q2.itc.cn/q_70/images01/20240730/08e4b65c5e9a4261bad3b740b63bb480.jpeg',
      (texture) => {
        scene.background = texture;
      },
    );

    const renderer = createRenderer();
    renderer.render(scene, camera);

    const cube = createCube();
    scene.add(cube);
    // 添加 cube 后还需要 render 一遍
    // renderer.render(scene, camera);
    animate(renderer, scene, camera, cube);
    document.body.appendChild(renderer.domElement);
    return () => {
      document.body.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={container} style={{ width: '100%', height: '100%' }}></div>;
};
