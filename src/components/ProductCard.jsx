import React, { useState } from 'react';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="bg-[#112240] rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105 hover:cursor-pointer relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img src={product.imgUrl} alt={product.title} className="w-full h-52 object-cover" />
            <div className="p-4">
                <h3 className="text-lg font-semibold text-[#e6f1ff]">{product.title}</h3>
                <p className="text-[#8892b0] mt-1">{product.description}</p>
            </div>
            {isHovered && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#112240] opacity-80 bg-opacity-50">
                    <a
                        href={product.linkPage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-lg font-bold"
                    >
                        {product.linkPage}
                    </a>
                </div>
            )}
        </div>
    );
};

export default ProductCard;