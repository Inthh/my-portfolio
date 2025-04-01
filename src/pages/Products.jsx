import React from 'react';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CategoryIcon from '@mui/icons-material/Category';

const products = [
    {
        id: 1,
        title: 'Dolphin Learning English',
        description: 'An app for learning English.',
        linkPage: "https://dolphin-learning.vercel.app",
        imgUrl: 'src/assets/dolphin_learning.png', // Replace with actual image URLs
    },
    {
        id: 2,
        title: 'NFT Bookstore',
        description: 'A digital bookstore for NFT books.',
        linkPage: "http://nft-bookstore-k19.vercel.app",
        imgUrl: 'src/assets/nft_bookstore.png',
    }
];

const Products = () => {
    return (
        <div className='flex flex-col min-h-screen bg-[#0a192f]'>
            <div className='fixed top-0 left-0 w-full z-10'>
                <Header />
            </div>
            <div className='flex-grow mt-[100px]'>
                <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-center">
                        <div className="text-5xl font-extrabold text-center mb-16 text-[#e6f1ff] relative">
                            <CategoryIcon className="inline-block mr-2 text-[#a8b2d1] text-6xl" />
                            My Products
                            <span className="absolute inset-0 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] opacity-30 rounded-lg blur-sm"></span>
                        </div>
                    </div>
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