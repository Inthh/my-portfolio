// src/pages/Products.jsx
import React from 'react';
import ProductCard from '../components/ProductCard'
import Header from '../components/Header'
import Footer from '../components/Footer'

const products = [
    {
        id: 1,
        title: 'Product 1',
        description: 'This is a description for product 1.',
        imgUrl: 'https://via.placeholder.com/300', // Replace with actual image URLs
    },
    {
        id: 2,
        title: 'Product 2',
        description: 'This is a description for product 2.',
        price: 39.99,
        imgUrl: 'https://via.placeholder.com/300',
    }
];

const Products = () => {
    return (
    <div className='w-screen min-h-screen flex flex-col gap-y-8 bg-[#0a192f]'>
        <div className='fixed top-0 left-0 w-full z-10'>
            <Header />
        </div>
        <div className='flex flex-col lg:flex-row h-[100%] mt-[100px]'>
            <div className="container mx-auto px-4 py-8 ">
                <h1 className="text-3xl font-bold text-center mb-8 text-[#a8b2d1]">My Products</h1>
                <div className="flex flex-wrap mx-4">
                    {products.map(product => (
                        <div key={product.id} className="w-full sm:w-1/2 md:w-1/3 px-4 mb-6">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className='h-[120px]'>
            <Footer />
        </div>
    </div>

    );
};

export default Products;