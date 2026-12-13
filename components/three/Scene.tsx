"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const ROUTES: Record<string, { z: number; x: number; c: number }> = {
  "/":         { z: 0,    x: 5,  c: 0 },
  "/about":    { z: -45,  x: -6, c: 1 },
  "/projects": { z: -90,  x: 7,  c: 2 },
  "/blog":     { z: -135, x: -6, c: 3 },
  "/services": { z: -180, x: 6,  c: 1 },
  "/resume":   { z: -225, x: -6, c: 2 },
  "/contact":  { z: -270, x: 0,  c: 0 },
};

const cssVar = (n: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(n).trim();

function World() {
  const seg = "/" + (usePathname()?.split("/")[1] ?? "");

  const g        = useRef<THREE.Group>(null);
  const knot     = useRef<THREE.Mesh>(null);
  const core     = useRef<THREE.Mesh>(null);
  const ring     = useRef<THREE.Group>(null);
  const pts      = useRef<THREE.PointsMaterial>(null);
  const rocks    = useRef<THREE.Mesh[]>([]);
  /* ── ring material refs so colours follow pal.b / pal.c ── */
  const ringMats = useRef<THREE.MeshBasicMaterial[]>([]);

  const pal = useRef({
    a: new THREE.Color(), b: new THREE.Color(),
    c: new THREE.Color(), ink: new THREE.Color(),
  });
  const s = useRef({
    cz: 30, gx: 0, burst: 0, last: "", sp: 0, vel: 0, y: 0,
    col: new THREE.Color(),
  });

  const pos = useMemo(() => {
    const n = window.innerWidth < 1100 ? 900 : 2200;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3]     = (Math.random() - .5) * 130;
      a[i * 3 + 1] = (Math.random() - .5) * 80;
      a[i * 3 + 2] = 60 - Math.random() * 420;
    }
    return a;
  }, []);

  const orb = useMemo(() =>
    Array.from({ length: 16 }, () => ({
      a: Math.random() * 6.28,
      r: 12 + Math.random() * 10,
      y: (Math.random() - .5) * 14,
      s: .1 + Math.random() * .2,
      size: .5 + Math.random() * .9,
    })), []);

  /* Re-read CSS tokens whenever the theme class changes */
  useEffect(() => {
    const read = () => {
      const p = pal.current;
      p.a.set(cssVar("--a")); p.b.set(cssVar("--b"));
      p.c.set(cssVar("--c")); p.ink.set(cssVar("--mute"));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    return () => mo.disconnect();
  }, []);

  useFrame(({ camera, pointer, clock }) => {
    const t = clock.elapsedTime, st = s.current, r = ROUTES[seg] ?? ROUTES["/"], p = pal.current;
    const H = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    st.sp  += (window.scrollY / H - st.sp) * .08;
    st.vel += ((window.scrollY - st.y) - st.vel) * .15;
    st.y    = window.scrollY;

    if (st.last !== seg) { st.last = seg; st.burst = 1; }
    st.burst *= .95;
    st.cz += (30 + r.z - st.sp * 70 - st.cz) * .045;
    st.gx += (r.x - st.gx) * .05;

    camera.position.set(pointer.x * 3, pointer.y * 2, st.cz);
    camera.lookAt(pointer.x, 0, st.cz - 20);

    g.current!.position.set(st.gx + Math.sin(st.sp * 9) * 3, Math.sin(t) * .6, st.cz - 18);
    knot.current!.rotation.set(t * .6 + st.burst * 6 + st.sp * 10, t * .8, 0);
    core.current!.rotation.set(t, -t * 1.4, 0);

    ring.current!.children.forEach((m, i) => {
      m.rotation.z = t * (.4 + i * .3) + st.burst * 4 + st.sp * 6;
      m.scale.setScalar(1 + st.burst * .35 + Math.abs(st.vel) * .015);
    });

    /* Lerp ring colours toward theme palette instead of hardcoded hex */
    ringMats.current.forEach((m, i) => { if (m) m.color.lerp(i % 2 ? p.b : p.c, .08); });

    rocks.current.forEach((m, i) => {
      const o = orb[i];
      o.a += o.s * .01;
      m.position.set(
        g.current!.position.x + Math.cos(o.a) * o.r,
        g.current!.position.y + o.y,
        g.current!.position.z + Math.sin(o.a) * o.r * .6,
      );
      m.rotation.x += .01;
      m.rotation.y += .013;
    });

    const cycle = [p.a, p.c, p.b, p.a];
    st.col.lerp(cycle[r.c % 4], .05);
    (knot.current!.material as THREE.MeshBasicMaterial).color.copy(st.col);
    (core.current!.material as THREE.MeshBasicMaterial).color.lerp(p.b, .08);
    pts.current!.color.lerp(p.ink, .08);
  });

  return (
    <>
      <group ref={g}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[4, 1.1, 160, 16, 2, 3]} />
          <meshBasicMaterial wireframe transparent opacity={.7} />
        </mesh>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.8, 1]} />
          <meshBasicMaterial wireframe />
        </mesh>
        <group ref={ring}>
          {[0, 1, 2].map(i => (
            <mesh key={i} rotation={[i * 1.1, 0, 0]}>
              <torusGeometry args={[7 + i * 2.2, .04, 8, 120]} />
              {/* ref captures the material so useFrame can lerp its colour */}
              <meshBasicMaterial
                ref={(el) => { if (el) ringMats.current[i] = el; }}
              />
            </mesh>
          ))}
        </group>
      </group>

      {orb.map((o, i) => (
        <mesh key={i} ref={(el) => { if (el) rocks.current[i] = el; }}>
          <octahedronGeometry args={[o.size]} />
          <meshBasicMaterial wireframe transparent opacity={.6} />
        </mesh>
      ))}

      <points>
        <bufferGeometry>
          {/* args form avoids TS issues with individual array/count/itemSize props */}
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={pts} size={.35} transparent opacity={.75} />
      </points>
    </>
  );
}

export default function Scene() {
  /*
   * -z-10 keeps the canvas behind all page content in the stacking context.
   * pointer-events-none ensures the canvas never swallows clicks meant for the UI.
   */
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Canvas dpr={[1, 1.5]} camera={{ fov: 60, near: .1, far: 500 }}>
        <World />
      </Canvas>
    </div>
  );
}
