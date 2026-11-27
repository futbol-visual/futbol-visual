'use client';

import { ArrowRight, Calendar, MessageCircle, Video, Target, Compass } from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/hooks/useTranslation';

export default function JugadoresPage() {
    const t = useT();

    return (
        <div className="flex min-h-screen flex-col pt-16 bg-fv-primary">
            {/* Hero */}
            <section className="relative py-24 md:py-32 overflow-hidden border-b border-neutral-800">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fv-accent/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block py-1 px-4 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-widest uppercase mb-6">
                        {t.players.badge}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                        {t.players.title}{' '}
                        <span className="text-fv-accent">{t.players.titleAccent}</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                        {t.players.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/contacto"
                            className="inline-flex items-center gap-2 rounded-full bg-fv-accent text-black px-8 py-4 text-base font-bold hover:bg-[#1fe078] transition-all shadow-[0_0_25px_rgba(34,220,118,0.3)] w-full sm:w-auto justify-center"
                        >
                            {t.players.ctaHero} <ArrowRight size={18} />
                        </Link>
                        <a
                            href="https://wa.me/34622778036"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 border border-neutral-700 hover:border-[#25D366] text-white px-8 py-4 text-base font-bold transition-all w-full sm:w-auto justify-center"
                        >
                            <MessageCircle size={18} className="text-[#25D366]" />
                            {t.players.ctaWhatsapp}
                        </a>
                    </div>
                </div>
            </section>

            {/* Hook 90% vs 10% */}
            <section className="py-20 bg-fv-secondary/30 border-b border-neutral-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                        {t.players.hookNumber}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-5 leading-snug">
                        {t.players.hookTitle}
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        {t.players.hookDesc}
                    </p>
                </div>
            </section>

            {/* 3 Pillars (Concise) */}
            <section className="py-24 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
                        {t.players.pillarsTitle}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <Video size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar1Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar1Desc}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar2Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar2Desc}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-8">
                            <div className="w-12 h-12 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-5">
                                <Compass size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar3Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar3Desc}</p>
                        </div>
                    </div>

                    <p className="text-center text-xl italic text-gray-300 max-w-3xl mx-auto mt-16">
                        {t.players.quote}
                    </p>
                </div>
            </section>

            {/* Exclusive CTA */}
            <section className="py-24 bg-neutral-900">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">{t.players.ctaTitle}</h2>
                    <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">{t.players.ctaSub}</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/contacto"
                            className="inline-flex items-center gap-3 rounded-full bg-white text-black px-8 py-4 text-base font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto justify-center"
                        >
                            <Calendar size={18} />
                            {t.players.consultBtn}
                        </Link>
                        <a
                            href="https://wa.me/34622778036"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white px-8 py-4 text-base font-bold hover:bg-[#128C7E] transition-colors w-full sm:w-auto justify-center shadow-lg"
                        >
                            <MessageCircle size={18} />
                            {t.players.whatsappBtn}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
