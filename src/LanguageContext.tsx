import { createContext, useContext } from "react"

export type Language = "english" | "spanish"

interface LanguageContextValue {
    language: Language
    setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

// This module exports a hook rather than a component, so Fast Refresh cannot safely refresh it.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageContext provider")
    }

    return context
}

export default LanguageContext
