import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A procedural villa: stacked glass slabs with rim lighting.
 * `xray` (0..1) fades wall opacity to reveal interior + ceiling grid.
 */
export function Building({ xray = 0, rotation = 0 }: { xray?: number; rotation?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.06 + rotation * dt;
    }
  });

  const wallOpacity = THREE.MathUtils.lerp(0.85, 0.05, xray);
  const gridOpacity = THREE.MathUtils.lerp(0, 0.9, xray);

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* base slab */}
      <mesh position={[0, -0.4, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.2, 3.2]} />
        <meshStandardMaterial color="#1a3026" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* lower floor — glass walls */}
      <group position={[0, 0.3, 0]}>
        <mesh>
          <boxGeometry args={[4, 1.2, 2.8]} />
          <meshPhysicalMaterial
            color="#0E2A1D"
            transparent
            opacity={wallOpacity}
            roughness={0.1}
            metalness={0.2}
            transmission={0.6 * (1 - xray)}
            thickness={0.6}
            emissive="#C7A76C"
            emissiveIntensity={0.05}
          />
        </mesh>
        {/* warm interior glow */}
        <pointLight position={[0, 0, 0]} color="#E6B470" intensity={1.2} distance={4} />
      </group>

      {/* mid slab */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[4.2, 0.12, 3.0]} />
        <meshStandardMaterial color="#15261D" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* upper floor — cantilevered */}
      <group position={[0.3, 1.65, 0]}>
        <mesh>
          <boxGeometry args={[3.8, 1.0, 2.6]} />
          <meshPhysicalMaterial
            color="#0E2A1D"
            transparent
            opacity={wallOpacity}
            roughness={0.1}
            metalness={0.2}
            transmission={0.6 * (1 - xray)}
            thickness={0.6}
            emissive="#C7A76C"
            emissiveIntensity={0.04}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} color="#E6B470" intensity={0.9} distance={3.5} />
      </group>

      {/* roof slab */}
      <mesh position={[0.3, 2.22, 0]}>
        <boxGeometry args={[4.0, 0.1, 2.8]} />
        <meshStandardMaterial color="#0E2A1D" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* HIDDEN CEILING PANEL GRID — revealed by xray */}
      <group position={[0, 0.92, 0]}>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`l${i}`} position={[-2 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.04, 0.04, 2.6]} />
            <meshBasicMaterial color="#C7A76C" transparent opacity={gridOpacity} toneMapped={false} />
          </mesh>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`t${i}`} position={[0, 0, -1.2 + i * 0.6]}>
            <boxGeometry args={[4, 0.04, 0.04]} />
            <meshBasicMaterial color="#1F7A53" transparent opacity={gridOpacity * 0.7} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group position={[0.3, 2.16, 0]}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`u${i}`} position={[-1.6 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.04, 0.04, 2.4]} />
            <meshBasicMaterial color="#C7A76C" transparent opacity={gridOpacity} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* ground reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
        <circleGeometry args={[6, 48]} />
        <meshStandardMaterial color="#0a1f15" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}
