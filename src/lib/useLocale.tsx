import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { weddingConfig, type Locale } from '../config/wedding'
import { getDict, type Dict } from '../i18n/translations'

const Ctx = createContext<{ locale: Locale; setLocale: (l: Locale) => void; t: Dict }>({
  locale: weddingConfig.defaultLocale,
  setLocale: () => {},
  t: getDict(weddingConfig.defaultLocale),
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(weddingConfig.defaultLocale)
  const value = useMemo(() => ({ locale, setLocale, t: getDict(locale) }), [locale])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLocale = () => useContext(Ctx)
