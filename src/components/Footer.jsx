import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';
import { Link } from 'react-router-dom';
import { contact, profile } from '../content';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="wrap footer-inner">
                <Link to="/" className="brand" aria-label={`${profile.name} home`}>
                    <span className="brand-symbol" aria-hidden="true"><span /></span>
                    <span>{profile.givenName}<span className="brand-dot">.</span></span>
                </Link>
                <p>© 2025 {profile.name}</p>
                <div className="social-links">
                    <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHub /></a>
                    <a href={contact.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
                </div>
            </div>
        </footer>
    );
}
