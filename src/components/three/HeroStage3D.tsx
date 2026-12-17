'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  RoundedBox,
  Float,
  OrbitControls,
  ContactShadows,
  Edges,
} from '@react-three/drei';
import * as THREE from 'three';

export type BlenderModelId = 'compute' | 'vault' | 'mesh';

export const BLENDER_MODELS: { id: BlenderModelId; label: string; subtitle: string }[] = [
  { id: 'compute', label: 'Neural Compute Core', subtitle: 'AI / ML / DL / RAG' },
  { id: 'vault', label: 'Cryptographic Vault', subtitle: 'Blockchain / Security' },
  { id: 'mesh', label: 'Agentic Cloud Stack', subtitle: 'Agentic / MERN / Ops' },
];

/* -------------------------------------------------------
   Model 1: High-Clarity Blender Neural Compute Core
   ------------------------------------------------------- */
function NeuralComputeCore({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.2 + scrollProgress * 1.5,
        0.06
      );
    }
    if (rotorRef.current) {
      rotorRef.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} scale={1.08}>
      <Float speed={1.3} rotationIntensity={0.1} floatIntensity={0.18}>
        {/* Base Satin Graphite Carrier Plate with Crisp Edge */}
        <RoundedBox args={[2.45, 0.22, 2.45]} radius={0.07} smoothness={5} position={[0, -0.82, 0]}>
          <meshStandardMaterial color="#1F1E2E" metalness={0.78} roughness={0.26} />
          <Edges threshold={15} color="#C4B5FD" />
        </RoundedBox>

        {/* Gold Corner Standoff Pillars */}
        {[
          [-1.0, -0.36, -1.0],
          [1.0, -0.36, -1.0],
          [-1.0, -0.36, 1.0],
          [1.0, -0.36, 1.0],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <cylinderGeometry args={[0.075, 0.075, 0.88, 32]} />
            <meshStandardMaterial color="#E6C245" metalness={0.95} roughness={0.14} />
          </mesh>
        ))}

        {/* Mid Compute Substrate */}
        <RoundedBox args={[2.16, 0.16, 2.16]} radius={0.06} smoothness={5} position={[0, -0.28, 0]}>
          <meshStandardMaterial color="#27253B" metalness={0.7} roughness={0.28} />
          <Edges threshold={15} color="#D4AF37" />
        </RoundedBox>

        {/* Brushed Gold Micro-Bus Array */}
        {[-0.64, -0.32, 0, 0.32, 0.64].map((z, i) => (
          <RoundedBox
            key={i}
            args={[1.82, 0.055, 0.11]}
            radius={0.02}
            smoothness={4}
            position={[0, -0.15, z]}
          >
            <meshStandardMaterial color="#E6C245" metalness={0.96} roughness={0.15} />
          </RoundedBox>
        ))}

        {/* Crisp Luminous Lavender Core Housing */}
        <RoundedBox args={[1.08, 0.38, 1.08]} radius={0.08} smoothness={5} position={[0, 0.22, 0]}>
          <meshPhysicalMaterial
            color="#C4B5FD"
            metalness={0.35}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
          <Edges threshold={15} color="#F5F4F8" />
        </RoundedBox>

        {/* Inner Gold Silicon Die */}
        <RoundedBox args={[0.58, 0.44, 0.58]} radius={0.05} smoothness={4} position={[0, 0.22, 0]}>
          <meshStandardMaterial color="#F0CE5A" metalness={0.98} roughness={0.1} />
        </RoundedBox>

        {/* Upper Sculpted Heatsink Fin Array */}
        <group ref={rotorRef} position={[0, 0.86, 0]}>
          {[-0.6, -0.3, 0, 0.3, 0.6].map((x, idx) => (
            <RoundedBox
              key={idx}
              args={[0.11, 0.34, 1.62]}
              radius={0.025}
              smoothness={4}
              position={[x, 0, 0]}
            >
              <meshStandardMaterial
                color={idx === 2 ? '#E6C245' : '#262438'}
                metalness={0.85}
                roughness={0.2}
              />
              {idx !== 2 && <Edges threshold={15} color="#C4B5FD" />}
            </RoundedBox>
          ))}
        </group>

        {/* Precision Orbital Guide Ring */}
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]} position={[0, 0.14, 0]}>
          <torusGeometry args={[1.82, 0.02, 24, 140]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.16} />
        </mesh>
      </Float>
    </group>
  );
}

