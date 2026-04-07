import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

/* ── Animated distorted sphere ── */
function HeroSphere() {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.12;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.18;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.2}>
      <Sphere ref={meshRef} args={[1.6, 128, 128]}>
        <MeshDistortMaterial
          color="#6366f1"
          attach="material"
          distort={0.55}
          speed={2.5}
          roughness={0.1}
          metalness={0.8}
          emissive="#4338ca"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
}

/* ── Floating particles ── */
function Particles({ count = 200 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#8b5cf6"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Floating rings ── */
function Ring({ radius, color, speed, phase }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime() * speed + phase;
      ref.current.rotation.x = t * 0.5;
      ref.current.rotation.z = t * 0.3;
    }
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.03, 16, 100]} />
      <meshStandardMaterial color={color} transparent opacity={0.4} wireframe />
    </mesh>
  );
}

export default function Scene3D({ isDark = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 55 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a5b4fc" />
      <pointLight position={[-5, -5, -5]} intensity={0.6} color="#ec4899" />
      <pointLight position={[5, -3, 2]} intensity={0.5} color="#22d3ee" />

      <Stars radius={80} depth={50} count={1500} factor={3} saturation={0} fade speed={0.6} />
      <Particles />
      <HeroSphere />
      <Ring radius={2.6} color="#6366f1" speed={0.4} phase={0} />
      <Ring radius={3.2} color="#8b5cf6" speed={0.25} phase={2} />
      <Ring radius={3.9} color="#22d3ee" speed={0.15} phase={4} />
    </Canvas>
  );
}
