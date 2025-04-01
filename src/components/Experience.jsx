import React from 'react';
import { splitTextWithBold } from "../utils";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

function Experience({ title, description, date, boldText = "", tags = [] }) {
    const descriptionSplit = splitTextWithBold(description, boldText);

    return (
        <div className='flex flex-col md:flex-row w-full max-w-[800px] hover:bg-[#112240] hover:opacity-70 p-6 rounded-lg transition duration-300'>
            <div className='basis-1/4 text-lg font-semibold opacity-60 text-[#8892b0] border-r-2'>
                <p><span>{date.start}</span> <ArrowRightAltIcon /> <span>{date.end}</span></p>
            </div>
            <div className='pl-4 basis-3/4'>
                <div className='text-lg font-semibold text-[#e6f1ff]'>
                    <p>{title}</p>
                </div>
                <div className="mt-2 font-light text-[#8892b0]">
                    <p>
                        {
                            descriptionSplit.map((curText, curIndex) =>
                                curText === boldText
                                    ? <span key={curIndex} className="font-semibold text-[#e6f1ff]">{boldText}</span>
                                    : curText
                            )
                        }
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

export default Experience;