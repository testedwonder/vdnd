export type Entity = {
  id: string;
  name: string;
  type: 'prop' | 'creature' | 'trigger';
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: { x: number; y: number; z: number };
  variant?: 'lowpoly' | 'chickxel';
  metadata: Record<string, any>;
};

export type WorldState = {
  entities: Entity[];
  gridSize: number;
  layers: string[];
};
