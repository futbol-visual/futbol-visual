'use client';

import { Users, BookOpen, Briefcase, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/hooks/useTranslation';

export default function MentoriaEntrenadoresPage() {
    const t = useT();

    return (
        <div className="bg-fv-primary min-h-screen pt-16">
            {/* Hero */}
            <div className="relative overflow-hidden bg-fv-primary pb-20 pt-24 sm:pb-28 border-b border-neutral-800">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-fv-accent/15 rounded-full blur-[110px] pointer-events-none" />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block py-1 px-4 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-widest uppercase mb-6">
                        {t.coaches.badge}
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                        {t.coaches.title1} <br />
                        <span className="text-fv-accent">{t.coaches.title2}</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        {t.coaches.subtitle}
                    </p>
                    <div className="mt-10 flex justify-center">
                        <Link
                            href="/contacto"
                            className="inline-flex items-center gap-2 rounded-full bg-fv-accent px-8 py-4 text-base font-bold text-black shadow-[0_0_25px_rgba(34,220,118,0.3)] hover:bg-[#1fe078] transition-all"
                        >
                            {t.coaches.ctaBtn} <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* 3 Pillars (Concise) */}
            <div className="py-24 bg-fv-secondary/30 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
                        {t.coaches.pillarsTitle}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <BookOpen size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.coaches.pillar1Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.coaches.pillar1Desc}</p>
                        </div>

                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <Users size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.coaches.pillar2Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.coaches.pillar2Desc}</p>
                        </div>

                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <Briefcase size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.coaches.pillar3Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.coaches.pillar3Desc}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hook */}
            <div className="py-20 border-b border-neutral-800">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-5 leading-snug">
                        {t.coaches.hookTitle}
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        {t.coaches.hookDesc}
                    </p>
                </div>
            </div>

            {/* Final CTA */}
            <div className="bg-fv-accent py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-black mb-4">{t.coaches.finalTitle}</h2>
                    <p className="text-black/80 mb-8 text-lg">{t.coaches.finalSub}</p>
                    <Link
                        href="/contacto"
                        className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-800 transition-colors shadow-xl"
                    >
                        {t.coaches.finalBtn}
                    </Link>
                </div>
            </div>
        </div>
    );
}
