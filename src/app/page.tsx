'use client';

import HeroSection from '@/components/HeroSection';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { BookOpen, Users, Briefcase, Video, Target, Compass, ArrowRight, Plus } from 'lucide-react';
import { useT } from '@/hooks/useTranslation';

export default function Home() {
    const t = useT();

    const featuredCourses = [
        {
            title: "Curso Profesional de Metodología de Entrenamiento en Fútbol Formativo",
            description: "Curso online dirigido a entrenadores que buscan estructurar mejor sus entrenamientos, definir una idea de juego clara y optimizar el rendimiento mediante una metodología actual.",
            priceMXN: 5900, priceEUR: 299,
            image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=3540&auto=format&fit=crop",
            type: "course" as const, slug: "metodologia-futbol-formativo", recommended: true
        },
        {
            title: "Máster Profesional en Análisis Táctico en Fútbol",
            description: "Aprende a analizar el juego como un profesional. Desglosamos las fases del juego, estructuras y patrones para que domines la pizarra.",
            priceMXN: 11800, priceEUR: 599,
            image: "/images/master-analisis-header.png",
            type: "course" as const, slug: "master-analisis"
        },
        {
            title: "Máster Profesional en Preparación Física Aplicada al Fútbol Formativo",
            description: "Un programa completo para dominar la preparación física integrada en las etapas formativas.",
            priceMXN: 11800, priceEUR: 599,
            image: "/images/master-fisica-header.png",
            type: "course" as const, slug: "master-fisica"
        }
    ];

    const positionPacks = [
        {
            title: "Entrenamiento de Porteros",
            description: "Posicionamiento, juego de pies y toma de decisiones bajo palos.",
            priceMXN: 979, priceEUR: 49,
            image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=3540&auto=format&fit=crop",
            type: "pack" as const, slug: "porteros"
        },
        {
            title: "Mediocentros: El Motor del Juego",
            description: "Perfiles, orientación corporal y distribución de juego para dominar el centro del campo.",
            priceMXN: 979, priceEUR: 49,
            image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=3693&auto=format&fit=crop",
            type: "pack" as const, slug: "mediocentros"
        },
        {
            title: "Extremos Desequilibrantes",
            description: "1vs1, desmarques de ruptura y finalización para jugadores de banda.",
            priceMXN: 979, priceEUR: 49,
            image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=3540&auto=format&fit=crop",
            type: "pack" as const, slug: "extremos"
        }
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <HeroSection />

            {/* Two Profiles · 3 Pillars Each */}
            <section className="py-24 bg-fv-secondary/30 relative overflow-hidden border-t border-neutral-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.home.pillarsLabel}
                        </span>
                        <SectionHeader title={t.home.pillarsTitle} subtitle={t.home.pillarsSub} centered={true} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Coaches Card */}
                        <div className="rounded-3xl bg-neutral-900/80 border border-neutral-800 hover:border-fv-accent/40 transition-all duration-300 p-8 md:p-10 flex flex-col justify-between shadow-2xl">
                            <div>
                                <span className="inline-block py-1 px-3 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-wider mb-5">
                                    {t.home.coachesBadge}
                                </span>
                                <h3 className="text-3xl font-bold text-white mb-3">{t.home.coachesTitle}</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed">{t.home.coachesDesc}</p>

                                <div className="space-y-5 mb-10">
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center flex-shrink-0">
                                            <BookOpen size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.coachesPillar1Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.coachesPillar1Desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center flex-shrink-0">
                                            <Users size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.coachesPillar2Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.coachesPillar2Desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-fv-accent/15 text-fv-accent flex items-center justify-center flex-shrink-0">
                                            <Briefcase size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.coachesPillar3Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.coachesPillar3Desc}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/mentoria/entrenadores"
                                className="w-full py-4 px-6 rounded-xl bg-fv-accent hover:bg-[#1fe078] text-black font-bold text-center transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,220,118,0.2)]"
                            >
                                {t.home.coachesBtn} <ArrowRight size={18} />
                            </Link>
                        </div>

                        {/* Players Card */}
                        <div className="rounded-3xl bg-neutral-900/80 border border-neutral-800 hover:border-blue-500/40 transition-all duration-300 p-8 md:p-10 flex flex-col justify-between shadow-2xl">
                            <div>
                                <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider mb-5">
                                    {t.home.playersBadge}
                                </span>
                                <h3 className="text-3xl font-bold text-white mb-3">{t.home.playersTitle}</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed">{t.home.playersDesc}</p>

                                <div className="space-y-5 mb-10">
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center flex-shrink-0">
                                            <Video size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.playersPillar1Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.playersPillar1Desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center flex-shrink-0">
                                            <Target size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.playersPillar2Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.playersPillar2Desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                                        <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center flex-shrink-0">
                                            <Compass size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-base">{t.home.playersPillar3Title}</h4>
                                            <p className="text-gray-400 text-sm mt-1">{t.home.playersPillar3Desc}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/jugadores"
                                className="w-full py-4 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-center transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                            >
                                {t.home.playersBtn} <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Problem 90% vs 10% */}
            <section className="py-24 relative overflow-hidden border-t border-neutral-800/60">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12">
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.home.problemLabel}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">{t.home.problemTitle}</h2>
                        <p className="text-gray-400 text-lg max-w-3xl">{t.home.problemSub}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch mb-8">
                        <div className="md:col-span-9 rounded-2xl bg-neutral-900 border border-neutral-800 p-8 flex flex-col justify-between">
                            <div>
                                <div className="text-3xl md:text-4xl font-extrabold text-white mb-2">{t.home.problemPct90}</div>
                                <div className="text-sm font-bold tracking-wider text-gray-400 uppercase mb-6">{t.home.problemPct90Label}</div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {t.home.problemTags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-gray-300 text-xs font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-3 rounded-2xl bg-fv-accent text-black p-8 flex flex-col justify-center items-center text-center shadow-[0_0_30px_rgba(34,220,118,0.25)]">
                            <div className="text-2xl font-extrabold mb-1">{t.home.problemPct10}</div>
                            <div className="text-xs font-bold uppercase tracking-wider opacity-80">{t.home.problemPct10Label}</div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-neutral-900/70 border border-fv-accent/30 p-6 md:p-8 text-gray-200 text-lg font-medium">
                        {t.home.problemResult}
                    </div>
                </div>
            </section>

            {/* Continuous 4-Step Cycle */}
            <section className="py-24 bg-fv-secondary/30 border-t border-neutral-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.home.cycleLabel}
                        </span>
                        <SectionHeader title={t.home.cycleTitle} subtitle={t.home.cycleSub} centered={true} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {t.home.cycleSteps.map((step, idx) => (
                            <div key={idx} className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-7 hover:border-fv-accent/40 transition-colors">
                                <div className="text-3xl font-black text-fv-accent mb-4">{step.num}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses (Education Pillar) */}
            <section className="py-24 relative border-t border-neutral-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                        <div>
                            <span className="text-fv-accent font-bold tracking-wider text-sm uppercase mb-2 block">{t.home.coursesLabel}</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white">{t.home.coursesTitle} <span className="text-fv-accent">.</span></h2>
                            <p className="text-gray-400 mt-3 max-w-xl text-lg">{t.home.coursesSub}</p>
                        </div>
                        <Link href="/cursos" className="hidden md:flex items-center gap-2 text-white hover:text-fv-accent transition-colors group font-medium">
                            {t.home.coursesLink} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCourses.map((course, index) => (
                            <ProductCard key={index} {...course} />
                        ))}
                        <div className="rounded-2xl border-2 border-dashed border-neutral-800 bg-neutral-900/30 flex flex-col items-center justify-center text-center p-8 hover:border-fv-accent/30 hover:bg-neutral-900/50 transition-all cursor-pointer group">
                            <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center text-gray-500 mb-4 group-hover:text-white group-hover:bg-neutral-700 transition-colors">
                                <Plus size={32} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{t.home.comingSoon}</h3>
                            <p className="text-gray-500 text-sm">{t.home.comingSoonSub}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Packs */}
            <section className="py-24 bg-neutral-900/30 relative overflow-hidden border-t border-neutral-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                        <div>
                            <span className="text-blue-400 font-bold tracking-wider text-sm uppercase mb-2 block">{t.home.packsLabel}</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white">{t.home.packsTitle} <span className="text-fv-accent">.</span></h2>
                            <p className="text-gray-400 mt-3 max-w-xl text-lg">{t.home.packsSub}</p>
                        </div>
                        <Link href="/packs" className="hidden md:flex items-center gap-2 text-white hover:text-fv-accent transition-colors group font-medium">
                            {t.home.packsLink} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {positionPacks.map((pack, index) => (
                            <ProductCard key={index} {...pack} />
                        ))}
                    </div>
                    <div className="mt-12 text-center md:hidden">
                        <Link href="/packs" className="inline-flex items-center gap-2 text-fv-accent hover:text-white transition-colors">
                            {t.home.packsLink} <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 text-center relative overflow-hidden border-t border-neutral-800/60">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800/30 via-neutral-900/0 to-neutral-900/0 pointer-events-none"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
                        {t.home.ctaTitle}
                    </h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">{t.home.ctaSub}</p>
                    <Link href="/contacto" className="inline-flex items-center gap-3 rounded-full bg-fv-accent px-10 py-5 text-xl font-bold text-black shadow-[0_0_20px_rgba(34,220,118,0.4)] hover:shadow-[0_0_40px_rgba(34,220,118,0.6)] hover:bg-[#1fe078] hover:scale-105 transition-all duration-300">
                        {t.home.ctaBtn} <ArrowRight size={20} strokeWidth={2.5} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
