export default function SectionHeading({ label, title, description, as = 'h2', id }) {
    const Heading = as;
    return (
        <div className="section-heading">
            <p className="eyebrow">{label}</p>
            <Heading className="section-title" id={id} tabIndex={id ? -1 : undefined}>{title}</Heading>
            {description && <p className="section-description">{description}</p>}
        </div>
    );
}
