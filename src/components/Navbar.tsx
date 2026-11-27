'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import AuthButton from './AuthButton';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from '@/hooks/useTranslation';

function LangToggle() {
    const { lang, toggleLang } = useLanguage();
    return (
        <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-neutral-700 hover:border-fv-accent/60 bg-neutral-900/60 hover:bg-neutral-800 transition-all duration-200 text-xs font-bold tracking-wider"
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
        >
            <span className={lang === 'es' ? 'text-fv-accent' : 'text-gray-500'}>ES</span>
            <span className="text-neutral-600 mx-0.5">|</span>
            <span className={lang === 'en' ? 'text-fv-accent' : 'text-gray-500'}>EN</span>
        </button>
    );
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const t = useT();

    if (pathname && pathname.startsWith('/dashboard')) {
        return null;
    }

    return (
        <nav className="fixed w-full z-50 bg-fv-primary/90 backdrop-blur-md border-b border-fv-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0 flex items-center gap-4">
                        <Link href="/" className="text-2xl font-bold text-white tracking-tighter">
                            FÚTBOL <span className="text-fv-accent">VISUAL</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link href="/mentoria/entrenadores" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.coaches}
                            </Link>
                            <Link href="/jugadores" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.players}
                            </Link>
                            <Link href="/mentoria" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.mentoring}
                            </Link>
                            <Link href="/cursos" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.courses}
                            </Link>
                            <Link href="/packs" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.packs}
                            </Link>
                            <Link href="/blog" className="text-gray-300 hover:text-fv-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                {t.nav.blog}
                            </Link>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <LangToggle />
                        <AuthButton />
                    </div>

                    <div className="flex md:hidden items-center gap-3">
                        <LangToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-fv-primary border-b border-fv-secondary animate-in slide-in-from-top-4 duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/mentoria/entrenadores" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.coaches}
                        </Link>
                        <Link href="/jugadores" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.players}
                        </Link>
                        <Link href="/mentoria" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.mentoring}
                        </Link>
                        <Link href="/cursos" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.courses}
                        </Link>
                        <Link href="/packs" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.packs}
                        </Link>
                        <Link href="/blog" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            {t.nav.blog}
                        </Link>
                        <div className="pt-4 border-t border-gray-700">
                            <AuthButton />
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
