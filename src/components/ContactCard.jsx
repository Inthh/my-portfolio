import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import LinkedIn from '@mui/icons-material/LinkedIn';
import GitHub from '@mui/icons-material/GitHub';
import { profile } from '../content';

export default function ContactCard({ contact }) {
    const channels = [
        { label: 'Email', text: contact.email, href: 'mailto:' + contact.email, Icon: MailOutlineRounded },
        { label: 'Phone', text: contact.phone, href: 'tel:' + contact.phone, Icon: PhoneOutlined },
        { label: 'LinkedIn', text: 'Connect on LinkedIn', href: contact.linkedIn, Icon: LinkedIn, external: true },
        { label: 'GitHub', text: 'github.com/Inthh', href: contact.github, Icon: GitHub, external: true },
    ];

    return (
        <div className="contact-card">
            <div className="contact-profile">
                <img src={contact.imageUrl} alt={profile.name} width="512" height="680" />
                <div>
                    <h2>{profile.name}</h2>
                    <p>{profile.headline}</p>
                </div>
            </div>
            <ul className="contact-channels">
                {channels.map(({ label, text, href, Icon: ChannelIcon, external }) => {
                    const Icon = ChannelIcon;
                    return (
                        <li key={label}>
                            <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                                <span className="channel-icon"><Icon /></span>
                                <span className="channel-copy"><span>{label}</span><strong>{text}</strong></span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
