import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
import StorageOutlined from '@mui/icons-material/StorageOutlined';
import { contact, experience, profile, projects, services } from '../content';
import Experience from '../components/Experience';
import Expertise from '../components/Expertise';
import Hero from '../components/Hero';
import { MagneticContent, Reveal } from '../components/Interaction';
import Project from '../components/Project';
import SectionHeading from '../components/SectionHeading';

const DeskViewer = lazy(() => import('../components/DeskViewer'));
const serviceIcons = [AccountTreeOutlined, HubOutlined, StorageOutlined];

export default function Home() {
    const [deskOpen, setDeskOpen] = useState(false);

    return (
        <>
            <Hero />

            <section id="work" className="section section-work wrap" aria-labelledby="work-heading">
                <Reveal className="section-header">
                    <SectionHeading label="Portfolio" title="Selected work" description="Enterprise data platforms, browser security, and real-time safety systems I’ve helped build." id="work-heading" />
                    <Link to="/products" className="button button-secondary">View products</Link>
                </Reveal>
                <div className="project-list">
                    {projects.map((project) => <Project key={project.title} project={project} />)}
                </div>
            </section>

            <section id="about" className="section section-about" aria-labelledby="about-heading">
                <div className="wrap">
                    <Reveal className="about-layout">
                        <div className="about-portrait">
                            <img src={contact.imageUrl} alt={profile.name} width="512" height="680" loading="lazy" decoding="async" />
                        </div>
                        <div className="about-copy">
                            <SectionHeading label="About me" title={`Hi, I’m ${profile.givenName}.`} id="about-heading" />
                            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                            <div className="inline-links">
                                <Link to="/#experience">Experience &amp; education</Link>
                                <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                            </div>
                        </div>
                    </Reveal>
                    <details className="workstation" onToggle={(event) => setDeskOpen(event.currentTarget.open)}>
                        <summary>Interactive 3D workstation</summary>
                        {deskOpen && (
                            <Suspense fallback={<p className="desk-status" role="status">Loading the 3D workstation…</p>}>
                                <DeskViewer />
                            </Suspense>
                        )}
                    </details>
                </div>
            </section>

            <section id="skills" className="section wrap" aria-labelledby="skills-heading">
                <Reveal>
                    <SectionHeading label="Technical toolkit" title="Skills & expertise" id="skills-heading" />
                </Reveal>
                <Expertise />
            </section>

            <section id="experience" className="section section-experience" aria-labelledby="experience-heading">
                <div className="wrap">
                    <Reveal>
                        <SectionHeading label="Career path" title="Experience & education" id="experience-heading" />
                    </Reveal>
                    <ol className="timeline">
                        {[...experience].reverse().map((entry) => <Experience key={entry.title} entry={entry} />)}
                    </ol>
                </div>
            </section>

            <section id="services" className="section wrap" aria-labelledby="services-heading">
                <Reveal>
                    <SectionHeading label="Services" title="How I can help" id="services-heading" />
                </Reveal>
                <div className="service-grid">
                    {services.map(({ title, description }, index) => {
                        const Icon = serviceIcons[index];
                        return (
                            <Reveal as="article" className="service-card" key={title}>
                                <div className="service-icon"><Icon /></div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            <section id="contact" className="section section-contact wrap" aria-labelledby="home-contact-heading">
                <Reveal className="contact-banner">
                    <SectionHeading label="Contact" title="Let’s build something." description="Have a project in mind? I’d like to hear about it." id="home-contact-heading" />
                    <div className="contact-actions">
                        <a className="button button-primary" href={'mailto:' + contact.email}><MagneticContent>Email me</MagneticContent></a>
                        <Link className="button button-secondary" to="/contact">All contact details</Link>
                    </div>
                </Reveal>
            </section>
        </>
    );
}
