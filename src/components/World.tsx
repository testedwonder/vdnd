import { useCallback, useRef } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { useWorld } from '../state/WorldProvider';
import { EntityMesh } from './Entity';
import { snapToGrid } from '../utils/grid';
import { Entity, EntityKind, EntityLayer } from '../types/world';

const KIND_TO_LAYER: Record<EntityKind, EntityLayer> = {
  prop: 'props',
  creature: 'creatures',
  trigger: 'triggers',
};

let entityCounter = 0;

function makeEntity(position: [number, number, number], kind: EntityKind): Entity {
  entityCounter += 1;
  return {
    id: `e_${Date.now()}_${entityCounter}`,
    name: `${kind}-${entityCounter}`,
    kind,
    layer: KIND_TO_LAYER[kind],
    position: { x: position[0], y: position[1], z: position[2] },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    variant: 'lowpoly',
    assetId: `asset_${kind}`,
    metadata: { owner: 'DM' },
  };
}

export function World() {
  const { world, adminMode, dispatch, selectEntity } = useWorld();
  const activeKindRef = useRef<EntityKind>('prop');

  const handleGroundClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      if (!adminMode) {
        selectEntity(null);
        return;
      }
      const snapped = snapToGrid(
        { x: e.point.x, y: 0, z: e.point.z },
        world.gridSize,
      );
      const entity = makeEntity(
        [snapped.x, snapped.y, snapped.z],
        activeKindRef.current,
      );
      dispatch({ type: 'PLACE_ENTITY', entity });
      selectEntity(entity.id);
    },
    [adminMode, world.gridSize, dispatch, selectEntity],
  );

  const visibleEntities = world.entities.filter((e) =>
    world.visibleLayers.includes(e.layer),
  );

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        onClick={handleGroundClick}
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#2d5a27" />
      </mesh>

      {visibleEntities.map((entity) => (
        <EntityMesh key={entity.id} entity={entity} />
      ))}
    </group>
  );
}