import { useWorld } from '../state/WorldProvider';

export function LayerPanel() {
  const { world, dispatch } = useWorld();

  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        padding: '6px 12px',
        background: '#1a1a2e',
        color: 'white',
        fontSize: 13,
      }}
    >
      <span style={{ fontWeight: 700 }}>Layers:</span>
      {world.layers.map((layer) => {
        const visible = world.visibleLayers.includes(layer);
        return (
          <button
            key={layer}
            onClick={() => dispatch({ type: 'TOGGLE_LAYER', layer })}
            style={{
              padding: '4px 10px',
              fontSize: 12,
              cursor: 'pointer',
              border: visible ? '1px solid #27ae60' : '1px solid #555',
              borderRadius: 3,
              background: visible ? '#1a3a2a' : '#222',
              color: visible ? '#2ecc71' : '#888',
            }}
          >
            {layer}
          </button>
        );
      })}
    </div>
  );
}