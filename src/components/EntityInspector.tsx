import { type CSSProperties } from 'react';
import { useWorld } from '../state/WorldProvider';
import { Vec3, Entity } from '../types/world';

interface InspectorFieldProps {
  label: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
}

function InspectorField({ label, value, step = 0.1, onChange }: InspectorFieldProps) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
      <span style={{ width: 14, textAlign: 'center', color: '#aaa' }}>{label}</span>
      <input
        type="number"
        value={Number(value.toFixed(2))}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: 70,
          padding: '4px 6px',
          border: '1px solid #555',
          borderRadius: 3,
          background: '#222',
          color: '#eee',
          fontSize: 13,
        }}
      />
    </label>
  );
}

function Vec3Row({
  label,
  vec,
  step,
  onChange,
}: {
  label: string;
  vec: Vec3;
  step?: number;
  onChange: (v: Vec3) => void;
}) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
      <span style={{ fontSize: 13, color: '#ccc', width: 70 }}>{label}</span>
      <InspectorField label="X" value={vec.x} step={step} onChange={(x) => onChange({ ...vec, x })} />
      <InspectorField label="Y" value={vec.y} step={step} onChange={(y) => onChange({ ...vec, y })} />
      <InspectorField label="Z" value={vec.z} step={step} onChange={(z) => onChange({ ...vec, z })} />
    </div>
  );
}

export function EntityInspector() {
  const { selectedEntity, dispatch, selectEntity, world } = useWorld();

  if (!selectedEntity) {
    return (
      <div style={{ padding: 12, fontSize: 13, color: '#888' }}>
        Select an entity in Admin mode to edit it.
      </div>
    );
  }

  const update = (changes: Partial<Entity>) =>
    dispatch({ type: 'UPDATE_ENTITY', id: selectedEntity.id, changes });

  const handleDelete = () => {
    dispatch({ type: 'DELETE_ENTITY', id: selectedEntity.id });
    selectEntity(null);
  };

  const panelStyle: CSSProperties = {
    padding: 12,
    background: '#1a1a2e',
    color: 'white',
    fontSize: 13,
    minWidth: 260,
  };

  return (
    <div style={panelStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <strong>{selectedEntity.name}</strong>
        <span style={{ color: '#888', fontSize: 12 }}>
          {selectedEntity.kind} / {selectedEntity.layer}
        </span>
      </div>

      <Vec3Row
        label="Position"
        vec={selectedEntity.position}
        step={world.gridSize}
        onChange={(position) => update({ position })}
      />
      <Vec3Row
        label="Rotation"
        vec={selectedEntity.rotation}
        step={Math.PI / 12}
        onChange={(rotation) => update({ rotation })}
      />
      <Vec3Row
        label="Scale"
        vec={selectedEntity.scale}
        step={0.1}
        onChange={(scale) => update({ scale })}
      />

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          Kind
          <select
            value={selectedEntity.kind}
            onChange={(e) => update({ kind: e.target.value as Entity['kind'] })}
            style={{
              padding: '4px 8px',
              background: '#222',
              color: '#eee',
              border: '1px solid #555',
              borderRadius: 3,
            }}
          >
            <option value="prop">prop</option>
            <option value="creature">creature</option>
            <option value="trigger">trigger</option>
          </select>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          Layer
          <select
            value={selectedEntity.layer}
            onChange={(e) => update({ layer: e.target.value as Entity['layer'] })}
            style={{
              padding: '4px 8px',
              background: '#222',
              color: '#eee',
              border: '1px solid #555',
              borderRadius: 3,
            }}
          >
            {world.layers.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </label>
      </div>

      <button
        onClick={handleDelete}
        style={{
          marginTop: 10,
          padding: '6px 14px',
          background: '#c0392b',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
          fontSize: 13,
          width: '100%',
        }}
      >
        Delete Entity
      </button>
    </div>
  );
}