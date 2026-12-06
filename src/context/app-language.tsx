import { createContext, useCallback, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import {
  getLocale,
  supportedLanguages,
  translate,
  type AppLanguage,
} from '@/data/translations';

type AppLanguageValue = {
  language: AppLanguage;
  locale: string;
  isRightToLeft: boolean;
  setLanguage: (language: AppLanguage) => void;
  t: (key: string) => string;
};

const AppLanguageContext = createContext<AppLanguageValue | null>(null);

export function AppLanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const t = useCallback((key: string) => translate(language, key), [language]);
  const value = useMemo(
    () => ({
      language,
      locale: getLocale(language),
      isRightToLeft: language === 'ur',
      setLanguage,
      t,
    }),
    [language, t],
  );

  return <AppLanguageContext.Provider value={value}>{children}</AppLanguageContext.Provider>;
}

export function useAppLanguage() {
  const context = useContext(AppLanguageContext);
  if (!context) {
    throw new Error('useAppLanguage must be used within AppLanguageProvider');
  }
  return context;
}

export { supportedLanguages };
