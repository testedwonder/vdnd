import { useWorld } from '../state/WorldProvider';

export function ModeToggle() {
  const { adminMode, setAdminMode } = useWorld();

  return (
    <button
      onClick={() => setAdminMode(!adminMode)}
      style={{
        padding: '8px 16px',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        border: 'none',
        borderRadius: 4,
        background: adminMode ? '#e74c3c' : '#2c3e50',
        color: 'white',
        minWidth: 120,
      }}
    >
      {adminMode ? 'Exit Admin' : 'Admin Mode'}
    </button>
  );
}