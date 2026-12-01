import React, { Suspense } from 'react';
import { WorldState } from './types/world';
import { Scene } from './components/Scene';
import { Entity } from './components/Entity';

function App() {
  // Placeholder World State for development
  const placeholderWorldState: WorldState = {
    entities: [
      {
        id: 'e1',
        name: 'Starting Point',
        type: 'prop',
        position: { x: 0, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 1, y: 1, z: 1 },
        variant: 'lowpoly',
        metadata: { owner: 'DM' }
      }
    ],
    gridSize: 10,
    layers: ['ground', 'props']
  };

  return (
    <div style={{ fontFamily: 'sans-serif', width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header/UI Controls Placeholder */}
      <header style={{ padding: '10px', background: '#333', color: 'white', zIndex: 10 }}>
        <h1>Retro 5e Worldbuilder</h1>
        <p>Phase 2: Canvas & Admin Controls (Needs implementation)</p>
      </header>

      {/* Canvas Area (The 3D View) */}
      <main style={{ flexGrow: 1, position: 'relative' }}>
        <Suspense fallback={null}>
          <Scene worldState={placeholderWorldState} />
        </Suspense>
      </main>

      {/* Footer/Info Bar Placeholder */}
      <footer style={{ padding: '10px', background: '#ddd', borderTop: '1px solid #ccc' }}>
        <p>Status: Ready for Camera Controls & Admin Placement Logic.</p>
      </footer>
    </div>
  );
}

export default App;
