import { useRef, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Entity as EntityType } from '../types/world';
import { useWorld } from '../state/WorldProvider';

const KIND_COLORS: Record<EntityType['kind'], string> = {
  prop: '#e8a735',
  creature: '#c0392b',
  trigger: '#27ae60',
};

interface EntityMeshProps {
  entity: EntityType;
}

export function EntityMesh({ entity }: EntityMeshProps) {
  const { selectedEntityId, adminMode, selectEntity } = useWorld();
  const isSelected = selectedEntityId === entity.id;
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current && !isSelected && entity.kind === 'prop') {
      meshRef.current.rotation.y += 0.003;
    }
  });

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      if (adminMode) selectEntity(entity.id);
    },
    [adminMode, entity.id, selectEntity],
  );

  const color = isSelected ? '#ffffff' : KIND_COLORS[entity.kind];

  return (
    <group
      position={[entity.position.x, entity.position.y, entity.position.z]}
      rotation={[entity.rotation.x, entity.rotation.y, entity.rotation.z]}
      scale={[entity.scale.x, entity.scale.y, entity.scale.z]}
    >
      <mesh ref={meshRef} onClick={handleClick}>
        {entity.kind === 'creature' ? (
          <sphereGeometry args={[0.5, 16, 16]} />
        ) : entity.kind === 'trigger' ? (
          <torusGeometry args={[0.4, 0.1, 8, 24]} />
        ) : (
          <boxGeometry args={[1, 1, 1]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive={isSelected ? '#ffffff' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>
      {isSelected && (
        <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.9, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}