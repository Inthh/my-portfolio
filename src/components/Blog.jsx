import React from 'react';
import { formatTimestampToDate } from '../utils';

function Blog({ blog, isDark }) {
    return (
        <a
            href={blog.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col md:flex-row w-[300px] sm:w-[800px] max-w-[800px] ${isDark ? 'bg-[#0a192f]' : 'bg-[#e6f1ff]'} ${isDark ? 'hover:bg-[#112240]' : 'hover:bg-[#8892b0]'} hover:opacity-90 hover:cursor-pointer p-6 rounded-lg transition duration-300`}
        >
            <div className={`basis-1/3 text-lg font-semibold opacity-60 ${isDark ? 'text-[#e6f1ff]' : 'text-[#112240]'} p-2 border-r-2`}>
                <img src={blog.imageUrl} alt="" className="w-full h-auto" />
            </div>
            <div className='pl-4 basis-2/3'>
                <div className={`text-lg font-semibold ${isDark ? 'text-[#e6f1ff]' : 'text-[#0a192f]'}`}>
                    <p>{blog.title}</p>
                </div>
                <div className={`mt-2 font-light ${isDark ? 'text-[#8892b0]' : 'text-[#112240]'}`}>
                    <p>{blog.description}</p>
                </div>
                <p className={`mt-4 text-sm font-semibold ${isDark ? 'text-[#8892b0]' : 'text-[#112240]'}`}>
                    Created date: <span className='font-light'>{formatTimestampToDate(blog.createdTime)}</span>
                </p>
            </div>
        </a>
    );
}

export default Blog;