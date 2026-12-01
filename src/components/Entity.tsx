import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Entity as EntityType } from '../types/world';

interface EntityProps {
  entity: EntityType;
}

export function Entity({ entity }: EntityProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Simple rotation animation for visual feedback that it's loaded
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group 
      position={[entity.position.x, entity.position.y, entity.position.z]} 
      rotation={[entity.rotation.x, entity.rotation.y, entity.rotation.z]}
      scale={[entity.scale.x, entity.scale.y, entity.scale.z]}
    >
      <mesh ref={meshRef}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </group>
  );
}
