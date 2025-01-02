'use client';

import { useEffect } from 'react';

export const ScrollHandler = ({ targetId }: { targetId: string }) => {
  useEffect(() => {
    // Automatically scroll when component mounts or trigger changes if trigger is set
    const element = document.getElementById(targetId);
    console.log(element);
    if (element) {
      element.scrollIntoView();
    }
  }, [targetId]);

  return null; // No UI needed
};
