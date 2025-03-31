// TypewriterText.jsx
import React, { useEffect, useState } from 'react';

const TypewriterText = ({ text, speed, delay = 0 }) => {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        let index = 0;
        let interval;
    
        const timeout = setTimeout(() => {
            interval = setInterval(() => {
                if (index < text.length) {
                    setDisplayedText(text.slice(0, index + 1)); 
                    index++;
                } else {
                    clearInterval(interval);
                }
            }, speed);
        }, delay);
    
        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [text, speed, delay]);
    

    return <span>{displayedText}</span>;
};

export default TypewriterText;