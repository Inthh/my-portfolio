import React, { useState } from 'react';
import CodeIcon from '@mui/icons-material/Code';
import { useNavigate, useLocation } from 'react-router-dom';

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeButton, setActiveButton] = useState(location.pathname.replace(/\//g, ""));

    const handleButtonClick = (buttonName) => {
        setActiveButton(buttonName)
        navigate(`/${buttonName === 'work' ? "" : buttonName}`)
    };

    return (
        <div className='flex justify-center mb-4 mt-4'>
            <div className='flex flex-row justify-center w-[330px] sm:w-[450px] gap-4 sm:gap-8 py-4 px-4 sm:px-8 rounded-3xl bg-[#233554] text-base sm:text-lg font-medium text-[#64ffda]'>
                <div 
                    className={`hover:cursor-pointer border-b-2 transition-all duration-500 ${activeButton === '' || activeButton === 'work' ? 'border-[#64ffda]' : 'border-transparent'}`} 
                    onClick={() => handleButtonClick('work')}
                >
                    Work <CodeIcon />
                </div>
                <div 
                    className={`hover:cursor-pointer border-b-2 transition-all duration-500 ${activeButton === 'products' ? 'border-[#64ffda]' : 'border-transparent'}`} 
                    onClick={() => handleButtonClick('products')}
                >
                    Products
                </div>
                <div 
                    className={`hover:cursor-pointer border-b-2 transition-all duration-500 ${activeButton === 'blogs' ? 'border-[#64ffda]' : 'border-transparent'}`} 
                    onClick={() => handleButtonClick('blogs')}
                >
                    Blogs
                </div>
                <div 
                    className={`hover:cursor-pointer border-b-2 transition-all duration-500 ${activeButton === 'contact' ? 'border-[#64ffda]' : 'border-transparent'}`} 
                    onClick={() => handleButtonClick('contact')}
                >
                    Contact
                </div>
            </div>
        </div>
    );
}

export default Header;