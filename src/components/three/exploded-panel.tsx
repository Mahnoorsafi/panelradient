import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * The exploded 5-layer radiant panel. `explode` 0..1 separates layers.
 */
export function ExplodedPanel({ explode = 0, rotate = true }: { explode?: number; rotate?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (groupRef.current && rotate) {
      groupRef.current.rotation.y += dt * 0.25;
      groupRef.current.rotation.x = Math.sin(performance.now() * 0.0003) * 0.15 - 0.3;
    }
  });

  const layers = [
    { y: 0, color: "#E6D8C3", h: 0.06, label: "gypsum" },
    { y: 0.08, color: "#1F7A53", h: 0.05, label: "pipes" },
    { y: 0.18, color: "#C7A76C", h: 0.1, label: "EPS" },
    { y: 0.32, color: "#8a7a5a", h: 0.04, label: "connectors" },
    { y: 0.4, color: "#3a4a3a", h: 0.04, label: "mount" },
  ];

  return (
    <group ref={groupRef}>
      {layers.map((l, i) => (
        <group key={i} position={[0, l.y + explode * (i * 0.35), 0]}>
          <mesh>
            <boxGeometry args={[2.4, l.h, 1.4]} />
            <meshStandardMaterial color={l.color} metalness={0.3} roughness={0.5} />
          </mesh>
          {/* pipes layer detail */}
          {l.label === "pipes" &&
            Array.from({ length: 6 }).map((_, k) => (
              <mesh key={k} position={[0, 0, -0.55 + k * 0.22]}>
                <torusGeometry args={[0.5, 0.025, 8, 32]} />
                <meshStandardMaterial color="#C7A76C" metalness={0.8} roughness={0.2} emissive="#C7A76C" emissiveIntensity={0.3} />
              </mesh>
            ))}
        </group>
      ))}
    </group>
  );
}
