import { WorldState } from '../types/world';
import { WorldAction } from './types';

export const DEFAULT_WORLD: WorldState = {
  entities: [],
  gridSize: 1,
  layers: ['ground', 'props', 'creatures', 'triggers'],
  visibleLayers: ['ground', 'props', 'creatures', 'triggers'],
};

export function worldReducer(world: WorldState, action: WorldAction): WorldState {
  switch (action.type) {
    case 'PLACE_ENTITY':
      return { ...world, entities: [...world.entities, action.entity] };

    case 'UPDATE_ENTITY':
      return {
        ...world,
        entities: world.entities.map((e) =>
          e.id === action.id ? { ...e, ...action.changes } : e,
        ),
      };

    case 'DELETE_ENTITY':
      return {
        ...world,
        entities: world.entities.filter((e) => e.id !== action.id),
      };

    case 'SET_GRID_SIZE':
      return { ...world, gridSize: action.size };

    case 'TOGGLE_LAYER': {
      const isVisible = world.visibleLayers.includes(action.layer);
      const visibleLayers = isVisible
        ? world.visibleLayers.filter((l) => l !== action.layer)
        : [...world.visibleLayers, action.layer];
      return { ...world, visibleLayers };
    }

    case 'IMPORT_STATE':
      return { ...action.state };

    default:
      return world;
  }
}