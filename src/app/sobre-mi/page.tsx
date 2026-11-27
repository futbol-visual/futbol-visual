'use client';

import SectionHeader from '@/components/SectionHeader';
import { useT } from '@/hooks/useTranslation';

export default function AboutPage() {
    const t = useT();

    return (
        <div className="bg-fv-primary min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div>
                        <SectionHeader
                            title={t.about.title}
                            subtitle={t.about.subtitle}
                        />
                        <div className="prose prose-invert text-gray-300 space-y-6">
                            <p>{t.about.p1}</p>
                            <p>{t.about.p2}</p>
                            <p>{t.about.p3}</p>
                            <p>{t.about.p4}</p>
                            <h3 className="text-xl font-bold text-white mt-8">{t.about.futureTitle}</h3>
                            <p>{t.about.futureDesc}</p>
                        </div>
                    </div>

                    <div className="mt-12 lg:mt-0 relative">
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden relative shadow-2xl border border-neutral-800">
                            <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center">
                                <div className="bg-cover bg-center absolute inset-0 opacity-60" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=3540&auto=format&fit=crop')" }}></div>
                                <div className="relative z-10 text-center p-8 bg-black/50 backdrop-blur-sm rounded-xl m-8">
                                    <p className="text-white font-bold text-2xl">Adrián Márquez</p>
                                    <p className="text-fv-accent">{t.about.role}</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-fv-accent/20 rounded-full blur-2xl"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-fv-accent/20 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
