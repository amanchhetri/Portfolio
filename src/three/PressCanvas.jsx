import { Component, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { useReducedMotionPref } from '../lib/lenisContext';
import { input } from './input';

// If WebGL is unavailable the page still works; the 3D objects just don't draw.
class CanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Views only repaint their own box, so wipe the whole canvas first each
// frame; otherwise a view that scrolls away leaves its last picture behind.
function ClearFrame() {
  useFrame(({ gl }) => {
    gl.setScissorTest(false);
    gl.clear(true, true, true);
  }, -1);
  return null;
}

// One WebGL canvas for the whole page. Sections place <View>s in the DOM and
// this canvas draws each one inside that element's box.
export default function PressCanvas() {
  const reduced = useReducedMotionPref();

  useEffect(() => {
    input.reduced = reduced;
  }, [reduced]);

  useEffect(() => {
    const onMove = (e) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <CanvasBoundary>
      <Canvas
        aria-hidden="true"
        eventSource={document.getElementById('root')}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 30,
        }}>
        <ClearFrame />
        <View.Port />
      </Canvas>
    </CanvasBoundary>
  );
}
