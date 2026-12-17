'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const NODE_COORDS: [number, number, number][] = [
  [-2.4, 0.8, 0],
  [-1.2, -0.7, 0.6],
  [0, 0.9, -0.4],
  [1.2, -0.6, 0.5],
  [2.4, 0.7, 0],
];

function PipelineTopology({ activeNode }: { activeNode: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const connections = useMemo(
    () => [
      [NODE_COORDS[0], NODE_COORDS[1]],
      [NODE_COORDS[1], NODE_COORDS[2]],
      [NODE_COORDS[2], NODE_COORDS[3]],
      [NODE_COORDS[3], NODE_COORDS[4]],
      [NODE_COORDS[0], NODE_COORDS[2]],
      [NODE_COORDS[2], NODE_COORDS[4]],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.16 + state.pointer.x * 0.18;
      groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.08 + state.pointer.y * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {connections.map((pair, idx) => (
        <Line
          key={idx}
          points={pair}
          color={idx <= activeNode ? '#D4AF37' : '#C4B5FD'}
          lineWidth={idx <= activeNode ? 1.8 : 0.9}
          transparent
          opacity={idx <= activeNode ? 0.9 : 0.28}
        />
      ))}

      {NODE_COORDS.map((pos, idx) => {
        const isActive = idx === activeNode;
        return (
          <group key={idx} position={pos}>
            <mesh scale={isActive ? 1.25 : 1}>
              <octahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial
                color={isActive ? '#D4AF37' : '#15141F'}
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
            <mesh scale={isActive ? 1.48 : 1.15}>
              <octahedronGeometry args={[0.28, 0]} />
              <meshBasicMaterial
                color={isActive ? '#D4AF37' : '#C4B5FD'}
                wireframe
                transparent
                opacity={isActive ? 0.9 : 0.38}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Architecture3D({ activeNode }: { activeNode: number }) {
  return (
    <div className="h-[210px] w-full overflow-hidden rounded-2xl border border-[rgba(196,181,253,0.14)] bg-[#070709] sm:h-[260px]">
      <Canvas camera={{ position: [0, 0.2, 4.8], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={2} color="#C4B5FD" />
        <pointLight position={[0, 1, 3]} intensity={2.2} color="#D4AF37" />
        <PipelineTopology activeNode={activeNode} />
      </Canvas>
    </div>
  );
}
