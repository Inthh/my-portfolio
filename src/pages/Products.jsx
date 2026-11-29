import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { products } from '../content';

export default function Products() {
    return (
        <div className="page-section wrap">
            <SectionHeading as="h1" label="Personal projects" title="Products" description="Explore my web apps for English practice and digital books." />
            <div className="collection-grid">
                {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
        </div>
    );
}
