import { formatTimestampToDate } from '../utils';
import { Reveal } from './Interaction';

export default function Blog({ blog }) {
    return (
        <Reveal as="article" className="collection-card article-card">
            <a href={blog.link} target="_blank" rel="noopener noreferrer" className="collection-link">
                <div className="collection-image"><img src={blog.imageUrl} alt="" loading="lazy" decoding="async" /></div>
                <div className="collection-info">
                    <time className="eyebrow" dateTime={new Date(blog.createdTime * 1000).toISOString()}>{formatTimestampToDate(blog.createdTime)}</time>
                    <h2>{blog.title}</h2>
                    <p>{blog.description}</p>
                    <span className="collection-action">Read article</span>
                </div>
            </a>
        </Reveal>
    );
}
