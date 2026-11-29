import { Reveal } from './Interaction';
import Tags from './Tags';

export default function Project({ project }) {
    const { title, role, description, period, tags, imgUrl, imageAlt } = project;

    return (
        <article className={imgUrl ? 'project-card' : 'project-card project-card--text'}>
            {imgUrl && (
                <div className="project-visual">
                    <Reveal className="project-image">
                        <img src={imgUrl} alt={imageAlt} loading="lazy" decoding="async" />
                    </Reveal>
                </div>
            )}
            <div className="project-info">
                <p className="eyebrow project-date">{period}</p>
                <h3>{title}</h3>
                <p className="project-role">{role}</p>
                <p className="project-description">{description}</p>
                <Tags items={tags} />
            </div>
        </article>
    );
}
