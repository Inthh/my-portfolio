import { Suspense, useCallback, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import useMediaQuery from '@mui/material/useMediaQuery';
import CameraControl from './CameraControl';
import ComputerTable from './ComputerTable';

function supportsWebGL() {
    try {
        const context = document.createElement('canvas').getContext('webgl2');
        context?.getExtension('WEBGL_lose_context')?.loseContext();
        return Boolean(context);
    } catch {
        return false;
    }
}

export default function DeskViewer() {
    const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
    const compact = useMediaQuery('(max-width: 640px)');
    const finePointer = useMediaQuery('(pointer: fine)');
    const [available] = useState(supportsWebGL);
    const [loaded, setLoaded] = useState(false);
    const aim = useRef([0, 0, 0]);
    const renderFrame = useRef(null);
    const markLoaded = useCallback(() => setLoaded(true), []);
    const interactive = finePointer && !compact && !reduced;

    const moveCamera = (event) => {
        if (!interactive || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        aim.current = [((event.clientY - bounds.top) / bounds.height - 0.5) / 2, ((event.clientX - bounds.left) / bounds.width - 0.5) / 2, 0];
        renderFrame.current?.();
    };
    const resetCamera = () => {
        aim.current = [0, 0, 0];
        renderFrame.current?.();
    };

    return (
        <div className="desk-viewer">
            {available ? (
                <div className="desk-canvas" onPointerMove={moveCamera} onPointerLeave={resetCamera}>
                    <div className="desk-scene" role="img" aria-label="3D model of a low-poly computer workstation">
                        <Canvas
                            camera={{ position: [0, 0, compact ? 35 : 26], fov: 44 }}
                            dpr={[1, 1.5]}
                            frameloop="demand"
                            onCreated={({ invalidate }) => { renderFrame.current = invalidate; }}
                        >
                            <Suspense fallback={null}>
                                <CameraControl aim={aim} interactive={interactive}>
                                    <ComputerTable rotation={[0.15, 0, 0]} scale={0.083} position={[0, -3.6, 0]} onReady={markLoaded} />
                                </CameraControl>
                                <ambientLight intensity={1.5} />
                                <directionalLight position={[10, 10, 20]} intensity={2.2} />
                            </Suspense>
                        </Canvas>
                    </div>
                    {!loaded && <p className="desk-status desk-loading" role="status">Loading 3D model…</p>}
                </div>
            ) : <p className="desk-status">The interactive model needs WebGL. You can still view it on Sketchfab.</p>}
            <p className="desk-credit">
                <a href="https://sketchfab.com/3d-models/low-poly-computer-desk-646ed84ecd9d40089c31d94f79334ca5" target="_blank" rel="noopener noreferrer">Low Poly Computer Desk</a> by Nyangire · CC BY 4.0
            </p>
        </div>
    );
}
