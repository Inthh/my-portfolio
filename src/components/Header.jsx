import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import CloseRounded from '@mui/icons-material/CloseRounded';
import MenuRounded from '@mui/icons-material/MenuRounded';
import { profile } from '../content';

const links = [
    { to: '/#work', label: 'Work' },
    { to: '/#about', label: 'About' },
    { to: '/products', label: 'Products' },
    { to: '/blogs', label: 'Writing' },
];

export default function Header() {
    const [expanded, setExpanded] = useState(false);
    const toggle = useRef(null);
    const { pathname, hash, key } = useLocation();
    const lastLocation = useRef(key);

    useEffect(() => {
        if (lastLocation.current !== key) {
            lastLocation.current = key;
            setExpanded(false);
        }
    }, [key]);

    return (
        <header className="site-header">
            <div className="wrap header-inner" onKeyDown={(event) => {
                if (event.key === 'Escape' && expanded) {
                    setExpanded(false);
                    toggle.current?.focus();
                }
            }}>
                <Link to="/" className="brand" aria-label={`${profile.name} home`}>
                    <span className="brand-symbol" aria-hidden="true"><span /></span>
                    <span>{profile.givenName}<span className="brand-dot">.</span></span>
                </Link>
                <button
                    type="button"
                    className="menu-toggle"
                    ref={toggle}
                    aria-expanded={expanded}
                    aria-controls="primary-navigation"
                    aria-label={expanded ? 'Close navigation' : 'Open navigation'}
                    onClick={() => setExpanded(!expanded)}
                >
                    {expanded ? <CloseRounded /> : <MenuRounded />}
                </button>
                <nav id="primary-navigation" className={expanded ? 'site-nav is-open' : 'site-nav'} aria-label="Primary">
                    <div className="nav-links">
                        {links.map(({ to, label }) => to.startsWith('/#') ? (
                            <Link
                                key={to}
                                to={to}
                                aria-current={pathname === '/' && hash === to.slice(1) ? 'location' : undefined}
                                onClick={() => setExpanded(false)}
                            >
                                {label}
                            </Link>
                        ) : (
                            <NavLink key={to} to={to} onClick={() => setExpanded(false)}>{label}</NavLink>
                        ))}
                    </div>
                    <NavLink className="button button-nav" to="/contact" onClick={() => setExpanded(false)}>
                        Get in touch
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}