/* -------------------------------------------------------
   Model 2: High-Clarity Blender Cryptographic Vault
   ------------------------------------------------------- */
function CryptographicVault({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.22 + scrollProgress * 1.4,
        0.06
      );
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.35;
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.3;
  });

  const blockOffsets: [number, number, number][] = [
    [-0.56, 0.56, 0.56],
    [0.56, 0.56, 0.56],
    [-0.56, -0.56, 0.56],
    [0.56, -0.56, 0.56],
    [-0.56, 0.56, -0.56],
    [0.56, 0.56, -0.56],
    [-0.56, -0.56, -0.56],
    [0.56, -0.56, -0.56],
  ];

  return (
    <group ref={groupRef} scale={1.06}>
      <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.2}>
        {blockOffsets.map((pos, idx) => (
          <RoundedBox
            key={idx}
            args={[0.76, 0.76, 0.76]}
            radius={0.09}
            smoothness={5}
            position={pos}
          >
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? '#242238' : '#1A1929'}
              metalness={0.8}
              roughness={0.22}
              clearcoat={0.8}
              clearcoatRoughness={0.12}
            />
            <Edges threshold={15} color={idx % 2 === 0 ? '#C4B5FD' : '#D4AF37'} />
          </RoundedBox>
        ))}

        {/* Gold Center Cryptographic Core */}
        <mesh>
          <octahedronGeometry args={[0.64, 0]} />
          <meshStandardMaterial color="#F0CE5A" metalness={0.98} roughness={0.1} />
        </mesh>

        {/* Intersecting Security Rings */}
        <mesh ref={ringARef} rotation={[0.65, 0.4, 0]}>
          <torusGeometry args={[1.65, 0.032, 24, 140]} />
          <meshStandardMaterial color="#E6C245" metalness={0.94} roughness={0.14} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-0.65, -0.35, 0.4]}>
          <torusGeometry args={[1.45, 0.024, 24, 140]} />
          <meshStandardMaterial color="#C4B5FD" metalness={0.86} roughness={0.18} />
        </mesh>
      </Float>
    </group>
  );
}

/* -------------------------------------------------------
   Model 3: High-Clarity Blender Agentic Cloud Stack
   ------------------------------------------------------- */
function AgenticCloudStack({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const podsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.2 + scrollProgress * 1.5,
        0.06
      );
    }
    if (podsRef.current) {
      podsRef.current.rotation.y += delta * 0.45;
    }
  });

  const tiers = [
    { y: -0.78, size: [2.2, 0.22, 2.2] as [number, number, number], color: '#1F1E2E', edge: '#C4B5FD' },
    { y: -0.26, size: [1.85, 0.2, 1.85] as [number, number, number], color: '#2B2842', edge: '#D4AF37' },
    { y: 0.26, size: [1.5, 0.2, 1.5] as [number, number, number], color: '#C4B5FD', edge: '#F5F4F8' },
    { y: 0.78, size: [1.1, 0.22, 1.1] as [number, number, number], color: '#E6C245', edge: '#F5F4F8' },
  ];

  return (
    <group ref={groupRef} scale={1.06}>
      <Float speed={1.35} rotationIntensity={0.12} floatIntensity={0.2}>
        {tiers.map((tier, idx) => (
          <RoundedBox
            key={idx}
            args={tier.size}
            radius={0.08}
            smoothness={5}
            position={[0, tier.y, 0]}
          >
            <meshPhysicalMaterial
              color={tier.color}
              metalness={idx >= 2 ? 0.72 : 0.8}
              roughness={idx >= 2 ? 0.16 : 0.24}
              clearcoat={0.85}
              clearcoatRoughness={0.1}
            />
            <Edges threshold={15} color={tier.edge} />
          </RoundedBox>
        ))}

        {/* Vertical Gold Spine */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 2.05, 32]} />
          <meshStandardMaterial color="#F0CE5A" metalness={0.96} roughness={0.12} />
        </mesh>

        {/* Orbiting Agentic Nodes */}
        <group ref={podsRef}>
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, idx) => (
            <group
              key={idx}
              position={[Math.cos(angle) * 1.55, 0.1 + idx * 0.22, Math.sin(angle) * 1.55]}
            >
              <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.07} smoothness={4}>
                <meshStandardMaterial
                  color={idx === 0 ? '#E6C245' : '#C4B5FD'}
                  metalness={0.82}
                  roughness={0.16}
                />
                <Edges threshold={15} color="#F5F4F8" />
              </RoundedBox>
            </group>
          ))}
        </group>
      </Float>
    </group>
  );
}

