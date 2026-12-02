import { useMemo } from 'react';
import * as THREE from 'three';

interface GridProps {
  size: number;
  divisions: number;
  color?: string;
}

export function GridOverlay({
  size = 20,
  divisions = 20,
  color = '#444444',
}: GridProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const half = size / 2;
    const step = size / divisions;
    const verts: number[] = [];

    for (let i = 0; i <= divisions; i++) {
      const offset = -half + i * step;
      verts.push(-half, 0, offset, half, 0, offset);
      verts.push(offset, 0, -half, offset, 0, half);
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [size, divisions]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.4} />
    </lineSegments>
  );
}