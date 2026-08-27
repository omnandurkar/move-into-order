/**
 * Design reminder — Blueprint Carton Editorial:
 * This component makes the moving box a tactile editorial object, with matte cardboard,
 * blueprint-blue structure, and Move Orange only for purposeful visual contrast.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

type HeroBoxProps = {
  isOpen: boolean;
  onToggle: () => void;
};

function CardboardBox({ isOpen, onToggle }: HeroBoxProps) {
  const group = useRef<Group>(null);
  const objects = useRef<Group>(null);
  const frontFlap = useRef<Mesh>(null);
  const backFlap = useRef<Mesh>(null);
  const rightFlap = useRef<Mesh>(null);
  const leftFlap = useRef<Mesh>(null);
  const openProgress = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    const p = openProgress.current += ((isOpen ? 1 : 0) - openProgress.current) * (1 - Math.exp(-delta * 5.4));
    group.current.rotation.y += (state.pointer.x * 0.34 - group.current.rotation.y) * delta * 1.65;
    group.current.rotation.x += (-state.pointer.y * 0.14 - group.current.rotation.x) * delta * 1.4;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.025;

    if (frontFlap.current) frontFlap.current.rotation.x = p * 0.9;
    if (backFlap.current) backFlap.current.rotation.x = -p * 0.9;
    if (rightFlap.current) rightFlap.current.rotation.z = -p * 0.9;
    if (leftFlap.current) leftFlap.current.rotation.z = p * 0.9;

    if (objects.current) {
      objects.current.position.y = 0.48 + p * 0.8 + Math.sin(state.clock.elapsedTime * 1.45) * p * 0.055;
      objects.current.scale.setScalar(0.65 + p * 0.35);
      objects.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.55) * p * 0.09;
    }
  });

  return (
    <group ref={group} position={[0.15, -0.1, 0]} onClick={onToggle}>
      <Float speed={1.45} rotationIntensity={0.08} floatIntensity={0.18}>
        <mesh castShadow receiveShadow position={[0, -0.28, 0]}>
          <boxGeometry args={[2.55, 1.62, 2.05]} />
          <meshStandardMaterial color="#C78B52" roughness={0.84} metalness={0} />
        </mesh>

        <mesh ref={frontFlap} castShadow position={[0, 0.58, 1.08]}>
          <boxGeometry args={[2.52, 0.12, 0.92]} />
          <meshStandardMaterial color="#D7A06B" roughness={0.86} />
        </mesh>
        <mesh ref={backFlap} castShadow position={[0, 0.58, -1.08]}>
          <boxGeometry args={[2.52, 0.12, 0.92]} />
          <meshStandardMaterial color="#D7A06B" roughness={0.86} />
        </mesh>
        <mesh ref={rightFlap} castShadow position={[1.34, 0.58, 0]}>
          <boxGeometry args={[0.92, 0.12, 2.02]} />
          <meshStandardMaterial color="#CE935C" roughness={0.86} />
        </mesh>
        <mesh ref={leftFlap} castShadow position={[-1.34, 0.58, 0]}>
          <boxGeometry args={[0.92, 0.12, 2.02]} />
          <meshStandardMaterial color="#CE935C" roughness={0.86} />
        </mesh>

        <group ref={objects} position={[0, 0.48, 0]} scale={0.65}>
          <mesh castShadow position={[-0.7, 0.08, 0.2]} rotation={[0.08, 0.12, 0]}>
            <boxGeometry args={[0.42, 0.82, 0.36]} />
            <meshStandardMaterial color="#3A79A8" roughness={0.52} />
          </mesh>
          <mesh castShadow position={[0.66, 0.16, 0.12]}>
            <cylinderGeometry args={[0.24, 0.31, 0.78, 32]} />
            <meshStandardMaterial color="#FF5A36" roughness={0.48} />
          </mesh>
          <mesh castShadow position={[0.66, 0.63, 0.12]}>
            <sphereGeometry args={[0.34, 32, 32]} />
            <meshStandardMaterial color="#FFB146" roughness={0.42} />
          </mesh>
          <mesh castShadow position={[-0.1, 0.16, 0.58]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            <meshStandardMaterial color="#5E7B63" roughness={0.75} />
          </mesh>
        </group>

        <mesh position={[0, -1.11, 0]} receiveShadow>
          <cylinderGeometry args={[1.75, 1.95, 0.05, 64]} />
          <meshStandardMaterial color="#E9DCC6" roughness={1} />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroBox({ isOpen, onToggle }: HeroBoxProps) {
  return (
    <div className="hero-three-shell" aria-label="Interactive cardboard moving box. Click to open or close the box.">
      <Canvas
        className="hero-three-canvas"
        camera={{ position: [0, 1.2, 6.1], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.7} />
        <directionalLight castShadow position={[3.6, 5.8, 3]} intensity={2.3} color="#FFF7E8" />
        <pointLight position={[-3.5, 2.1, 2]} intensity={20} color="#A5CFE8" />
        <CardboardBox isOpen={isOpen} onToggle={onToggle} />
        <ContactShadows position={[0, -1.17, 0]} opacity={0.24} scale={7.2} blur={2.4} far={4.2} />
      </Canvas>
      <div className="hero-three-caption" aria-hidden="true">
        <span className="caption-dot" />
        {isOpen ? "Box open · small things are becoming a plan" : "Click the box to open your plan"}
      </div>
    </div>
  );
}
