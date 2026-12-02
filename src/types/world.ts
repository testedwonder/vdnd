export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export type EntityKind = 'prop' | 'creature' | 'trigger';
export type EntityLayer = 'ground' | 'props' | 'creatures' | 'triggers';
export type AssetVariant = 'lowpoly' | 'chickxel';

export interface Entity {
  id: string;
  name: string;
  kind: EntityKind;
  layer: EntityLayer;
  position: Vec3;
  rotation: Vec3;
  scale: Vec3;
  variant: AssetVariant;
  assetId: string;
  metadata: Record<string, string | number | boolean>;
}

export interface WorldState {
  entities: Entity[];
  gridSize: number;
  layers: EntityLayer[];
  visibleLayers: EntityLayer[];
}
