import { useEffect, useRef } from "react";
import * as THREE from "three";
import { PROFILE } from "../data/portfolio";

function createFaceTexture(letter) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, "rgba(220, 38, 38, 0.38)");
  grad.addColorStop(0.5, "rgba(38, 8, 10, 0.85)");
  grad.addColorStop(1, "rgba(249, 115, 22, 0.38)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(251, 146, 60, 0.88)";
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);

  ctx.font = '800 132px "Space Grotesk", sans-serif';
  const textGrad = ctx.createLinearGradient(60, 60, 196, 196);
  textGrad.addColorStop(0, "#FFFFFF");
  textGrad.addColorStop(1, "#FDBA74");
  ctx.fillStyle = textGrad;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(letter, 128, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function ContactObject3D({ isMobile }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = isMobile ? 6.2 : 5.6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const faceTex = createFaceTexture(PROFILE.initial);
    const cubeGeo = new THREE.BoxGeometry(2.05, 2.05, 2.05);
    const cubeMat = new THREE.MeshBasicMaterial({
      map: faceTex,
      transparent: true,
      opacity: 0.94,
    });
    const cube = new THREE.Mesh(cubeGeo, cubeMat);
    group.add(cube);

    const edgeGeo = new THREE.EdgesGeometry(cubeGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xfdba74,
      transparent: true,
      opacity: 0.9,
    });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    cube.add(edges);

    const ringGeo = new THREE.TorusGeometry(2.05, 0.028, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.72,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    group.add(ring);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      cube.rotation.x = t * 0.36;
      cube.rotation.y = t * 0.52;
      ring.rotation.z = -t * 0.35;
      ring.rotation.y = Math.sin(t * 0.5) * 0.35;
      group.position.y = Math.sin(t * 1.1) * 0.14;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      faceTex.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isMobile]);

  return <div ref={containerRef} className="h-full w-full" />;
}