interface HeroStage3DProps {
  scrollProgress: number;
}

export function HeroStage3D({ scrollProgress }: HeroStage3DProps) {
  const [activeModel, setActiveModel] = useState<BlenderModelId>('compute');

  return (
    <div className="relative flex flex-col">
      {/* Open Unboxed 3D Canvas */}
      <div className="relative h-[270px] w-full sm:h-[380px] lg:h-[490px]">
        <Canvas
          camera={{ position: [3.0, 2.1, 3.85], fov: 37 }}
          dpr={[1.5, 2]}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.25,
            powerPreference: 'high-performance',
          }}
        >
          <Suspense fallback={null}>
            {/* Studio Softbox Lightformers for Maximum Bevel & Metallic Clarity */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer
                  form="rect"
                  intensity={4.5}
                  color="#FFFFFF"
                  scale={[12, 5, 1]}
                  position={[0, 5, -4]}
                />
                <Lightformer
                  form="rect"
                  intensity={3.6}
                  color="#E6C245"
                  scale={[9, 4, 1]}
                  position={[-5, 2, 4]}
                />
                <Lightformer
                  form="rect"
                  intensity={3.4}
                  color="#C4B5FD"
                  scale={[9, 4, 1]}
                  position={[5, 0, 4]}
                />
                <Lightformer
                  form="ring"
                  intensity={2.2}
                  color="#F5F4F8"
                  scale={[6, 6, 1]}
                  position={[0, -4, 2]}
                />
              </group>
            </Environment>

            <ambientLight intensity={0.55} />
            <directionalLight position={[5, 8, 5]} intensity={2.3} color="#FFFFFF" />
            <pointLight position={[-4, 3, 4]} intensity={2.6} color="#E6C245" />
            <pointLight position={[4, -1, -3]} intensity={2.4} color="#C4B5FD" />

            {activeModel === 'compute' && (
              <NeuralComputeCore scrollProgress={scrollProgress} />
            )}
            {activeModel === 'vault' && (
              <CryptographicVault scrollProgress={scrollProgress} />
            )}
            {activeModel === 'mesh' && (
              <AgenticCloudStack scrollProgress={scrollProgress} />
            )}

            <ContactShadows
              position={[0, -1.28, 0]}
              opacity={0.4}
              scale={6.5}
              blur={2.2}
              far={3}
              color="#000000"
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.8}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Minimal Floating Model Switcher (No Heavy Box) */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-end">
        {BLENDER_MODELS.map((model, idx) => {
          const active = model.id === activeModel;
          return (
            <button
              key={model.id}
              type="button"
              onClick={() => setActiveModel(model.id)}
              className={`border-b-2 pb-1.5 text-left transition-all ${
                active
                  ? 'border-[#D4AF37] text-[#F5F4F8]'
                  : 'border-transparent text-[#9B99AD] hover:text-[#C4B5FD]'
              }`}
            >
              <span className="text-xs font-semibold">
                0{idx + 1}. {model.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
