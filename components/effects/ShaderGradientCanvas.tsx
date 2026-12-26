"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { TOKENS } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uColorCream;
  uniform vec3 uColorPeach;
  uniform vec3 uColorOrange;
  uniform vec3 uColorAmber;
  uniform vec3 uColorTeal;

  // Smooth value noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 m = (uMouse - 0.5) * 0.16;

    float t = uTime * 0.16;
    float n1 = snoise(p * 1.35 + vec2(t, -t * 0.7) + m);
    float n2 = snoise(p * 2.1 - vec2(t * 0.6, t * 0.9) - m * 0.8);
    float swirl = snoise(p * 1.1 + vec2(n1, n2) * 0.45 + t * 0.35);

    vec3 col = uColorCream;

    // Warm peach silk ribbon
    float peachMask = smoothstep(-0.35, 0.72, swirl + (1.0 - uv.y) * 0.25);
    col = mix(col, uColorPeach, peachMask * 0.42);

    // Solar orange upper-right bloom
    float distOrange = length(uv - vec2(0.84 + m.x * 0.4, 0.80 + m.y * 0.35));
    float orangeBloom = smoothstep(0.75, 0.02, distOrange + n1 * 0.14);
    col = mix(col, uColorOrange, orangeBloom * 0.24);

    // Honey amber drift center
    float distAmber = length(uv - vec2(0.55 + sin(t) * 0.08, 0.48 + cos(t * 0.8) * 0.07));
    float amberBloom = smoothstep(0.65, 0.05, distAmber + n2 * 0.16);
    col = mix(col, uColorAmber, amberBloom * 0.22);

    // Whisper deep-teal accent lower-left
    float distTeal = length(uv - vec2(0.14 - m.x * 0.3, 0.22));
    float tealBloom = smoothstep(0.62, 0.02, distTeal + n1 * 0.12);
    col = mix(col, uColorTeal, tealBloom * 0.20);

    // Soft cream vignette fade along edges so section transitions stay seamless
    float edgeFade = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.82, uv.y);
    col = mix(uColorCream, col, 0.35 + edgeFade * 0.65);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Self-contained ShaderGradient / UnicornStudio-style GLSL liquid mesh
 * crafted in warm cream, apricot, orange, amber, and whisper-teal.
 */
export function ShaderGradientCanvas({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: {
        value: new THREE.Vector2(host.clientWidth || 1, host.clientHeight || 1),
      },
      uColorCream: { value: new THREE.Color(TOKENS.color.canvas) },
      uColorPeach: { value: new THREE.Color(TOKENS.color.peach) },
      uColorOrange: { value: new THREE.Color(TOKENS.color.primary) },
      uColorAmber: { value: new THREE.Color(TOKENS.color.amberSoft) },
      uColorTeal: { value: new THREE.Color(TOKENS.color.tealSoft) },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    let rafId = 0;
    let inView = true;
    const clock = new THREE.Clock();
    const targetMouse = new THREE.Vector2(0.5, 0.5);

    const onResize = () => {
      if (!renderer || !host) return;
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView || !renderer) return;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.04);
      renderer.render(scene, camera);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none bg-solar-glow bg-canvas", className)}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    />
  );
}
