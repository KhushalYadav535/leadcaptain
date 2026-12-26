"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { TOKENS } from "@/lib/tokens";

interface RigProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scrollRatio: React.MutableRefObject<number>;
}

/**
 * Gallery-grade sculptural centerpiece: a matte ceramic-alabaster torus knot
 * interlaced with a warm brushed-terracotta ring hovering calmly in diffused light.
 * Zero cartoon UI blocks or glowing spheres.
 */
function ArchitecturalSculpture({ pointer, scrollRatio }: RigProps) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const cream = useMemo(() => new THREE.Color(TOKENS.color.canvas), []);
  const stone = useMemo(() => new THREE.Color(TOKENS.color.surfaceSand), []);
  const terracotta = useMemo(() => new THREE.Color(TOKENS.color.primary), []);
  const teal = useMemo(() => new THREE.Color(TOKENS.color.teal), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.09 + t * 0.08;
      const targetRotX = -pointer.current.y * 0.07 + scrollRatio.current * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 2.5
      );
    }

    if (knotRef.current) {
      knotRef.current.position.y = Math.sin(t * 0.65) * 0.07;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.08, 0]}>
      {/* Central matte porcelain torus knot */}
      <mesh ref={knotRef} scale={0.78}>
        <torusKnotGeometry args={[1.05, 0.28, 160, 28, 2, 3]} />
        <meshPhysicalMaterial
          color={cream}
          roughness={0.34}
          metalness={0.02}
          clearcoat={0.28}
          clearcoatRoughness={0.42}
        />
      </mesh>

      {/* Precision terracotta brushed accent ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.35, 0]}>
        <torusGeometry args={[1.72, 0.026, 20, 128]} />
        <meshPhysicalMaterial
          color={terracotta}
          roughness={0.28}
          metalness={0.35}
        />
      </mesh>

      {/* Fine deep-teal secondary meridian arc */}
      <mesh rotation={[-0.75, 0.45, 0.2]}>
        <torusGeometry args={[1.48, 0.015, 16, 120, Math.PI * 1.4]} />
        <meshStandardMaterial color={teal} roughness={0.35} metalness={0.25} />
      </mesh>

      {/* Grounded matte limestone plinth disc */}
      <mesh position={[0, -1.48, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.32, 0.12, 64]} />
        <meshStandardMaterial color={stone} roughness={0.85} metalness={0} />
      </mesh>
    </group>
  );
}

/**
 * Calm React Three Fiber sculptural canvas with diffused warm studio light
 * and soft grounded ContactShadows.
 */
export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollRatio = useRef(0);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointer.current = { x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) };
    };

    const onScroll = () => {
      scrollRatio.current = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.25, 5.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.85} color={TOKENS.color.canvas} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.5}
          color={TOKENS.color.surface}
        />
        <directionalLight
          position={[-4, 2, -2]}
          intensity={0.55}
          color={TOKENS.color.peach}
        />

        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={2}
            color={TOKENS.color.surface}
            scale={[10, 6, 1]}
            position={[0, 6, 2]}
            rotation={[Math.PI / 2.2, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={1.4}
            color={TOKENS.color.peach}
            scale={5}
            position={[5, 1, 2]}
            rotation={[0, -Math.PI / 3, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.8}
            color={TOKENS.color.tealSoft}
            scale={[6, 4, 1]}
            position={[-5, 0, 1]}
            rotation={[0, Math.PI / 3, 0]}
          />
        </Environment>

        <ArchitecturalSculpture pointer={pointer} scrollRatio={scrollRatio} />

        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.22}
          scale={6}
          blur={2.4}
          far={3}
          color={TOKENS.color.ink}
        />
      </Canvas>
    </div>
  );
}
