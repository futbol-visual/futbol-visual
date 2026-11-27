import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';

export function useT() {
    const { lang } = useLanguage();
    return translations[lang];
}
