import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFlowProps {
  count?: number;
  color?: string;
  speed?: number;
  /** Bounding box for particle motion (extends in +/- in each axis) */
  bounds?: [number, number, number];
  size?: number;
  opacity?: number;
}

/**
 * Instanced particle field that drifts upward (or in any direction)
 * with gentle sinusoidal swirl. Used for heat/cool flow visualizations.
 */
export function ParticleFlow({
  count = 400,
  color = "#C7A76C",
  speed = 0.4,
  bounds = [6, 3, 4],
  size = 0.04,
  opacity = 0.85,
}: ParticleFlowProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const data = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * bounds[0] * 2,
      y: (Math.random() - 0.5) * bounds[1] * 2,
      z: (Math.random() - 0.5) * bounds[2] * 2,
      vy: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      scale: 0.4 + Math.random() * 0.8,
    }));
  }, [count, bounds]);

  useFrame((_, dt) => {
    if (!meshRef.current) return;
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      p.y += p.vy * speed * dt;
      if (p.y > bounds[1]) p.y = -bounds[1];
      const wob = Math.sin(performance.now() * 0.001 + p.phase) * 0.15;
      dummy.position.set(p.x + wob, p.y, p.z + wob * 0.6);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[size, 6, 6]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </instancedMesh>
  );
}
