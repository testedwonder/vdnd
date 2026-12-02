import { WorldState } from '../types/world';

const SNAPSHOT_VERSION = 1;

interface Snapshot {
  version: number;
  exportedAt: string;
  world: WorldState;
}

export function exportSnapshot(world: WorldState): string {
  const snap: Snapshot = {
    version: SNAPSHOT_VERSION,
    exportedAt: new Date().toISOString(),
    world,
  };
  return JSON.stringify(snap, null, 2);
}

export function importSnapshot(json: string): WorldState {
  const snap = JSON.parse(json) as Snapshot;
  if (snap.version !== SNAPSHOT_VERSION) {
    throw new Error(`Unsupported snapshot version: ${snap.version}`);
  }
  return snap.world;
}
