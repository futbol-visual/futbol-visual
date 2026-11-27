'use client';

import Link from 'next/link';
import { ArrowRight, Users, Target, Lock } from 'lucide-react';
import { useT } from '@/hooks/useTranslation';

export default function HeroSection() {
    const t = useT();

    return (
        <div className="relative overflow-hidden bg-fv-primary pb-20 pt-16 sm:pb-28 lg:pb-36">
            {/* Subtle Tactical Grid */}
            <div
                className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Subtle Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-full max-w-[600px] aspect-square bg-fv-accent/15 blur-[150px] rounded-full opacity-60 pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-[10%] right-[-5%] w-full max-w-[500px] aspect-square bg-blue-600/15 blur-[150px] rounded-full opacity-30 pointer-events-none mix-blend-screen" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 items-center flex flex-col">

                    {/* Left Column */}
                    <div className="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-16 lg:pb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pt-8">
                        <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-widest uppercase mb-6">
                            <Lock size={12} />
                            {t.hero.badge}
                        </span>
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4rem] mb-6 leading-[1.08]">
                            {t.hero.title1} <br className="hidden lg:block" />
                            <span className="text-fv-accent">{t.hero.title2}</span>
                        </h1>
                        <p className="mt-6 text-xl text-gray-300 leading-relaxed max-w-xl">
                            {t.hero.subtitle}
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="/mentoria/entrenadores"
                                className="rounded-full bg-fv-accent px-8 py-4 text-base font-bold text-black shadow-[0_0_25px_rgba(34,220,118,0.3)] hover:shadow-[0_0_35px_rgba(34,220,118,0.5)] hover:bg-[#1fe078] transition-all transform hover:scale-105 active:scale-95 duration-200"
                            >
                                {t.hero.ctaCoaches}
                            </Link>
                            <Link
                                href="/jugadores"
                                className="rounded-full bg-neutral-900 border border-neutral-700 hover:border-fv-accent px-8 py-4 text-base font-bold text-white hover:text-fv-accent transition-all transform hover:scale-105 active:scale-95 duration-200"
                            >
                                {t.hero.ctaPlayers}
                            </Link>
                        </div>

                        <div className="mt-10 pt-8 border-t border-neutral-800/80 flex flex-wrap gap-x-8 gap-y-2 text-gray-400 text-xs uppercase tracking-wider font-medium">
                            <span>{t.hero.badge1}</span>
                            <span className="text-neutral-700">•</span>
                            <span>{t.hero.badge2}</span>
                        </div>
                    </div>

                    {/* Right Column (2 clean profile cards) */}
                    <div className="relative lg:col-span-5 flex flex-col gap-5 w-full mt-12 lg:mt-0 animate-in fade-in zoom-in duration-700 delay-150">
                        <Link
                            href="/mentoria/entrenadores"
                            className="group rounded-3xl bg-neutral-900/90 border border-neutral-800 p-7 hover:border-fv-accent/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center gap-6 shadow-2xl hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-neutral-800 flex items-center justify-center text-gray-400 group-hover:bg-fv-accent/20 group-hover:text-fv-accent transition-colors flex-shrink-0">
                                <Users size={26} />
                            </div>
                            <div className="flex-grow">
                                <h3 className="text-white font-bold text-xl group-hover:text-fv-accent transition-colors">{t.hero.card1Title}</h3>
                                <p className="text-gray-400 text-sm mt-1 leading-relaxed">{t.hero.card1Sub}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-500 group-hover:bg-fv-accent group-hover:text-black group-hover:border-fv-accent transition-all flex-shrink-0">
                                <ArrowRight size={18} />
                            </div>
                        </Link>

                        <Link
                            href="/jugadores"
                            className="group rounded-3xl bg-neutral-900/90 border border-neutral-800 p-7 hover:border-blue-500/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center gap-6 shadow-2xl hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-neutral-800 flex items-center justify-center text-gray-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors flex-shrink-0">
                                <Target size={26} />
                            </div>
                            <div className="flex-grow">
                                <h3 className="text-white font-bold text-xl group-hover:text-blue-400 transition-colors">{t.hero.card2Title}</h3>
                                <p className="text-gray-400 text-sm mt-1 leading-relaxed">{t.hero.card2Sub}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-500 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-500 transition-all flex-shrink-0">
                                <ArrowRight size={18} />
                            </div>
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
