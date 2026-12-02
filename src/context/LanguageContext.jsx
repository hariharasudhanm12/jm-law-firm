import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({
  isTamil: false,
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }) {
  const [isTamil, setIsTamil] = useState(false);

  const toggleLanguage = () => {
    setIsTamil((prev) => !prev);
  };

  return (
    <LanguageContext.Provider value={{ isTamil, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
