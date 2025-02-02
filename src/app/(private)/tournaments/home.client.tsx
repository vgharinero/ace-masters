'use client';

import { useEffect } from 'react';

export const ScrollHandler = ({ targetIds }: { targetIds: string[] }) => {
  useEffect(() => {
    for (let i = 0; i < targetIds.length; i++) {
      // Automatically scroll when component mounts or trigger changes if trigger is set
      const element = document.getElementById(targetIds[i]);
      if (element) {
        element.scrollIntoView();
        break;
      }
    }
  }, [targetIds]);

  return null; // No UI needed
};
