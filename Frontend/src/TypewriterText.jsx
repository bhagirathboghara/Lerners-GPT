// Import React hooks
import { useState, useEffect } from 'react';

// TypewriterText component - creates character-by-character typing animation
// Props: text (string to animate), speed (ms per character), onComplete (callback)
function TypewriterText({ text, speed = 30, onComplete }) {
    // State: Currently displayed portion of text
    const [displayedText, setDisplayedText] = useState('');
    // State: Current character index being displayed
    const [currentIndex, setCurrentIndex] = useState(0);

    // Effect: Animate text character by character
    useEffect(() => {
        if (currentIndex < text.length) {
            // Display next character after delay
            const timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, currentIndex + 1));
                setCurrentIndex(currentIndex + 1);
            }, speed);

            // Cleanup timeout on unmount
            return () => clearTimeout(timeout);
        } else if (currentIndex === text.length && onComplete) {
            // Call callback when animation completes
            onComplete();
        }
    }, [currentIndex, text, speed, onComplete]);

    // Effect: Reset animation when text prop changes
    useEffect(() => {
        setDisplayedText('');
        setCurrentIndex(0);
    }, [text]);

    return <>{displayedText}</>;
}

export default TypewriterText;

