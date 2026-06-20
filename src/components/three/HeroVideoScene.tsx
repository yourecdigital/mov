"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  RoundedBox,
  useVideoTexture,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const W = 3.4;
const H = W * (9 / 16);

function VideoScreen() {
  const texture = useVideoTexture("/showreel.mp4", {
    muted: true,
    loop: true,
    start: true,
    playsInline: true,
    crossOrigin: "anonymous",
  });
  return (
    <mesh position={[0, 0, 0.06]}>
      <planeGeometry args={[W - 0.12, H - 0.12]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function FallbackScreen() {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((state) => {
    if (mat.current) {
      const t = state.clock.elapsedTime;
      mat.current.emissiveIntensity = 0.35 + Math.sin(t * 1.5) * 0.15;
    }
  });
  return (
    <mesh position={[0, 0, 0.06]}>
      <planeGeometry args={[W - 0.12, H - 0.12]} />
      <meshStandardMaterial
        ref={mat}
        color="#14141c"
        emissive="#ff5a3c"
        emissiveIntensity={0.3}
        roughness={0.4}
      />
    </mesh>
  );
}

function ScreenRig() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.3,
      0.05,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.25,
      0.05,
    );
  });

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.18} floatIntensity={0.6}>
        {/* metallic frame */}
        <RoundedBox args={[W, H, 0.12]} radius={0.08} smoothness={6}>
          <meshStandardMaterial
            color="#0c0c12"
            metalness={0.95}
            roughness={0.18}
          />
        </RoundedBox>
        <Suspense fallback={<FallbackScreen />}>
          <VideoScreen />
        </Suspense>
        {/* accent rim glow */}
        <pointLight position={[0, 0, 1.4]} intensity={6} color="#ff5a3c" distance={6} />
      </Float>
    </group>
  );
}

export default function HeroVideoScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 36 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} color="#ffe9e2" />
      <directionalLight position={[-6, -2, -2]} intensity={1.1} color="#7c5cff" />
      <ScreenRig />
      <Environment preset="city" />
    </Canvas>
  );
}
