import { useEffect, useRef, useState } from 'react';

export function Reveal({ as = 'div', children, className }) {
    const Element = as;
    const element = useRef(null);
    const [pending, setPending] = useState(false);

    useEffect(() => {
        const node = element.current;
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!node || preference.matches || !('IntersectionObserver' in window)) return;
        if (node.getBoundingClientRect().top < window.innerHeight) return;

        setPending(true);
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setPending(false);
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -6% 0px' });
        observer.observe(node);
        const handlePreference = () => {
            if (preference.matches) {
                setPending(false);
                observer.disconnect();
            }
        };
        preference.addEventListener('change', handlePreference);

        return () => {
            observer.disconnect();
            preference.removeEventListener('change', handlePreference);
        };
    }, []);

    return <Element ref={element} className={className} data-reveal={pending ? 'pending' : 'visible'}>{children}</Element>;
}

const magneticQuery = '(pointer: fine) and (prefers-reduced-motion: no-preference)';

export function MagneticContent({ children }) {
    return (
        <span className="magnetic-target"
            onPointerMove={(event) => {
                if (event.pointerType !== 'mouse' || !window.matchMedia(magneticQuery).matches) return;
                const { currentTarget: target, clientX, clientY } = event;
                const bounds = target.getBoundingClientRect();
                target.style.setProperty('--magnet-x', ((clientX - bounds.left - bounds.width / 2) * 0.10) + 'px');
                target.style.setProperty('--magnet-y', ((clientY - bounds.top - bounds.height / 2) * 0.15) + 'px');
            }}
            onPointerLeave={({ currentTarget: target }) => {
                target.style.removeProperty('--magnet-x');
                target.style.removeProperty('--magnet-y');
            }}
        >
            <span className="magnetic-content">{children}</span>
        </span>
    );
}
