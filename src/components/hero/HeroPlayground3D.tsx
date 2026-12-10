"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroPlayground3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    const shapes: { mesh: THREE.Mesh; baseY: number; speed: number; rotSpeed: number }[] = [];

    const addShape = (
      geometry: THREE.BufferGeometry,
      color: number,
      x: number,
      y: number,
      z: number,
      speed: number
    ) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness: 0.08,
      });
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      shapes.push({ mesh, baseY: y, speed, rotSpeed: speed * 0.6 });
    };

    addShape(new THREE.TorusGeometry(0.75, 0.28, 18, 40), 0x7554e8, -1.3, 1.0, 0, 0.9);
    addShape(new THREE.OctahedronGeometry(0.65, 0), 0xc9ef72, 1.4, 1.1, -0.4, 1.1);
    addShape(new THREE.IcosahedronGeometry(0.55, 0), 0xff8057, 1.2, -1.1, 0.2, 0.8);
    addShape(new THREE.SphereGeometry(0.45, 24, 24), 0x8cddf5, -1.4, -1.0, 0.3, 1.0);
    addShape(new THREE.TorusKnotGeometry(0.42, 0.14, 64, 12), 0xffc6d9, 0.05, 0.05, -0.6, 0.7);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      shapes.forEach((item, idx) => {
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + idx) * 0.22;
        item.mesh.rotation.x += 0.006 * item.rotSpeed;
        item.mesh.rotation.y += 0.009 * item.rotSpeed;
      });

      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (-mouseY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      shapes.forEach((s) => {
        s.mesh.geometry.dispose();
        if (Array.isArray(s.mesh.material)) {
          s.mesh.material.forEach((m) => m.dispose());
        } else {
          s.mesh.material.dispose();
        }
      });
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
