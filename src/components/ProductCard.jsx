import { Reveal } from './Interaction';

export default function ProductCard({ product }) {
    return (
        <Reveal as="article" className="collection-card product-card">
            <a href={product.linkPage} target="_blank" rel="noopener noreferrer" className="collection-link">
                <div className="collection-image"><img src={product.imgUrl} alt="" width="1100" height={product.imageHeight} loading="lazy" decoding="async" /></div>
                <div className="collection-info">
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <span className="collection-action">Open product</span>
                </div>
            </a>
        </Reveal>
    );
}
