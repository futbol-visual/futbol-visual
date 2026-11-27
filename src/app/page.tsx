'use client';

import HeroSection from '@/components/HeroSection';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { useT } from '@/hooks/useTranslation';

export default function Home() {
    const t = useT();

    return (
        <div className="flex min-h-screen flex-col">
            <HeroSection />

            {/* Hook Section: 90% vs 10% */}
            <section className="py-24 bg-fv-secondary/30 border-t border-neutral-800/60">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.home.hookLabel}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
                            {t.home.hookTitle}
                        </h2>
                        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                            {t.home.hookSub}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                        <div className="md:col-span-8 rounded-2xl bg-neutral-900 border border-neutral-800 p-8 flex items-center justify-between gap-6">
                            <div>
                                <div className="text-4xl md:text-5xl font-black text-white">{t.home.hookStat90}</div>
                                <div className="text-sm text-gray-400 mt-1 uppercase tracking-wider font-semibold">
                                    {t.home.hookStat90Label}
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-4 rounded-2xl bg-fv-accent text-black p-8 flex flex-col justify-center">
                            <div className="text-4xl md:text-5xl font-black">{t.home.hookStat10}</div>
                            <div className="text-xs font-extrabold uppercase tracking-wider mt-1 opacity-85">
                                {t.home.hookStat10Label}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Two Profiles · Minimal & Intriguing */}
            <section className="py-24 border-t border-neutral-800/60">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.home.pillarsLabel}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                            {t.home.pillarsTitle}
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            {t.home.pillarsSub}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Coaches */}
                        <div className="rounded-3xl bg-neutral-900/80 border border-neutral-800 hover:border-fv-accent/40 transition-all p-8 md:p-10 flex flex-col justify-between">
                            <div>
                                <span className="inline-block py-1 px-3 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-wider mb-5">
                                    {t.home.coachesBadge}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{t.home.coachesTitle}</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed">{t.home.coachesDesc}</p>

                                <ul className="space-y-4 mb-10">
                                    {t.home.coachesItems.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-200 text-sm md:text-base">
                                            <div className="w-5 h-5 rounded-full bg-fv-accent/15 text-fv-accent flex items-center justify-center mt-0.5 flex-shrink-0">
                                                <Check size={12} strokeWidth={3} />
                                            </div>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link
                                href="/mentoria/entrenadores"
                                className="w-full py-4 px-6 rounded-xl bg-fv-accent hover:bg-[#1fe078] text-black font-bold text-center transition-all flex items-center justify-center gap-2"
                            >
                                {t.home.coachesBtn} <ArrowRight size={18} />
                            </Link>
                        </div>

                        {/* Players */}
                        <div className="rounded-3xl bg-neutral-900/80 border border-neutral-800 hover:border-blue-500/40 transition-all p-8 md:p-10 flex flex-col justify-between">
                            <div>
                                <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider mb-5">
                                    {t.home.playersBadge}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{t.home.playersTitle}</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed">{t.home.playersDesc}</p>

                                <ul className="space-y-4 mb-10">
                                    {t.home.playersItems.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-200 text-sm md:text-base">
                                            <div className="w-5 h-5 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center mt-0.5 flex-shrink-0">
                                                <Check size={12} strokeWidth={3} />
                                            </div>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link
                                href="/jugadores"
                                className="w-full py-4 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-center transition-all flex items-center justify-center gap-2"
                            >
                                {t.home.playersBtn} <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Exclusive Final CTA */}
            <section className="py-28 text-center relative overflow-hidden bg-fv-secondary/30 border-t border-neutral-800/60">
                <div className="max-w-3xl mx-auto px-4 relative z-10">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-4 block">
                        {t.home.ctaBadge}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                        {t.home.ctaTitle}
                    </h2>
                    <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
                        {t.home.ctaSub}
                    </p>
                    <Link
                        href="/contacto"
                        className="inline-flex items-center gap-3 rounded-full bg-fv-accent px-10 py-4 text-lg font-bold text-black shadow-[0_0_25px_rgba(34,220,118,0.35)] hover:bg-[#1fe078] hover:scale-105 transition-all duration-300"
                    >
                        {t.home.ctaBtn} <ArrowRight size={18} strokeWidth={2.5} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
