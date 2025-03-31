import React from 'react';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

function Project({ title, role, description, date, imgUrl, tags = [] }) {
    return (
        <div className='flex flex-col md:flex-row w-full max-w-[800px] hover:bg-[#112240] hover:opacity-70 p-6 rounded-lg gap-4'>
            <div className='basis-1/4 text-lg font-semibold flex flex-col gap-x-2 gap-y-4'>
                <div className='basis-1/4'>
                    <p className='opacity-60 text-[#8892b0]'>
                        <span>{date.start}</span> <ArrowRightAltIcon /> <span>{date.end}</span>
                    </p>
                </div>
                <div className='basis-3/4'>
                    <img src={imgUrl} alt={title} className="w-full h-auto rounded-lg" />
                </div>
            </div>
            <div className='basis-3/4'>
                <div className='text-lg font-semibold text-[#e6f1ff]'>
                    <p>{title}</p>
                </div>
                <div className='mt-2 font-light'>
                    <p className='text-[#8892b0]'>
                        <span className='font-medium'>My role:</span> {role}
                    </p>
                </div>
                <div className='mt-2 font-light'>
                    <p className='font-medium text-[#8892b0]'>
                        Description:
                    </p>
                    <p className='text-[#8892b0]'>
                        {description}
                    </p>
                </div>
                <div className='mt-4 flex gap-x-4 flex-wrap gap-y-2'>
                    {
                        tags.map((tag, index) => (
                            <div key={index} className='rounded-xl bg-[#233554] px-4 py-1 text-base font-semibold text-[#64ffda]'>
                                {tag}
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

export default Project;