import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Procedural luxury villa — stacked glass slabs with warm interior glow.
 * `xray` (0..1) fades walls to reveal the hidden ceiling panel grid.
 * `season` shifts the interior bulbs + panel grid colour:
 *   winter → warm yellow-green (cozy heat)
 *   summer → turquoise-blue (cool breeze)
 */
export function Building({
  xray = 0,
  rotation = 0,
  season = "winter",
}: {
  xray?: number;
  rotation?: number;
  season?: "winter" | "summer";
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.08 + rotation * dt;
    }
  });

  const wallOpacity = THREE.MathUtils.lerp(0.9, 0.08, xray);
  const gridOpacity = THREE.MathUtils.lerp(0, 1, xray);

  // Season palette
  const bulbColor = season === "winter" ? "#D9E26B" : "#6BD3E6"; // yellow-green vs turquoise
  const emissiveColor = season === "winter" ? "#A8C25A" : "#5AB8C2";
  const panelLine = season === "winter" ? "#D9E26B" : "#6BD3E6";
  const panelCross = season === "winter" ? "#7FB069" : "#4FD1E6";

  return (
    <group ref={groupRef} position={[0, -0.6, 0]} scale={1.15}>
      {/* base slab */}
      <mesh position={[0, -0.45, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.2, 3.4]} />
        <meshStandardMaterial color="#2a4a3a" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* lower floor — interior glow follows the season */}
      <group position={[0, 0.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[4, 1.3, 2.8]} />
          <meshStandardMaterial
            color="#3a5a45"
            transparent
            opacity={wallOpacity}
            roughness={0.25}
            metalness={0.35}
            emissive={emissiveColor}
            emissiveIntensity={0.4}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} color={bulbColor} intensity={2.8} distance={5} />
        {[-1.5, -0.75, 0, 0.75, 1.5].map((x) => (
          <mesh key={x} position={[x, 0, 1.41]}>
            <boxGeometry args={[0.04, 1.3, 0.04]} />
            <meshStandardMaterial color="#0a1f15" />
          </mesh>
        ))}

        {/* COZY LIVING ROOM — visible when walls are still mostly opaque (xray < 0.5) */}
        <group position={[0, -0.45, 0]}>
          {/* sofa */}
          <mesh position={[-0.9, 0.25, 0]}>
            <boxGeometry args={[1.4, 0.35, 0.7]} />
            <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
          </mesh>
          <mesh position={[-0.9, 0.5, -0.3]}>
            <boxGeometry args={[1.4, 0.4, 0.15]} />
            <meshStandardMaterial color="#6a5a4a" roughness={0.85} />
          </mesh>
          {/* coffee table + teacup glow */}
          <mesh position={[-0.9, 0.18, 0.55]}>
            <cylinderGeometry args={[0.18, 0.18, 0.04, 16]} />
            <meshStandardMaterial color="#3a2a1a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.9, 0.24, 0.55]}>
            <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
            <meshStandardMaterial color="#E6D8C3" emissive={bulbColor} emissiveIntensity={0.5} />
          </mesh>
          {/* person — simple seated silhouette */}
          <group position={[-0.9, 0.6, 0]}>
            <mesh>
              <boxGeometry args={[0.32, 0.45, 0.28]} />
              <meshStandardMaterial color="#2a3a2a" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <sphereGeometry args={[0.13, 12, 12]} />
              <meshStandardMaterial color="#d4a87a" roughness={0.7} />
            </mesh>
          </group>
          {/* TV screen — glows with bulb tint */}
          <mesh position={[0.95, 0.55, -0.4]}>
            <boxGeometry args={[0.9, 0.5, 0.04]} />
            <meshStandardMaterial color="#0a0a0a" emissive={bulbColor} emissiveIntensity={0.6} />
          </mesh>
          {/* rug */}
          <mesh position={[-0.9, 0.04, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 1.1]} />
            <meshStandardMaterial color={season === "winter" ? "#7a6a4a" : "#4a6a7a"} roughness={1} />
          </mesh>
        </group>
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
            emissive={emissiveColor}
            emissiveIntensity={0.35}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} color={bulbColor} intensity={2.2} distance={4} />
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

      {/* HIDDEN CEILING PANEL GRID — revealed by xray, tinted by season */}
      <group position={[0, 0.96, 0]}>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`l${i}`} position={[-2 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.05, 0.05, 2.6]} />
            <meshBasicMaterial color={panelLine} transparent opacity={gridOpacity} toneMapped={false} />
          </mesh>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`t${i}`} position={[0, 0, -1.2 + i * 0.6]}>
            <boxGeometry args={[4, 0.05, 0.05]} />
            <meshBasicMaterial color={panelCross} transparent opacity={gridOpacity * 0.8} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group position={[0.35, 2.30, 0]}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`u${i}`} position={[-1.6 + i * 0.8, 0, 0]}>
            <boxGeometry args={[0.05, 0.05, 2.4]} />
            <meshBasicMaterial color={panelLine} transparent opacity={gridOpacity} toneMapped={false} />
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
