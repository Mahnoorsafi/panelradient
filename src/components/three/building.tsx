import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Procedural luxury villa — stacked glass slabs with warm interior glow.
 * `xray` (0..1) fades walls to reveal the hidden ceiling panel grid.
 */
export function Building({ xray = 0, rotation = 0 }: { xray?: number; rotation?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.08 + rotation * dt;
    }
  });

  const wallOpacity = THREE.MathUtils.lerp(0.9, 0.08, xray);
  const gridOpacity = THREE.MathUtils.lerp(0, 1, xray);

  return (
    <group ref={groupRef} position={[0, -0.6, 0]} scale={1.15}>
      {/* base slab */}
      <mesh position={[0, -0.45, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.2, 3.4]} />
        <meshStandardMaterial color="#2a4a3a" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* lower floor — warm glow walls */}
      <group position={[0, 0.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[4, 1.3, 2.8]} />
          <meshStandardMaterial
            color="#3a5a45"
            transparent
            opacity={wallOpacity}
            roughness={0.25}
            metalness={0.35}
            emissive="#C7A76C"
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* warm interior glow */}
        <pointLight position={[0, 0, 0]} color="#E6B470" intensity={2.5} distance={5} />
        {/* window mullions */}
        {[-1.5, -0.75, 0, 0.75, 1.5].map((x) => (
          <mesh key={x} position={[x, 0, 1.41]}>
            <boxGeometry args={[0.04, 1.3, 0.04]} />
            <meshStandardMaterial color="#0a1f15" />
          </mesh>
        ))}
      </group>

      {/* mid floor slab — cantilever */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[4.4, 0.14, 3.2]} />
        <meshStandardMaterial color="#1a3026" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* upper floor — slight offset */}
      <group position={[0.35, 1.75, 0]}>
        <mesh castShadow>
          <boxGeometry args={[3.8, 1.1, 2.6]} />
          <meshStandardMaterial
            color="#3a5a45"
            transparent
            opacity={wallOpacity}
            roughness={0.25}
            metalness={0.35}
            emissive="#C7A76C"
            emissiveIntensity={0.3}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} color="#E6B470" intensity={2.0} distance={4} />
        {[-1.3, -0.65, 0, 0.65, 1.3].map((x) => (
          <mesh key={x} position={[x, 0, 1.31]}>
            <boxGeometry args={[0.04, 1.1, 0.04]} />
            <meshStandardMaterial color="#0a1f15" />
          </mesh>
        ))}
      </group>

      {/* roof slab */}
      <mesh position={[0.35, 2.36, 0]}>
        <boxGeometry args={[4.1, 0.12, 2.8]} />
        <meshStandardMaterial color="#1a3026" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* HIDDEN CEILING PANEL GRID — revealed by xray */}
      <group position={[0, 0.96, 0]}>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`l${i}`} position={[-2 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.05, 0.05, 2.6]} />
            <meshBasicMaterial color="#C7A76C" transparent opacity={gridOpacity} toneMapped={false} />
          </mesh>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`t${i}`} position={[0, 0, -1.2 + i * 0.6]}>
            <boxGeometry args={[4, 0.05, 0.05]} />
            <meshBasicMaterial color="#4FD1A8" transparent opacity={gridOpacity * 0.8} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group position={[0.35, 2.30, 0]}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`u${i}`} position={[-1.6 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.05, 0.05, 2.4]} />
            <meshBasicMaterial color="#C7A76C" transparent opacity={gridOpacity} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* ground reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]} receiveShadow>
        <circleGeometry args={[7, 48]} />
        <meshStandardMaterial color="#0a1f15" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}
