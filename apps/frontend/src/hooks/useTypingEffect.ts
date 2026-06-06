"use client";

import { useState, useEffect } from 'react';

export function useTypingEffect(text: string, speed = 120, delay = 2500) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedText(text.slice(0, index + 1));
        index++;

        if (index === text.length) {
          isDeleting = true;
          timer = setTimeout(handleTyping, delay); // Hold at full text
        } else {
          timer = setTimeout(handleTyping, speed);
        }
      } else {
        setDisplayedText(text.slice(0, index - 1));
        index--;

        if (index === 0) {
          isDeleting = false;
          timer = setTimeout(handleTyping, delay / 2); // Hold at empty
        } else {
          timer = setTimeout(handleTyping, speed / 2); // Delete faster
        }
      }
    };

    timer = setTimeout(handleTyping, speed);

    return () => clearTimeout(timer);
  }, [text, speed, delay]);

  return displayedText;
}
