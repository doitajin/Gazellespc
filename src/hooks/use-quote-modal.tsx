'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface QuoteModalContextType {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextType | undefined>(undefined);

export const useQuoteModal = () => {
  const context = useContext(QuoteModalContext);
  if (!context) {
    throw new Error('useQuoteModal must be used within a QuoteModalProvider');
  }
  return context;
};

export const QuoteModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <QuoteModalContext.Provider value={{ isOpen, onOpen, onClose }}>
      {children}
    </QuoteModalContext.Provider>
  );
};
