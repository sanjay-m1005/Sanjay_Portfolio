import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SKILLS } from "../data/portfolio";

function createLabelTexture(text, accentColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 84;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Pill background
  const x = 14;
  const y = 12;
  const w = canvas.width - 28;
  const h = canvas.height - 24;
  const r = 30;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  ctx.fillStyle = "rgba(38, 8, 10, 0.88)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentColor;
  ctx.stroke();

  ctx.font = '700 22px "Space Grotesk", "Inter", sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function SkillsSphere3D({ isMobile }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = isMobile ? 9.4 : 8.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle inner wireframe orb
    const wireGeo = new THREE.IcosahedronGeometry(2.45, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireOrb = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireOrb);

    // Core glow sphere
    const coreGeo = new THREE.SphereGeometry(0.9, 24, 24);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.22,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const radius = 3.05;
    const sprites = [];
    const textures = [];
    const total = SKILLS.length;

    SKILLS.forEach((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const tex = createLabelTexture(skill.name, skill.color);
      textures.push(tex);

      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(x, y, z);
      sprite.scale.set(isMobile ? 2.0 : 2.15, isMobile ? 0.52 : 0.56, 1);
      group.add(sprite);
      sprites.push(sprite);
    });

    // Drag controls
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.0022;
    let velY = 0.0045;

    const onDown = (e) => {
      dragging = true;
      const point = e.touches ? e.touches[0] : e;
      prevX = point.clientX;
      prevY = point.clientY;
    };

    const onMove = (e) => {
      if (!dragging) return;
      const point = e.touches ? e.touches[0] : e;
      const dx = point.clientX - prevX;
      const dy = point.clientY - prevY;
      velY = dx * 0.0045;
      velX = dy * 0.0045;
      group.rotation.y += velY;
      group.rotation.x += velX;
      prevX = point.clientX;
      prevY = point.clientY;
    };

    const onUp = () => {
      dragging = false;
    };

    const el = renderer.domElement;
    el.style.cursor = "grab";
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    el.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);

    let rafId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!dragging) {
        group.rotation.y += velY;
        group.rotation.x += velX;
        velX = THREE.MathUtils.lerp(velX, 0.0014, 0.03);
        velY = THREE.MathUtils.lerp(velY, 0.0042, 0.03);
      }

      // Depth-based opacity fading for front vs back tags
      for (const sprite of sprites) {
        sprite.getWorldPosition(tempVec);
        const depth = THREE.MathUtils.clamp((tempVec.z + radius) / (radius * 2), 0.25, 1);
        sprite.material.opacity = depth;
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      el.removeEventListener("touchstart", onDown);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      textures.forEach((t) => t.dispose());
      sprites.forEach((s) => s.material.dispose());
      wireGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isMobile]);

  return <div ref={containerRef} className="h-full w-full active:cursor-grabbing" />;
}
