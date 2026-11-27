'use client';

import Link from 'next/link';
import { ArrowRight, Users, Building2, Target } from 'lucide-react';
import { useT } from '@/hooks/useTranslation';

export default function MentoriaHubPage() {
    const t = useT();

    return (
        <div className="bg-fv-primary min-h-screen flex flex-col justify-center py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
                        {t.mentoring.title1} <br />
                        <span className="text-fv-accent">{t.mentoring.title2}</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
                        {t.mentoring.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Coaches Card */}
                    <Link href="/mentoria/entrenadores" className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-fv-accent/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(34,220,118,0.2)] block h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-fv-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-fv-accent/20 transition-colors">
                                <Users className="text-gray-400 group-hover:text-fv-accent transition-colors" size={32} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{t.mentoring.coachesTitle}</h2>
                            <p className="text-gray-400 text-base flex-grow mb-8">{t.mentoring.coachesDesc}</p>
                            <div className="flex items-center text-fv-accent font-bold group-hover:underline decoration-2 underline-offset-4">
                                {t.mentoring.coachesLink} <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                            </div>
                        </div>
                    </Link>

                    {/* Players Card */}
                    <Link href="/jugadores" className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-fv-accent/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(34,220,118,0.2)] block h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-fv-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-fv-accent/20 transition-colors">
                                <Target className="text-gray-400 group-hover:text-fv-accent transition-colors" size={32} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{t.mentoring.playersTitle}</h2>
                            <p className="text-gray-400 text-base flex-grow mb-8">{t.mentoring.playersDesc}</p>
                            <div className="flex items-center text-fv-accent font-bold group-hover:underline decoration-2 underline-offset-4">
                                {t.mentoring.playersLink} <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                            </div>
                        </div>
                    </Link>

                    {/* Institutions Card */}
                    <Link href="/mentoria/instituciones" className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(59,130,246,0.2)] block h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-500/20 transition-colors">
                                <Building2 className="text-gray-400 group-hover:text-blue-400 transition-colors" size={32} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{t.mentoring.institutionsTitle}</h2>
                            <p className="text-gray-400 text-base flex-grow mb-8">{t.mentoring.institutionsDesc}</p>
                            <div className="flex items-center text-blue-400 font-bold group-hover:underline decoration-2 underline-offset-4">
                                {t.mentoring.institutionsLink} <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
