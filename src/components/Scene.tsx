import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { World } from './World';
import { WorldState } from '../types/world';

interface SceneProps {
  worldState: WorldState;
}

export function Scene({ worldState }: SceneProps) {
  return (
    <div style={{ width: '100%', height: 'calc(100vh - 150px)' }}>
      <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
        <OrbitControls enableDamping dampingFactor={0.05} />
        <Environment preset="city" />
        <World worldState={worldState} />
        <Suspense fallback={null}>
        </Suspense>
      </Canvas>
    </div>
  );
}
