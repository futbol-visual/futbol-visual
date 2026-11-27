'use client';

import { createContext, useContext, useState, useEffect } from 'react';

type Lang = 'es' | 'en';

interface LanguageContextType {
    lang: Lang;
    toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: 'es',
    toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Lang>('es');

    useEffect(() => {
        const stored = localStorage.getItem('fv-lang') as Lang | null;
        if (stored === 'es' || stored === 'en') {
            setLang(stored);
        }
    }, []);

    const toggleLang = () => {
        setLang(prev => {
            const next = prev === 'es' ? 'en' : 'es';
            localStorage.setItem('fv-lang', next);
            return next;
        });
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
