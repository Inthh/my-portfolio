import Blog from '../components/Blog';
import SectionHeading from '../components/SectionHeading';
import { blogs } from '../content';

export default function Blogs() {
    return (
        <div className="page-section wrap">
            <SectionHeading as="h1" label="Blog" title="Writing" description="Notes on backend engineering, databases, and the JavaScript runtime." />
            <div className="article-list">
                {blogs.map((blog) => <Blog key={blog.link} blog={blog} />)}
            </div>
        </div>
    );
}
