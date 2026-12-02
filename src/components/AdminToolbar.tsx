import { useState, type CSSProperties } from 'react';
import { useWorld } from '../state/WorldProvider';
import { exportSnapshot, importSnapshot } from '../utils/exportImport';
import { EntityKind } from '../types/world';

const KINDS: EntityKind[] = ['prop', 'creature', 'trigger'];

export function AdminToolbar() {
  const { world, dispatch, undo, redo, canUndo, canRedo } = useWorld();
  const [activeKind, setActiveKind] = useState<EntityKind>('prop');

  const handleExport = () => {
    const json = exportSnapshot(world);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'world-snapshot.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = importSnapshot(String(reader.result));
          dispatch({ type: 'IMPORT_STATE', state: imported });
        } catch (err) {
          console.error('Failed to import snapshot:', err);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const btnStyle: CSSProperties = {
    padding: '6px 12px',
    fontSize: 13,
    cursor: 'pointer',
    border: '1px solid #555',
    borderRadius: 4,
    background: '#333',
    color: '#eee',
    margin: 0,
  };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        alignItems: 'center',
        padding: '8px 12px',
        background: '#1a1a2e',
        color: 'white',
        fontSize: 13,
      }}
    >
      <span style={{ fontWeight: 700, marginRight: 4 }}>Place:</span>
      {KINDS.map((k) => (
        <button
          key={k}
          style={{
            ...btnStyle,
            background: activeKind === k ? '#e67e22' : '#333',
            border: activeKind === k ? '#e67e22' : '#555',
          }}
          onClick={() => setActiveKind(k)}
        >
          {k}
        </button>
      ))}

      <span style={{ margin: '0 6px', color: '#666' }}>|</span>
      <button style={btnStyle} onClick={undo} disabled={!canUndo}>
        Undo
      </button>
      <button style={btnStyle} onClick={redo} disabled={!canRedo}>
        Redo
      </button>

      <span style={{ margin: '0 6px', color: '#666' }}>|</span>
      <button style={btnStyle} onClick={handleExport}>
        Export
      </button>
      <button style={btnStyle} onClick={handleImport}>
        Import
      </button>

      <span style={{ margin: '0 6px', color: '#666' }}>|</span>
      <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        Grid
        <select
          value={world.gridSize}
          onChange={(e) =>
            dispatch({ type: 'SET_GRID_SIZE', size: Number(e.target.value) })
          }
          style={{ ...btnStyle, padding: '4px 8px' }}
        >
          <option value={0.5}>0.5</option>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={5}>5</option>
        </select>
      </label>
    </div>
  );
}