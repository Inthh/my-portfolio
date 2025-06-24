import React from 'react';
import Header from '../components/Header'
import Footer from '../components/Footer'
import CreateIcon from '@mui/icons-material/Create'
import Blog from '../components/Blog';

const blogs = [
    {
        title: "What is the difference between Rest API and gRPC?",
        description: "Explains key differences between REST and gRPC in protocol, data format, and speed.",
        imageUrl: "grpc_vs_rest.webp",
        createdTime: 1750762757,
        link: "https://glossy-vinyl-b40.notion.site/What-is-the-difference-between-Rest-API-and-gRPC-1ccc7acb3c8e80618b04f99e2cf08f8f"
    },
    {
        title: "Efficient Full-Text Search in Databases",
        description: "Full-text search enhances database querying by allowing users to search for words and phrases within text fields efficiently. This approach is widely used in applications requiring fast and accurate search capabilities, such as search engines, document management systems, and e-commerce platforms. Learn about indexing techniques, ranking algorithms, and how to implement full-text search in different databases.",
        imageUrl: "full_text_search.png",
        createdTime: 1742860800,
        link: "https://glossy-vinyl-b40.notion.site/Full-text-search-1c2c7acb3c8e805ebcd9f7b1cee0acb1?pvs=74"
    },
    {
        title: "What is the Event loop in javascript? How does it work? (Part 1)",
        description: "Today, I will talk about the event loop in the JavaScript programming language. The event loop is a powerful mechanism and a key factor that contributes to JavaScript’s popularity in both back-end and front-end development. Let's get started!",
        imageUrl: "event_loop.png",
        createdTime: 1739577600,
        link: "https://medium.com/@thinhnguyen020301/what-is-the-event-loop-in-javascript-how-does-it-work-part-1-7d3e53795e00"
    },
    {
        title: "Understanding Kafka: The Essential Guide for Modern Microservices",
        description: "It seems that many of you have heard about Kafka. Today, this article aims to help those who are curious about what Kafka is, as well as developers looking to learn more about this technology and how to apply it to their systems, particularly in microservice architectures. Let's get started!",
        imageUrl: "kafka.png",
        createdTime: 1728086400,
        link: "https://medium.com/@thinhnguyen020301/understanding-kafka-the-essential-guide-for-modern-microservices-508522703dac"
    },
]
function Blogs() {
    return (
        <div className='flex flex-col min-h-screen bg-[#0a192f]'>
            <div className='fixed top-0 left-0 w-full z-10'>
                <Header />
            </div>
            <div className='flex-grow mt-[100px]'>
                <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-center">
                        <div className="text-5xl font-extrabold text-center mb-16 text-[#e6f1ff] relative">
                            <CreateIcon className="inline-block mr-2 text-[#a8b2d1] text-6xl" />
                            My Blogs
                            <span className="absolute inset-0 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] opacity-30 rounded-lg blur-sm"></span>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-y-6'>
                        {blogs.map((blog, index) => (
                            <Blog blog={blog} isDark={index % 2 === 1} />
                        ))}
                    </div>
                </div>
            </div>
            <div className='h-[120px]'>
                <Footer />
            </div>
        </div>
    );
}

export default Blogs;