import React from 'react';
import CopyrightIcon from '@mui/icons-material/Copyright';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

function Footer() {
    return (
        <div className='flex mb-4 mt-4 bg-[#233554] h-[100%]'>
            <div className='basis-1/2 flex justify-center items-center'>
                <p className='text-sm font-medium italic text-[#e6f1ff]'>
                    <CopyrightIcon /> 2025 - Thinh Nguyen
                </p>
            </div>
            <div className='basis-1/2 flex flex-row gap-4 justify-center items-center'>
                <div>
                    <a href="https://www.linkedin.com/in/thinhnguyen-se/" target="_blank"> <LinkedInIcon className='text-blue-600' fontSize='large' /> </a>
                </div>
                <div>
                    <a href="https://github.com/Inthh" target="_blank"> <GitHubIcon fontSize='large'/> </a>
                </div>
            </div>
        </div>
    );
}

export default Footer;