import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { World } from './World';
import { GridOverlay } from './Grid';
import { useWorld } from '../state/WorldProvider';

export type QualityPreset = 'low' | 'medium' | 'high';

const DPR_MAP: Record<QualityPreset, number | [number, number]> = {
  low: 1,
  medium: [1, 1.5],
  high: [1, 2],
};

export function Scene({ quality = 'medium' }: { quality?: QualityPreset }) {
  const { adminMode } = useWorld();

  return (
    <div style={{ width: '100%', height: 'calc(100vh - 150px)' }}>
      <Canvas
        dpr={DPR_MAP[quality]}
        camera={{ position: [5, 6, 8], fov: 50 }}
        gl={{ antialias: quality !== 'low' }}
      >
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={2}
          maxDistance={40}
          enabled={!adminMode}
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1.0} />
        <directionalLight position={[-3, 4, -3]} intensity={0.3} />
        <GridOverlay size={20} divisions={20} />
        <Suspense fallback={null}>
          <World />
        </Suspense>
      </Canvas>
    </div>
  );
}