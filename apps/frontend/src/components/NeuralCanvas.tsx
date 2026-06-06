"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralBuffer() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { mouse, viewport } = useThree();

  const count = 120;
  const maxDistance = 4.0;

  // Initialize particles spread inside a 3D box
  const [particles, velocities] = useMemo(() => {
    const pos = [];
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos.push(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 12
      );
      vel.push(
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008
      );
    }
    return [new Float32Array(pos), new Float32Array(vel)];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.getElapsedTime();

    // 1. Update particle position buffer
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Wrap around bounding box boundaries
      if (Math.abs(positions[i3]) > 10) velocities[i3] *= -1;
      if (Math.abs(positions[i3 + 1]) > 8) velocities[i3 + 1] *= -1;
      if (Math.abs(positions[i3 + 2]) > 6) velocities[i3 + 2] *= -1;

      // Mouse reaction: nudge nodes slightly away from mouse cursor projection in 3D
      const mouseX = (mouse.x * viewport.width) / 2;
      const mouseY = (mouse.y * viewport.height) / 2;
      const dx = positions[i3] - mouseX;
      const dy = positions[i3 + 1] - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2.5) {
        positions[i3] += (dx / (dist + 0.1)) * 0.015;
        positions[i3 + 1] += (dy / (dist + 0.1)) * 0.015;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // 2. Generate line connections dynamically based on proximity
    const linePositions = [];
    const lineColors = [];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x1 = positions[i3];
      const y1 = positions[i3 + 1];
      const z1 = positions[i3 + 2];

      for (let j = i + 1; j < count; j++) {
        const j3 = j * 3;
        const x2 = positions[j3];
        const y2 = positions[j3 + 1];
        const z2 = positions[j3 + 2];

        const dx = x1 - x2;
        const dy = y1 - y2;
        const dz = z1 - z2;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance) {
          linePositions.push(x1, y1, z1, x2, y2, z2);
          // Calculate opacity fading out with distance
          const alpha = (1 - dist / maxDistance) * 0.25;
          // Neon Cyan color: (0.0, 0.96, 1.0)
          lineColors.push(0.0, 0.96, 1.0, alpha);
          lineColors.push(0.0, 0.96, 1.0, alpha);
        }
      }
    }

    const lineGeom = linesRef.current.geometry;
    lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeom.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 4));
    lineGeom.computeBoundingSphere();
    lineGeom.computeBoundingBox();

    // Drift rotation of points and connecting lines
    pointsRef.current.rotation.y = time * 0.02;
    linesRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
    linesRef.current.rotation.x = time * 0.01;
  });

  return (
    <group>
      {/* Points (Nodes) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f5ff"
          size={0.12}
          sizeAttenuation
          transparent
          opacity={0.8}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Connection Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          transparent
          vertexColors
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function NeuralCanvas() {
  return (
    <div id="canvas-container" className="absolute inset-0 w-full h-full -z-10 pointer-events-none bg-surface-container-lowest/50">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.4} />
        <NeuralBuffer />
      </Canvas>
    </div>
  );
}
