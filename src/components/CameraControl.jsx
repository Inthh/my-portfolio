import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { easing } from 'maath';

export default function CameraControl({ children, aim, interactive }) {
    const group = useRef(null);

    useFrame(({ invalidate }, delta) => {
        if (interactive && group.current && easing.dampE(group.current.rotation, aim.current, 0.25, delta)) {
            invalidate();
        }
    });

    return <group ref={group} rotation={interactive ? undefined : [0, 0, 0]}>{children}</group>;
}
