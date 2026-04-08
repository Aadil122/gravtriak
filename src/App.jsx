import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ScrollControls } from '@react-three/drei';
import Scene from './components/Scene';
import UIOverlay from './components/UIOverlay';
import { Activity } from 'lucide-react';

const Navbar = () => (
  <nav className="nav-bar glass-panel nav-override">
    <div className="brand-logo">
      <Activity color="#e91e63" size={28} />
      <span className="brand-text">Dental Care by Dr. Saba</span>
    </div>
    <ul className="nav-links">
      <li><a href="#services" style={{ pointerEvents: 'auto' }}>Services</a></li>
      <li><a href="#about" style={{ pointerEvents: 'auto' }}>About</a></li>
      <li><a href="#location" style={{ pointerEvents: 'auto' }}>Location</a></li>
      <li className="nav-cta-item">
        <button className="btn-primary" style={{ padding: '8px 20px', pointerEvents: 'auto' }}>
          Book
        </button>
      </li>
    </ul>
  </nav>
);

function App() {
  return (
    <>
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <color attach="background" args={['#fff5f8']} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="city" />
          
          {/* ScrollControls allows us to map scroll position to 3D animations */}
          <ScrollControls pages={5} damping={0.25}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
            {/* The HTML overlay runs inside ScrollControls so it moves with the scroll */}
            <UIOverlay />
          </ScrollControls>
        </Canvas>
      </div>
      <Navbar />
    </>
  );
}

export default App;
