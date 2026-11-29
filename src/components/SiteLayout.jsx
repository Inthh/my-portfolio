import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { profile } from '../content';
import Header from './Header';
import Footer from './Footer';

const titles = {
    '/': `${profile.name} | ${profile.headline}`,
    '/products': `Products | ${profile.name}`,
    '/blogs': `Writing | ${profile.name}`,
    '/contact': `Contact | ${profile.name}`,
};

export default function SiteLayout() {
    const { pathname, hash, key } = useLocation();
    const action = useNavigationType();
    const previousPath = useRef(pathname);
    const currentKey = useRef(key);
    const positions = useRef(new Map());
    const main = useRef(null);

    useLayoutEffect(() => {
        const original = window.history.scrollRestoration;
        window.history.scrollRestoration = 'manual';
        const saveScroll = () => positions.current.set(currentKey.current, window.scrollY);
        window.addEventListener('scroll', saveScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', saveScroll);
            window.history.scrollRestoration = original;
        };
    }, []);

    useLayoutEffect(() => {
        const samePage = previousPath.current === pathname;
        previousPath.current = pathname;
        currentKey.current = key;

        if (action === 'POP' && positions.current.has(key)) {
            if (!samePage) main.current?.focus({ preventScroll: true });
            window.scrollTo({ top: positions.current.get(key), behavior: 'instant' });
            return;
        }

        const target = hash && document.getElementById(hash.slice(1));
        if (target) {
            const heading = target.querySelector('[tabindex="-1"]');
            (heading ?? target).focus({ preventScroll: true });
            const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - padding;
            const smooth = samePage && action !== 'POP' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
            window.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
        } else {
            if (!samePage) main.current?.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [action, hash, key, pathname]);

    useEffect(() => {
        document.title = titles[pathname] ?? profile.name;
    }, [pathname]);

    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Header />
            <main id="main-content" ref={main} tabIndex={-1} className="site-main">
                <div className="route-content" key={pathname}><Outlet /></div>
            </main>
            <Footer />
        </>
    );
}
