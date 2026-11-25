"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function Hero3DCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    // Check WebGL availability
    const checkWebGL = () => {
      try {
        const canvas = document.createElement("canvas");
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
        );
      } catch {
        return false;
      }
    };

    if (!checkWebGL()) {
      setWebGLSupported(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 4.8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.appendChild(renderer.domElement);

    // Group for subtle rotation and mouse inertia
    const group = new THREE.Group();
    scene.add(group);

    // Geometry: Elegant Torus Knot - tactile, sculptural, creative
    const geometry = new THREE.TorusKnotGeometry(1.05, 0.32, 140, 24, 2, 3);
    
    // BrandMachii warm orange material with subtle metallic sheen
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#F26A32"),
      roughness: 0.22,
      metalness: 0.15,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      reflectivity: 0.8,
    });

    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    // Subtle wireframe halo representing technical precision
    const wireGeo = new THREE.IcosahedronGeometry(1.85, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#171717"),
      wireframe: true,
      transparent: true,
      opacity: 0.04,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffece5, 1.2);
    fillLight.position.set(-4, -2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf26a32, 1.8);
    rimLight.position.set(0, -4, 3);
    scene.add(rimLight);

    // Mouse tracking coordinates with smooth spring dampening
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      targetX = (x / rect.width) * 1.2;
      targetY = (y / rect.height) * 1.2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (!prefersReducedMotion) {
        // Continuous organic rotation
        mesh.rotation.x += delta * 0.35;
        mesh.rotation.y += delta * 0.45;
        wireMesh.rotation.y -= delta * 0.12;
      }

      // Smooth mouse follow inertia
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      group.rotation.y = mouseX * 0.6;
      group.rotation.x = -mouseY * 0.6;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      geometry.dispose();
      material.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] flex items-center justify-center">
      {/* 3D Canvas Mount */}
      {webGLSupported ? (
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D BrandMachii creative sculpture"
        />
      ) : (
        /* Static WebGL Fallback */
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#F26A32]/20 animate-ping opacity-40" />
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#F26A32] to-[#171717] flex items-center justify-center shadow-xl">
            <span className="text-white font-extrabold text-2xl font-sora">
              MACHII
            </span>
          </div>
        </div>
      )}

      {/* Subtle Interactive Badge */}
      <div className="absolute bottom-2 right-4 sm:right-8 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E5E5E5] text-[11px] text-[#737373] flex items-center gap-2 pointer-events-none shadow-sm">
        <span className="w-2 h-2 rounded-full bg-[#F26A32] animate-pulse" />
        Interactive 3D • Move cursor to explore
      </div>
    </div>
  );
}
