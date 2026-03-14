import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Torus, Line } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Floating DNA Helix - animated double helix in 3D space
 */
function DNAHelix() {
  const groupRef = useRef();
  const strand1Points = [];
  const strand2Points = [];
  const bridgePositions = [];

  const segments = 40;
  const radius = 0.8;
  const height = 6;
  const turns = 3;

  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2 * turns;
    const y = (i / segments) * height - height / 2;
    strand1Points.push(new THREE.Vector3(Math.cos(t) * radius, y, Math.sin(t) * radius));
    strand2Points.push(new THREE.Vector3(Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius));
    if (i % 4 === 0) {
      bridgePositions.push(i);
    }
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Strand 1 */}
      <Line points={strand1Points} color="#14b8a6" lineWidth={2} />
      {/* Strand 2 */}
      <Line points={strand2Points} color="#0ea5e9" lineWidth={2} />
      
      {/* Base pairs (bridges) */}
      {bridgePositions.map((idx) => (
        <Line
          key={idx}
          points={[strand1Points[idx], strand2Points[idx]]}
          color="#7dd3fc"
          lineWidth={1}
          opacity={0.6}
          transparent
        />
      ))}

      {/* Nucleotide spheres on Strand 1 */}
      {strand1Points.filter((_, i) => i % 4 === 0).map((point, i) => (
        <Sphere key={`s1-${i}`} args={[0.08, 8, 8]} position={point}>
          <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={0.5} />
        </Sphere>
      ))}

      {/* Nucleotide spheres on Strand 2 */}
      {strand2Points.filter((_, i) => i % 4 === 0).map((point, i) => (
        <Sphere key={`s2-${i}`} args={[0.08, 8, 8]} position={point}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} />
        </Sphere>
      ))}
    </group>
  );
}

/**
 * Floating molecules around the scene
 */
function FloatingMolecule({ position, color }) {
  const ref = useRef();
  const speed = Math.random() * 0.3 + 0.2;
  const offset = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * speed;
      ref.current.rotation.z = state.clock.getElapsedTime() * speed * 0.7;
      ref.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.5 + offset) * 0.3;
    }
  });

  return (
    <group ref={ref} position={position}>
      <Sphere args={[0.15, 12, 12]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </Sphere>
      <Torus args={[0.3, 0.04, 8, 24]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} transparent opacity={0.7} />
      </Torus>
    </group>
  );
}

/**
 * Main DNA Canvas for Hero section
 */
export function DNACanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [3, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#14b8a6" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#0ea5e9" />
        <DNAHelix />
        <FloatingMolecule position={[-3, 1, -2]} color="#5eead4" />
        <FloatingMolecule position={[3, -1, -3]} color="#38bdf8" />
        <FloatingMolecule position={[-2, -2, -1]} color="#7dd3fc" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}

/**
 * Small rotating molecule for section decorations
 */
function SmallMolecule({ color = '#14b8a6' }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.8;
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.6;
    }
  });
  return (
    <group ref={ref}>
      <Sphere args={[0.3, 12, 12]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe />
      </Sphere>
      <Torus args={[0.6, 0.05, 8, 32]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} transparent opacity={0.6} />
      </Torus>
    </group>
  );
}

export function MoleculeCanvas({ color }) {
  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={1} color={color || '#14b8a6'} />
      <SmallMolecule color={color} />
    </Canvas>
  );
}
