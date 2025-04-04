import { useFrame } from '@react-three/fiber';
import React, { useRef } from 'react';
import { easing } from 'maath';

function CameraControl({ children, isMobile }) {
    const groupRef = useRef();

    useFrame((state, delta) => {
        // Smoothly damping the camera position
        easing.damp3(
            state.camera.position,
            [0, 0, 30], // Target position
            0.25, // Damping strength
            delta // Time delta
        );

        // Apply rotation based on pointer position if not on mobile
        if (!isMobile) {
            // Adjusting rotation on both vertical and horizontal axes
            easing.dampE(
                groupRef.current.rotation,
                [
                    -state.pointer.y / 5, // Vertical rotation
                    -state.pointer.x / 5, // Horizontal rotation
                    0
                ],
                0.25, // Damping strength
                delta // Time delta
            );
        }
    });

    return (
        <group ref={groupRef}>
            {children}
        </group>
    );
}

export default CameraControl;