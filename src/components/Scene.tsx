import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { World } from './World';
import { WorldState } from '../types/world';

interface SceneProps {
  worldState: WorldState;
}

export function Scene({ worldState }: SceneProps) {
  return (
    <div style={{ width: '100%', height: 'calc(100vh - 150px)' /* Reserve space for UI */ }}>
      <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
        {/* Controls for manual camera movement (key for admin/viewing) */}
        <OrbitControls enableDamping dampingFactor={0.05} />
        
        {/* Lighting and environment */}
        <Environment preset="city" />
        
        {/* World Content */}
        <World worldState={worldState} />

        {/* Background helper light */}
        <Suspense fallback={null}>
            {/* Placeholder for future loading states */}
        </Suspense>
      </Canvas>
    </div>
  );
}
