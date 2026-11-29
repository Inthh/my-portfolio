import ContactCard from '../components/ContactCard';
import { MagneticContent } from '../components/Interaction';
import SectionHeading from '../components/SectionHeading';
import { contact } from '../content';

export default function Contact() {
    return (
        <div className="page-section contact-page wrap">
            <div className="contact-intro">
                <SectionHeading as="h1" label="Contact" title="Let’s get in touch." description="Have a project in mind or a question about my work? Here’s how to reach me." />
                <a className="button button-primary" href={'mailto:' + contact.email}><MagneticContent>Email me</MagneticContent></a>
            </div>
            <ContactCard contact={contact} />
        </div>
    );
}
