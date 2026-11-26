"use client";

import React, { useRef, useMemo, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

// Suppress known Three.js r187 Clock deprecation notice triggered internally by @react-three/fiber
if (typeof window !== "undefined") {
  const origWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("THREE.Clock: This module has been deprecated")
    ) {
      return;
    }
    origWarn.apply(console, args);
  };
}

/* ─── Colour palette ───────────────────────────────────────────── */
const ORANGE = "#F26A32";
const NEAR_BLACK = "#171717";
const WHITE = "#FFFFFF";

/* ─── Mouse reactive hook ──────────────────────────────────────── */
function useMouse() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return mouse;
}

/* ─── Orbiting ring ────────────────────────────────────────────── */
function OrbitRing({
  radius,
  tubeRadius,
  color,
  speed,
  tilt,
}: {
  radius: number;
  tubeRadius: number;
  color: string;
  speed: number;
  tilt: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    ref.current.rotation.z = clock.getElapsedTime() * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, tubeRadius, 16, 80]} />
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.6}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

/* ─── Floating particle ────────────────────────────────────────── */
function Particle({
  position,
  size,
  color,
  speed,
}: {
  position: [number, number, number];
  size: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase;
    ref.current.position.y = position[1] + Math.sin(t) * 0.15;
    ref.current.rotation.x = t * 0.4;
    ref.current.rotation.z = t * 0.3;
  });
  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[size, 0]} />
      <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
    </mesh>
  );
}

/* ─── Abstract 3D Head — the Machii entity ─────────────────────── */
function MachiiHead({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null!);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(({ clock }) => {
    // Smooth mouse follow
    targetRotation.current.x += (mouse.current.y * 0.4 - targetRotation.current.x) * 0.05;
    targetRotation.current.y += (mouse.current.x * 0.6 - targetRotation.current.y) * 0.05;
    groupRef.current.rotation.x = targetRotation.current.x;
    groupRef.current.rotation.y = targetRotation.current.y;
    // Subtle auto breathe
    const breathe = Math.sin(clock.getElapsedTime() * 0.8) * 0.015;
    groupRef.current.scale.setScalar(1 + breathe);
  });

  return (
    <group ref={groupRef}>
      {/* Core head — distorted sphere, white */}
      <mesh>
        <icosahedronGeometry args={[1.1, 4]} />
        <MeshDistortMaterial
          color={WHITE}
          distort={0.08}
          speed={1.5}
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>

      {/* Orange ring 1 — equatorial */}
      <OrbitRing radius={1.55} tubeRadius={0.045} color={ORANGE} speed={0.5} tilt={Math.PI / 2.2} />
      {/* Dark ring 2 — angled */}
      <OrbitRing radius={1.75} tubeRadius={0.03} color={NEAR_BLACK} speed={-0.3} tilt={Math.PI / 4} />
      {/* Thin white ring 3 — fast */}
      <OrbitRing radius={1.35} tubeRadius={0.02} color={WHITE} speed={0.9} tilt={0.1} />

      {/* Eye sockets — dark recessed discs */}
      <mesh position={[-0.32, 0.22, 0.98]}>
        <circleGeometry args={[0.16, 32]} />
        <meshStandardMaterial color={NEAR_BLACK} roughness={0.9} />
      </mesh>
      <mesh position={[0.32, 0.22, 0.98]}>
        <circleGeometry args={[0.16, 32]} />
        <meshStandardMaterial color={NEAR_BLACK} roughness={0.9} />
      </mesh>

      {/* Eye glows — orange point inside each eye */}
      <mesh position={[-0.32, 0.22, 1.02]}>
        <circleGeometry args={[0.07, 32]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={2} roughness={0} />
      </mesh>
      <mesh position={[0.32, 0.22, 1.02]}>
        <circleGeometry args={[0.07, 32]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={2} roughness={0} />
      </mesh>

      {/* Smirk — a slight arc disc */}
      <mesh position={[0, -0.2, 1.0]} rotation={[0, 0, 0.1]}>
        <torusGeometry args={[0.22, 0.03, 8, 20, Math.PI]} />
        <meshStandardMaterial color={NEAR_BLACK} roughness={0.9} />
      </mesh>

      {/* Floating particles around */}
      <Particle position={[-2.1, 0.8, 0.2]} size={0.08} color={ORANGE} speed={0.7} />
      <Particle position={[2.0, -0.6, 0.4]} size={0.06} color={ORANGE} speed={1.1} />
      <Particle position={[1.4, 1.5, -0.3]} size={0.05} color={NEAR_BLACK} speed={0.9} />
      <Particle position={[-1.8, -1.2, 0.1]} size={0.07} color={WHITE} speed={0.6} />
    </group>
  );
}

/* ─── Scene wrapper ────────────────────────────────────────────── */
function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-3, -2, -3]} intensity={0.4} color="#F26A32" />
      <pointLight position={[0, 0, 3]} intensity={0.8} color={ORANGE} distance={6} />

      {/* Float wrapper handles gentle bob */}
      <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.4}>
        <MachiiHead mouse={mouse} />
      </Float>
    </>
  );
}

/* ─── Static SVG fallback (no WebGL) ──────────────────────────── */
function StaticFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
        <circle cx="100" cy="100" r="70" fill="#F3F3F3" stroke="#E5E5E5" strokeWidth="2" />
        <circle cx="78" cy="90" r="10" fill="#171717" />
        <circle cx="122" cy="90" r="10" fill="#171717" />
        <circle cx="80" cy="88" r="4" fill="#F26A32" />
        <circle cx="124" cy="88" r="4" fill="#F26A32" />
        <path d="M82 118 Q100 128 118 118" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="100" r="70" stroke="#F26A32" strokeWidth="1.5" strokeDasharray="8 12" opacity="0.4" />
      </svg>
    </div>
  );
}

/* ─── WebGL capability check ────────────────────────────────────── */
function useWebGL() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const ctx =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(!!ctx);
    } catch {
      setSupported(false);
    }
  }, []);
  return supported;
}

/* ─── Exported component ────────────────────────────────────────── */
export function Machii3D({ className = "" }: { className?: string }) {
  const mouse = useMouse();
  const webgl = useWebGL();

  return (
    <div className={`relative select-none ${className}`} style={{ width: "100%", height: "420px" }}>
      {webgl === false ? (
        <StaticFallback />
      ) : webgl === true ? (
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <Scene mouse={mouse} />
          </Suspense>
        </Canvas>
      ) : null /* still detecting */ }

      {/* Witty label underneath */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#E5E5E5] text-[11px] font-semibold text-[#171717] font-sora shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32] animate-pulse" />
          Machii · Head of Vibes & No-Nonsense
        </span>
      </div>
    </div>
  );
}
