import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactCard from '../components/ContactCard';
import CreateIcon from '@mui/icons-material/Create';

function Contact() {
    const contactInfo = {
        name: "Thinh Nguyen",
        email: "thinhnguyen020301@gmail.com",
        phone: "0328043022",
        linkedIn: "https://www.linkedin.com/in/thinhnguyen-se/",
        imageUrl: "src\\assets\\me_avatar.jpg" // Replace with your image URL
    };

    return (
        <div className='flex flex-col min-h-screen bg-[#0a192f]'>
            <div className='fixed top-0 left-0 w-full z-10'>
                <Header />
            </div>
            <div className='mt-[100px]'>
                <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-center">
                        <div className="text-5xl font-extrabold text-center mb-16 text-[#e6f1ff] relative">
                            <CreateIcon className="inline-block mr-2 text-[#a8b2d1] text-6xl" />
                            My Contact
                            <span className="absolute inset-0 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] opacity-30 rounded-lg blur-sm"></span>
                        </div>
                    </div>
                    {/* Add the ContactCard here */}
                    <div className="flex justify-center">
                        <ContactCard 
                            name={contactInfo.name} 
                            email={contactInfo.email} 
                            phone={contactInfo.phone} 
                            linkedIn={contactInfo.linkedIn} 
                            imageUrl={contactInfo.imageUrl} 
                        />
                    </div>
                </div>
            </div>
            <div className='h-[120px]'>
                <Footer />
            </div>
        </div>
    );
}

export default Contact;