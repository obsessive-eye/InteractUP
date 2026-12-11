"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function IntroUniverseCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Lightweight mobile guard & reduced-motion guard
    if (window.innerWidth < 640) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 8;

    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);

    const topSpot = new THREE.DirectionalLight(0xcbBEFF, 1.8);
    topSpot.position.set(0, 8, 4);
    scene.add(topSpot);

    // Subtle luminous floating particles in InteractUp's palette
    const palette = [0x7554e8, 0xc9ef72, 0x8cddf5, 0xff8057, 0xffc6d9];
    const particles: {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      speed: number;
      phase: number;
    }[] = [];

    const sphereGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const materials = palette.map(
      (color) =>
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.35,
          roughness: 0.3,
        })
    );

    for (let i = 0; i < 24; i++) {
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const x = ((i % 6) - 2.5) * 2.4 + (Math.sin(i * 3.1) * 0.7);
      const y = (Math.floor(i / 6) - 1.5) * 2.1 + (Math.cos(i * 2.3) * 0.6);
      const z = -1 - (i % 5) * 1.1;
      const scale = 0.55 + (i % 4) * 0.25;
      mesh.position.set(x, y, z);
      mesh.scale.setScalar(scale);
      scene.add(mesh);
      particles.push({
        mesh,
        baseX: x,
        baseY: y,
        speed: 0.5 + (i % 4) * 0.2,
        phase: i * 0.7,
      });
    }

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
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

      // Gentle camera drift mimicking cinematic space glide
      camera.position.x = Math.sin(t * 0.45) * 0.55;
      camera.position.y = Math.cos(t * 0.35) * 0.25;
      camera.position.z = Math.max(5.8, 8 - t * 0.32);
      camera.lookAt(0, 0, 0);

      particles.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(t * p.speed + p.phase) * 0.32;
        p.mesh.position.x = p.baseX + Math.cos(t * p.speed * 0.7 + p.phase) * 0.2;
      });

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      sphereGeo.dispose();
      materials.forEach((m) => m.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
