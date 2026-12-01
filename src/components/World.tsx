import React from 'react';
import { WorldState } from '../types/world';
import { Entity } from './Entity';

interface WorldProps {
  worldState: WorldState;
}

export function World({ worldState }: WorldProps) {
  // For now, we just render the entities based on the state.
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      {/* Floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="green" />
      </mesh>
      
      {worldState.entities.map((entity, index) => (
        <Entity key={entity.id} entity={entity} />
      ))}
    </>
  );
}
