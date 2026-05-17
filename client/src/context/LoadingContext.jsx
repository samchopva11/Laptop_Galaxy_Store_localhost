import { createContext, useContext, useState } from 'react';

const LoadingContext = createContext();

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const startLoading = () => setIsProcessing(true);
  const stopLoading = () => setIsProcessing(false);

  return (
    <LoadingContext.Provider value={{ isProcessing, setIsProcessing, startLoading, stopLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};
