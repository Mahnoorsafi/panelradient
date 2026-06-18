import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Building } from "./building";
import { ExplodedPanel } from "./exploded-panel";
import { ParticleFlow } from "./particle-flow";

interface JourneyProps {
  /** 0..1 progress through the full cinematic */
  progress: number;
  /** "winter" or "summer" for scene 3-4 palette */
  season: "winter" | "summer";
}

function CameraRig({ progress }: { progress: number }) {
  const camRef = useRef<THREE.Vector3>(new THREE.Vector3());

  useFrame(({ camera }) => {
    // Define keyframes along the journey
    // 0.0 arrival: distant exterior
    // 0.15 closer
    // 0.3  x-ray reveal
    // 0.45 inside ceiling / winter flow
    // 0.6  summer flow
    // 0.75 exploded panel pullback
    // 0.9  applications orbit
    // 1.0  configurator dashboard
    const p = progress;

    let x = 0, y = 1.5, z = 9, lx = 0, ly = 0.6, lz = 0;

    if (p < 0.15) {
      const t = p / 0.15;
      z = 9 - t * 2;
      y = 1.5 - t * 0.3;
    } else if (p < 0.3) {
      const t = (p - 0.15) / 0.15;
      z = 7 - t * 1.5;
      y = 1.2 - t * 0.3;
      x = t * 0.5;
    } else if (p < 0.45) {
      // X-Ray: orbit while close
      const t = (p - 0.3) / 0.15;
      const angle = t * Math.PI * 0.5;
      z = 5.5 * Math.cos(angle);
      x = 5.5 * Math.sin(angle);
      y = 0.9;
      ly = 1.0;
    } else if (p < 0.6) {
      // winter flow — push into ceiling
      const t = (p - 0.45) / 0.15;
      z = 3.5 - t * 2;
      y = 0.9 + t * 0.8;
      x = 0;
      ly = 1.2;
    } else if (p < 0.75) {
      // summer flow — pull back, side angle
      const t = (p - 0.6) / 0.15;
      z = 1.5 + t * 3;
      x = -t * 2;
      y = 1.7;
    } else if (p < 0.9) {
      // exploded panel — far pullback
      const t = (p - 0.75) / 0.15;
      z = 4.5 + t * 3;
      y = 1.7 + t * 1.5;
      x = -2 + t * 2;
    } else {
      // applications/config orbit
      const t = (p - 0.9) / 0.1;
      const angle = Math.PI * 0.3 + t * Math.PI * 0.5;
      z = 7.5 * Math.cos(angle);
      x = 7.5 * Math.sin(angle);
      y = 3.2 - t * 1.5;
    }

    camera.position.lerp(camRef.current.set(x, y, z), 0.08);
    camera.lookAt(lx, ly, lz);
  });

  return null;
}

function FogTuner({ progress }: { progress: number }) {
  useFrame(({ scene }) => {
    if (!scene.fog) return;
    const fog = scene.fog as THREE.Fog;
    const near = THREE.MathUtils.lerp(4, 1, Math.min(1, progress * 2));
    const far = THREE.MathUtils.lerp(20, 12, Math.min(1, progress * 2));
    fog.near = near;
    fog.far = far;
  });
  return null;
}

export function CinematicJourney({ progress, season }: JourneyProps) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  // Scene-specific reveal flags from progress
  const xray = THREE.MathUtils.smoothstep(progress, 0.2, 0.5);
  const showPanel = progress > 0.7;
  const panelExplode = THREE.MathUtils.smoothstep(progress, 0.72, 0.88);
  const showParticles = progress > 0.4 && progress < 0.75;
  const particleColor = season === "winter" ? "#E6B470" : "#7CC6E6";

  return (
    <Canvas
      shadows
      dpr={[1, reduced ? 1.25 : 1.6]}
      camera={{ fov: 38, position: [0, 1.5, 9] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <fog attach="fog" args={["#0E2A1D", 6, 22]} />
      <color attach="background" args={["#0a1f15"]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 4]} intensity={1.4} color="#E6D8C3" castShadow />
      <directionalLight position={[-6, 4, -2]} intensity={0.7} color="#1F7A53" />
      <pointLight position={[0, 2.5, 4]} intensity={0.8} color="#C7A76C" />

      <CameraRig progress={progress} />
      <FogTuner progress={progress} />

      {/* DEBUG sphere */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#ff00ff" />
      </mesh>

      {/* Building stays mounted; xray controls reveal */}
      <Building xray={xray} />

      {/* Heat/cool particles emerge in winter/summer scenes */}
      {showParticles && (
        <group position={[0, 1.0, 0]}>
          <ParticleFlow
            count={500}
            color={particleColor}
            speed={season === "winter" ? 0.6 : -0.4}
            bounds={[2.5, 1.5, 1.5]}
            size={0.025}
            opacity={0.7}
          />
        </group>
      )}

      {/* Exploded panel — fades in for scene 5 */}
      {showPanel && (
        <Suspense fallback={null}>
          <Float floatIntensity={0.3} rotationIntensity={0.1} speed={1.5}>
            <group position={[3.5, 3.0, 0]} scale={1.3}>
              <ExplodedPanel explode={panelExplode} />
            </group>
          </Float>
        </Suspense>
      )}

      {/* Decorative stars — wrapped separately so they can fail without blocking the scene */}
      <Suspense fallback={null}>
        <Stars radius={50} depth={20} count={600} factor={2} fade speed={0.5} />
      </Suspense>
    </Canvas>
  );
}
