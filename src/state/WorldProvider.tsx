import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
  type Dispatch,
} from 'react';
import { WorldState, Entity } from '../types/world';
import {
  worldReducer,
  DEFAULT_WORLD,
} from './reducer';
import {
  HistoryState,
  createHistory,
  pushHistory,
  undo as undoHistory,
  redo as redoHistory,
} from './history';
import type { WorldAction } from './types';

interface HistoryWrapper {
  history: HistoryState<WorldState>;
  selectedEntityId: string | null;
  adminMode: boolean;
}

type FullAction =
  | ({ type: WorldAction['type'] } & WorldAction)
  | { type: 'SET_SELECTED'; id: string | null }
  | { type: 'SET_ADMIN_MODE'; active: boolean }
  | { type: 'UNDO' }
  | { type: 'REDO' };

function appReducer(state: HistoryWrapper, action: FullAction): HistoryWrapper {
  switch (action.type) {
    case 'SET_SELECTED':
      return { ...state, selectedEntityId: action.id };

    case 'SET_ADMIN_MODE':
      return { ...state, adminMode: action.active };

    case 'UNDO': {
      const h = undoHistory(state.history);
      return { ...state, history: h, selectedEntityId: null };
    }

    case 'REDO': {
      const h = redoHistory(state.history);
      return { ...state, history: h, selectedEntityId: null };
    }

    default: {
      const nextWorld = worldReducer(state.history.present, action);
      if (nextWorld === state.history.present) return state;
      return {
        ...state,
        history: pushHistory(state.history, nextWorld),
      };
    }
  }
}

const initialState: HistoryWrapper = {
  history: createHistory(DEFAULT_WORLD),
  selectedEntityId: null,
  adminMode: false,
};

interface WorldContextValue {
  world: WorldState;
  selectedEntity: Entity | null;
  selectedEntityId: string | null;
  adminMode: boolean;
  canUndo: boolean;
  canRedo: boolean;
  dispatch: Dispatch<FullAction>;
  selectEntity: (id: string | null) => void;
  setAdminMode: (active: boolean) => void;
  undo: () => void;
  redo: () => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

export function WorldProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const selectEntity = useCallback(
    (id: string | null) => dispatch({ type: 'SET_SELECTED', id }),
    [],
  );
  const setAdminMode = useCallback(
    (active: boolean) => dispatch({ type: 'SET_ADMIN_MODE', active }),
    [],
  );
  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const redo = useCallback(() => dispatch({ type: 'REDO' }), []);

  const world = state.history.present;
  const selectedEntity =
    world.entities.find((e) => e.id === state.selectedEntityId) ?? null;

  const value: WorldContextValue = {
    world,
    selectedEntity,
    selectedEntityId: state.selectedEntityId,
    adminMode: state.adminMode,
    canUndo: state.history.past.length > 0,
    canRedo: state.history.future.length > 0,
    dispatch,
    selectEntity,
    setAdminMode,
    undo,
    redo,
  };

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

export function useWorld(): WorldContextValue {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error('useWorld must be used inside <WorldProvider>');
  return ctx;
}