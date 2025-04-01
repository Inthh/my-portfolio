// src/ContactCard.js
import React from 'react';
import { Email, Phone, LinkedIn } from '@mui/icons-material';

const ContactCard = ({ name, email, phone, linkedIn, imageUrl }) => {
    return (
            <div className="flex flex-col w-[340px] sm:w-[450px] bg-[#e6f1ff] shadow-lg rounded-lg transition-transform duration-300 transform hover:scale-105">
                <div className="basis-1/2 flex items-center justify-center pt-6">
                    <img
                        src={imageUrl}
                        alt={name}
                        className="object-cover w-[250px] h-[250px] rounded-full border-2 border-gray-300"
                    />
                </div>
                <div className="basis-1/2 p-6 text-base sm:text-lg">
                    <h2 className="text-center text-2xl font-bold text-gray-800 mb-4">{name}</h2>
                    <div className="flex items-center mb-2 border-b-1 pb-4">
                        <Email className="text-[#233554] mr-2" />
                        <span className='font-semibold pr-1'>Email: </span><a href={`mailto:${email}`} className="text-[#0a192f] hover:underline">{email}</a>
                    </div>
                    <div className="flex items-center mb-2 border-b-1 pb-4">
                        <Phone className="text-[#233554] mr-2" />
                        <span className='font-semibold pr-1'>Phone: </span> <a href={`tel:${phone}`} className="text-[#0a192f] hover:underline">{phone}</a>
                    </div>
                    <div className="flex items-center mb-2 border-b-1 pb-4 overflow-hidden">
                        <LinkedIn className="text-blue-500 mr-2" />
                        <span className='font-semibold pr-1'>Linkedin: </span><a href={linkedIn} target="_blank" rel="noopener noreferrer" className="text-[#0a192f] hover:underline">{linkedIn}</a>
                    </div>
                </div>
            </div>
        );
};

export default ContactCard;