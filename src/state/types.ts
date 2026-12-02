import { Entity, WorldState } from '../types/world';

export type WorldAction =
  | { type: 'PLACE_ENTITY'; entity: Entity }
  | { type: 'UPDATE_ENTITY'; id: string; changes: Partial<Entity> }
  | { type: 'DELETE_ENTITY'; id: string }
  | { type: 'SET_GRID_SIZE'; size: number }
  | { type: 'TOGGLE_LAYER'; layer: WorldState['layers'][number] }
  | { type: 'IMPORT_STATE'; state: WorldState };