'use client';

import { useState, type FC, type PropsWithChildren } from 'react';
import { LoadingContext } from './loading.context';
import { LoadingFragment } from './loading.fragment';

export const LoadingProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  // const [content, setContent] = useState<Optional<ReactNode>>();

  const showLoading = () => {
    setIsVisible(true);
    // setContent(content);
  };

  const hideLoading = () => {
    setIsVisible(false);
    // setContent(undefined);
  };

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading }}>
      {children}
      <LoadingFragment isVisible={isVisible} />
    </LoadingContext.Provider>
  );
};
