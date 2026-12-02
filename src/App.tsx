import { Suspense } from 'react';
import { WorldProvider, useWorld } from './state/WorldProvider';
import { Scene } from './components/Scene';
import { ModeToggle } from './components/ModeToggle';
import { AdminToolbar } from './components/AdminToolbar';
import { EntityInspector } from './components/EntityInspector';
import { LayerPanel } from './components/LayerPanel';

function AppInner() {
  const { adminMode } = useWorld();

  return (
    <div
      style={{
        fontFamily: 'system-ui, sans-serif',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: '#0f0f1a',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 16px',
          background: '#16213e',
          color: 'white',
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <h1 style={{ fontSize: 18, margin: 0 }}>Retro 5e Worldbuilder</h1>
        <ModeToggle />
      </header>

      {adminMode && (
        <>
          <AdminToolbar />
          <LayerPanel />
        </>
      )}

      <main style={{ flex: 1, position: 'relative', minHeight: 0 }}>
        <Suspense fallback={<div style={{ color: '#888', padding: 20 }}>Loading scene...</div>}>
          <Scene />
        </Suspense>
      </main>

      {adminMode && (
        <footer
          style={{
            padding: 0,
            background: '#1a1a2e',
            borderTop: '1px solid #333',
            flexShrink: 0,
            maxHeight: 200,
            overflowY: 'auto',
          }}
        >
          <EntityInspector />
        </footer>
      )}

      {!adminMode && (
        <footer
          style={{
            padding: '6px 16px',
            background: '#16213e',
            color: '#888',
            fontSize: 12,
            flexShrink: 0,
          }}
        >
          Free Mode - Drag to orbit - Scroll to zoom
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <WorldProvider>
      <AppInner />
    </WorldProvider>
  );
}