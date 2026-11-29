"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * WebGL particle scene behind the hero.
 * The same particles hold three arrangements and blend between them as `progress` goes 0 → 1:
 *   a loose cloud (the idea) → a sphere (the plan) → stacked planes (the built product).
 * three.js is loaded on demand, so it never blocks first paint. If WebGL is unavailable
 * the canvas stays empty and the CSS background behind it shows instead.
 */
export function HeroScene({ progress }: { progress: RefObject<number> }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let dispose = () => {};
    let cancelled = false;

    import("three").then((THREE) => {
      if (cancelled) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 768;
      const COUNT = small ? 5200 : 11000;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

      // Three target arrangements for every particle
      const cloud = new Float32Array(COUNT * 3);
      const sphere = new Float32Array(COUNT * 3);
      const stack = new Float32Array(COUNT * 3);
      const rand = new Float32Array(COUNT);
      const LAYERS = 4;
      const side = Math.ceil(Math.sqrt(COUNT / LAYERS));
      const golden = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < COUNT; i++) {
        const r = 2.2 + Math.cbrt(Math.random()) * 4.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        cloud[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.5;
        cloud[i * 3 + 1] = r * Math.cos(phi) * 0.62;
        cloud[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        const y = 1 - (i / (COUNT - 1)) * 2;
        const ring = Math.sqrt(1 - y * y);
        sphere[i * 3] = Math.cos(golden * i) * ring * 1.75;
        sphere[i * 3 + 1] = y * 1.75;
        sphere[i * 3 + 2] = Math.sin(golden * i) * ring * 1.75;

        const layer = i % LAYERS;
        const k = Math.floor(i / LAYERS);
        stack[i * 3] = ((k % side) / (side - 1) - 0.5) * 2.7;
        stack[i * 3 + 1] = (layer - (LAYERS - 1) / 2) * 0.8;
        stack[i * 3 + 2] = (Math.floor(k / side) / (side - 1) - 0.5) * 2.7;

        rand[i] = Math.random();
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(cloud, 3));
      geometry.setAttribute("aSphere", new THREE.BufferAttribute(sphere, 3));
      geometry.setAttribute("aStack", new THREE.BufferAttribute(stack, 3));
      geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));

      const uniforms = {
        uTime: { value: 0 },
        uM1: { value: 0 },
        uM2: { value: 0 },
        uIntro: { value: reduced ? 1 : 0 },
        uSize: { value: (small ? 18 : 22) * dpr },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        vertexShader: /* glsl */ `
          uniform float uTime, uM1, uM2, uIntro, uSize;
          attribute vec3 aSphere, aStack;
          attribute float aRand;
          varying float vRand;
          varying float vFade;
          float ease(float t) { return t * t * (3.0 - 2.0 * t); }
          void main() {
            float d1 = ease(clamp(uM1 * 1.45 - aRand * 0.45, 0.0, 1.0));
            float d2 = ease(clamp(uM2 * 1.45 - aRand * 0.45, 0.0, 1.0));
            vec3 p = mix(position, aSphere, d1);
            p = mix(p, aStack, d2);
            float loose = 1.0 - max(d1 * 0.82, d2 * 0.97);
            p += loose * 0.3 * vec3(
              sin(uTime * 0.6 + aRand * 40.0),
              cos(uTime * 0.5 + aRand * 31.0),
              sin(uTime * 0.7 + aRand * 17.0)
            );
            p *= mix(0.15, 1.0, uIntro);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = uSize * (0.55 + aRand) / -mv.z;
            vRand = aRand;
            vFade = uIntro * mix(0.5, 1.0, max(d1, d2));
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vRand;
          varying float vFade;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.08, d);
            vec3 c = mix(vec3(0.18, 0.36, 1.0), vec3(0.49, 0.30, 1.0), vRand);
            // a few near-navy particles give the shapes definition on white
            c = mix(c, vec3(0.04, 0.06, 0.14), step(0.8, vRand) * 0.85);
            gl_FragColor = vec4(c, a * vFade);
          }
        `,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Pull the camera back on narrow screens so the shapes still fit.
        camera.position.set(0, 0, camera.aspect < 1 ? 9.5 : 7);
        camera.updateProjectionMatrix();
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(el);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(el);

      const smooth = (a: number, b: number, v: number) => {
        const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
        return t * t * (3 - 2 * t);
      };

      const clock = new THREE.Clock();
      let spin = 0;
      let frame = 0;
      const tick = () => {
        frame = requestAnimationFrame(tick);
        if (!visible) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const p = progress.current ?? 0;
        const m1 = smooth(0.14, 0.42, p);
        const m2 = smooth(0.52, 0.82, p);

        if (!reduced) {
          uniforms.uTime.value += dt;
          uniforms.uIntro.value += (1 - uniforms.uIntro.value) * Math.min(1, dt * 1.6);
          spin += dt * (0.05 + m1 * 0.16);
        }
        uniforms.uM1.value = m1;
        uniforms.uM2.value = m2;

        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
        points.rotation.y = spin + pointer.x * 0.25;
        // Tip the view downward as the stack forms so its layers read clearly.
        points.rotation.x = m2 * 0.3 + pointer.y * 0.12;
        // Lift the shapes clear of the captions below them.
        points.position.y = m1 * 0.75;

        renderer.render(scene, camera);
      };
      tick();

      dispose = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      dispose();
    };
  }, [progress]);

  return <div ref={mount} aria-hidden="true" className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" />;
}
