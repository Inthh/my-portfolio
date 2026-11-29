import { useRef } from 'react';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { Link } from 'react-router-dom';
import { MagneticContent } from './Interaction';
import { profile } from '../content';

const pointerQuery = '(min-width: 921px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export default function Hero() {
    const scene = useRef(null);

    const moveScene = (event) => {
        if (event.pointerType !== 'mouse' || !window.matchMedia(pointerQuery).matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
        const dy = (event.clientY - bounds.top) / bounds.height - 0.5;
        const style = scene.current.style;
        style.setProperty('--scene-x', (dx * 34) + 'px');
        style.setProperty('--scene-y', (dy * 29) + 'px');
        style.setProperty('--scene-tilt-x', (dy * -11) + 'deg');
        style.setProperty('--scene-tilt-y', (dx * 11) + 'deg');
    };

    const resetScene = () => {
        const style = scene.current.style;
        for (const property of ['--scene-x', '--scene-y', '--scene-tilt-x', '--scene-tilt-y']) {
            style.removeProperty(property);
        }
    };

    return (
        <section className="hero" onPointerMove={moveScene} onPointerLeave={resetScene} aria-labelledby="hero-heading">
            <div className="hero-grid" aria-hidden="true" />
            <div className="wrap hero-inner">
                <div className="hero-copy">
                    <p className="eyebrow hero-eyebrow"><span /> {profile.name} <span className="hero-label-divider" /> {profile.headline}</p>
                    <h1 id="hero-heading" className="hero-title">
                        <span className="hero-line"><span>Engineered</span></span>{' '}
                        <span className="hero-line"><span className="gradient-text">to scale.</span></span>
                    </h1>
                    <p className="hero-description">{profile.summary}</p>
                    <div className="hero-actions">
                        <Link to="/#work" className="button button-primary"><MagneticContent>Explore my work</MagneticContent></Link>
                        <Link to="/contact" className="button button-secondary">Get in touch</Link>
                    </div>
                </div>

                <div className="hero-stage" aria-hidden="true">
                    <div className="hero-parallax">
                        <div className="hero-halo" />
                        <div className="hero-orbit hero-orbit-outer" />
                        <div className="hero-orbit hero-orbit-inner" />
                        <div className="hero-axis" />
                        <div className="hero-art" ref={scene}>
                            <img
                                src="/media/hero-core.webp"
                                srcSet="/media/hero-core-small.webp 560w, /media/hero-core.webp 960w"
                                sizes="(max-width: 640px) 100vw, (max-width: 920px) 520px, 620px"
                                width="960"
                                height="960"
                                fetchPriority="high"
                                alt=""
                            />
                        </div>
                        <i className="hero-spark spark-one" />
                        <i className="hero-spark spark-two" />
                        <i className="hero-spark spark-three" />
                        <i className="hero-spark spark-four" />
                        <div className="scene-cross cross-one" />
                        <div className="scene-cross cross-two" />
                    </div>
                </div>

                <div className="hero-bottom">
                    <Link to="/#work" className="scroll-link"><KeyboardArrowDownRounded /> <span>Scroll to explore</span></Link>
                    <div className="hero-indicator" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
                </div>
            </div>
        </section>
    );
}
