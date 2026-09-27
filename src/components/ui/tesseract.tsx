"use client";

import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Brand colors — mapped to existing CSS variables
const ACCENT = new THREE.Color("#4e6e68"); // --accent dark green
const PRIMARY = new THREE.Color("#0a0a0a"); // --ink / dark neutral

const VERTS4: [number, number, number, number][] = Array.from({ length: 16 }, (_, i) => [
  i & 1 ? 1 : -1,
  i & 2 ? 1 : -1,
  i & 4 ? 1 : -1,
  i & 8 ? 1 : -1,
]);

const EDGES: [number, number][] = [];
for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) {
  const j = i | (1 << b);
  if (j !== i) EDGES.push([i, j]);
}

const K = 3;
const BASE_SCALE = 0.55;
const UP = new THREE.Vector3(0, 1, 0);

const depths = new Float32Array(VERTS4.length);

function Hypercube({ size = 1, speed = 0.15, thickness = 0.04 }: { size?: number; speed?: number; thickness?: number }) {
  const groupRef = React.useRef<THREE.Group>(null);
  const nodesRef = React.useRef<THREE.InstancedMesh>(null);
  const strutsRef = React.useRef<THREE.InstancedMesh>(null);
  const dummy = React.useMemo(() => new THREE.Object3D(), []);
  const tmpColor = React.useMemo(() => new THREE.Color(), []);
  const points = React.useMemo(() => VERTS4.map(() => new THREE.Vector3()), []);

  useFrame(({ clock }) => {
    const nodes = nodesRef.current, struts = strutsRef.current, group = groupRef.current;
    if (!nodes || !struts || !group) return;
    const t = clock.getElapsedTime() * speed;
    // Slow rotation — calm, not frantic
    group.rotation.y = t * 0.08;
    group.rotation.x = 0.15 + Math.sin(t * 0.08) * 0.05;

    const ca = Math.cos(t * 0.55), sa = Math.sin(t * 0.55);
    const cb = Math.cos(t * 0.38), sb = Math.sin(t * 0.38);

    for (let i = 0; i < Math.min(VERTS4.length, 12); i++) {
      const [x, y, z, w] = VERTS4[i];
      const x2 = x * ca - w * sa, w2 = x * sa + w * ca;
      const y2 = y * cb - z * sb, z2 = y * sb + z * cb;
      const s = K / (K - w2);
      points[i].set(x2, y2, z2).multiplyScalar(s * BASE_SCALE * size);
      depths[i] = (w2 + Math.SQRT2) / (2 * Math.SQRT2);

      dummy.position.copy(points[i]); dummy.quaternion.identity(); dummy.scale.setScalar(s); dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
      tmpColor.copy(ACCENT).lerp(PRIMARY, 1 - depths[i]);
      nodes.setColorAt(i, tmpColor);
    }

    for (let i = 0; i < EDGES.length; i++) {
      const a = points[EDGES[i][0]], b = points[EDGES[i][1]];
      dummy.position.addVectors(a, b).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(b, a);
      dummy.quaternion.setFromUnitVectors(UP, dir.normalize());
      dummy.scale.set(1, dir.length(), 1); dummy.updateMatrix();
      struts.setMatrixAt(i, dummy.matrix);
      const k = (depths[EDGES[i][0]] + depths[EDGES[i][1]]) / 2;
      tmpColor.copy(ACCENT).lerp(PRIMARY, k);
      struts.setColorAt(i, tmpColor);
    }

    nodes.instanceMatrix.needsUpdate = true; struts.instanceMatrix.needsUpdate = true;
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
    if (struts.instanceColor) struts.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, Math.min(VERTS4.length, 12)]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial roughness={0.3} metalness={0.6} color={ACCENT} />
      </instancedMesh>
      <instancedMesh key={thickness} ref={strutsRef} args={[undefined, undefined, EDGES.length]}>
        <cylinderGeometry args={[thickness, thickness, 1, 8]} />
        <meshStandardMaterial roughness={0.3} metalness={0.5} color={ACCENT} />
      </instancedMesh>
    </group>
  );
}

export default function Tesseract({ className = "" }: { className?: string }) {
  const [ready, setReady] = React.useState(false);
  const [supported, setSupported] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setSupported(false);
      setReady(true);
    } catch { setSupported(false); setReady(true); }
  }, []);

  if (!ready || !supported) return (
    <div className={`flex items-center justify-center text-mute ${className}`} aria-label="3D preview unavailable">
      <span className="label text-xs">3D preview unavailable</span>
    </div>
  );

  if (!mounted) return (
    <div className={`w-full h-full bg-paper/30 animate-pulse ${className}`} aria-label="3D loading" />
  );

  // Lazy load via dynamic import to avoid blocking Hero render
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={{ background: "transparent" }}>
      <Canvas
          camera={{ position: [0, 0, 7], fov: 40 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 2, 4]} intensity={1.2} color={ACCENT} />
          <pointLight position={[-2, -1, 3]} intensity={0.8} color={PRIMARY} />
          <Hypercube size={1} speed={0.15} thickness={0.04} />
        </Canvas>
    </div>
  );
}
