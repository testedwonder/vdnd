import { Vec3 } from '../types/world';

export function snapToGrid(v: Vec3, gridSize: number): Vec3 {
  return {
    x: Math.round(v.x / gridSize) * gridSize,
    y: Math.round(v.y / gridSize) * gridSize,
    z: Math.round(v.z / gridSize) * gridSize,
  };
}

export function snapAngle(angle: number, stepDeg = 15): number {
  const step = (stepDeg * Math.PI) / 180;
  return Math.round(angle / step) * step;
}
