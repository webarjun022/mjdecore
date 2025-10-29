'use client';

import { useEffect, useState } from 'react';

const TypingText = ({ delay = 0 }: { delay?: number }) => {
  const messages = ["You Celebrate.", "You Enjoy.", "You Smile."];
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentMessage = messages[currentMessageIndex];
    
    const handleTyping = () => {
      if (isDeleting) {
        // Deleting text
        if (displayText.length > 0) {
          setDisplayText(prev => prev.slice(0, -1));
          setTypingSpeed(50);
        } else {
          setIsDeleting(false);
          setCurrentMessageIndex(prev => (prev + 1) % messages.length);
          setTypingSpeed(150);
        }
      } else {
        // Typing text
        if (displayText.length < currentMessage.length) {
          setDisplayText(currentMessage.substring(0, displayText.length + 1));
          setTypingSpeed(100);
        } else {
          // Pause before starting to delete
          setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(50);
          }, 2000);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentMessageIndex, typingSpeed, messages]);

  return <span className="inline-block">{displayText}</span>;
};

export default TypingText;
