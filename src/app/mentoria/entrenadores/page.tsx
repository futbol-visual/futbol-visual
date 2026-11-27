'use client';

import SectionHeader from '@/components/SectionHeader';
import { Target, Users, BarChart2, Video, Rocket, Award, BookOpen, Briefcase, Check } from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/hooks/useTranslation';

export default function MentoriaEntrenadoresPage() {
    const t = useT();

    return (
        <div className="bg-fv-primary min-h-screen pt-16">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-fv-primary pb-16 pt-20 sm:pb-24 lg:pb-28 border-b border-neutral-800">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-fv-accent/20 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block py-1 px-4 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-widest uppercase mb-6">
                        {t.coaches.badge}
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
                        {t.coaches.title1} <br />
                        <span className="text-fv-accent">{t.coaches.title2}</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
                        {t.coaches.subtitle}
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link
                            href="/contacto"
                            className="rounded-full bg-fv-accent px-8 py-3.5 text-base font-bold text-black shadow-sm hover:bg-green-400 transition-colors"
                        >
                            {t.coaches.ctaBtn}
                        </Link>
                    </div>
                </div>
            </div>

            {/* The 3 Pillars for Coaches */}
            <div className="py-20 bg-fv-secondary/40 border-b border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title={t.coaches.pillarsTitle} subtitle={t.coaches.pillarsSub} centered={true} />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
                        {/* Pillar 1: Formación */}
                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8 hover:border-fv-accent/50 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <BookOpen size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">{t.coaches.pillar1Title}</h3>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{t.coaches.pillar1Desc}</p>
                            <ul className="space-y-2.5">
                                {t.coaches.pillar1Bullets.map((b, i) => (
                                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                                        <Check size={15} className="text-fv-accent flex-shrink-0" />
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Pillar 2: Acompañamiento */}
                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8 hover:border-fv-accent/50 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <Users size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">{t.coaches.pillar2Title}</h3>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{t.coaches.pillar2Desc}</p>
                            <ul className="space-y-2.5">
                                {t.coaches.pillar2Bullets.map((b, i) => (
                                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                                        <Check size={15} className="text-fv-accent flex-shrink-0" />
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Pillar 3: Oportunidades Laborales */}
                        <div className="rounded-2xl bg-fv-primary border border-neutral-800 p-8 hover:border-fv-accent/50 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <Briefcase size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">{t.coaches.pillar3Title}</h3>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{t.coaches.pillar3Desc}</p>
                            <ul className="space-y-2.5">
                                {t.coaches.pillar3Bullets.map((b, i) => (
                                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                                        <Check size={15} className="text-fv-accent flex-shrink-0" />
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Problems & Results */}
            <div className="bg-fv-secondary py-20 border-b border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeader title={t.coaches.problemsTitle} subtitle={t.coaches.problemsSub} />
                            <ul className="space-y-6 mt-8">
                                <li className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-red-500">
                                        <Target />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{t.coaches.problem1Title}</h3>
                                        <p className="text-gray-400">{t.coaches.problem1Desc}</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-red-500">
                                        <BarChart2 />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{t.coaches.problem2Title}</h3>
                                        <p className="text-gray-400">{t.coaches.problem2Desc}</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-red-500">
                                        <Rocket />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{t.coaches.problem3Title}</h3>
                                        <p className="text-gray-400">{t.coaches.problem3Desc}</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-gradient-to-tr from-fv-accent to-blue-500 rounded-2xl opacity-20 absolute -inset-4 blur-2xl"></div>
                            <div className="relative bg-fv-primary border border-neutral-800 rounded-2xl p-8">
                                <h3 className="text-2xl font-bold text-white mb-6">{t.coaches.resultsTitle}</h3>
                                <ul className="space-y-4">
                                    {t.coaches.resultsList.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300">
                                            <Award className="text-fv-accent flex-shrink-0" size={20} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* How it works */}
            <div className="py-20 bg-fv-primary">
                <SectionHeader title={t.coaches.howTitle} subtitle={t.coaches.howSub} centered={true} />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {t.coaches.howSteps.map((step, i) => (
                        <div key={i} className="bg-fv-secondary p-8 rounded-2xl border border-neutral-800 text-center hover:border-fv-accent transition-colors group">
                            <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center text-white mx-auto mb-6 group-hover:bg-fv-accent group-hover:text-black transition-colors">
                                {i === 0 ? <Video size={32} /> : i === 1 ? <Users size={32} /> : <Briefcase size={32} />}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400">{step.desc}</p>
                        </div>
                    ))}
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
