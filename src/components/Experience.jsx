import { splitTextWithBold } from '../utils';
import { Reveal } from './Interaction';
import Tags from './Tags';

export default function Experience({ entry }) {
    const { title, description, date, tags, boldText } = entry;
    const parts = boldText ? splitTextWithBold(description, boldText) : [description];

    return (
        <li className="timeline-item">
            <span className="timeline-node" aria-hidden="true" />
            <Reveal className="timeline-entry">
                <p className="eyebrow timeline-date">{date.start} – {date.end}</p>
                <div>
                    <h3>{title}</h3>
                    <p className="timeline-description">
                        {parts.map((part, index) => part === boldText ? <strong key={index}>{part}</strong> : part)}
                    </p>
                    <Tags items={tags} />
                </div>
            </Reveal>
        </li>
    );
}
