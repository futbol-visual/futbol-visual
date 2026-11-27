'use client';

import { services } from '@/data/services';
import { Check, ArrowRight, Calendar, Info, MessageCircle, Video, Target, Compass, Brain, Crosshair } from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/hooks/useTranslation';

export default function JugadoresPage() {
    const t = useT();

    return (
        <div className="flex min-h-screen flex-col pt-16 bg-fv-primary">
            {/* Hero Section */}
            <section className="relative py-20 md:py-28 overflow-hidden border-b border-neutral-800">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fv-accent/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block py-1 px-4 rounded-full bg-fv-accent/10 border border-fv-accent/20 text-fv-accent text-xs font-bold tracking-widest uppercase mb-6">
                        {t.players.badge}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        {t.players.title}{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-fv-accent to-white">
                            {t.players.titleAccent}
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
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

            {/* The 3 Pillars for Players */}
            <section className="py-20 bg-fv-secondary/30 border-b border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.players.pillarsTitle}</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.players.pillarsSub}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-8 hover:border-fv-accent/40 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <Video size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar1Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar1Desc}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-8 hover:border-fv-accent/40 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <Target size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar2Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar2Desc}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-8 hover:border-fv-accent/40 transition-colors">
                            <div className="w-14 h-14 rounded-2xl bg-fv-accent/15 text-fv-accent flex items-center justify-center mb-6">
                                <Compass size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{t.players.pillar3Title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{t.players.pillar3Desc}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Problem 90% vs 10% (PDF Slide 2) */}
            <section className="py-20 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                        {t.players.problemLabel}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{t.players.problemTitle}</h2>
                    <p className="text-gray-300 text-lg mb-10 max-w-3xl">{t.players.problemSub}</p>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch mb-6">
                        <div className="md:col-span-9 rounded-2xl bg-neutral-900 border border-neutral-800 p-8 flex flex-col justify-between">
                            <div>
                                <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{t.players.pct90}</div>
                                <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">{t.players.pct90Title}</div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {t.players.problemTags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-gray-300 text-xs font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="md:col-span-3 rounded-2xl bg-fv-accent text-black p-8 flex flex-col justify-center text-center">
                            <div className="text-2xl font-extrabold mb-1">{t.players.pct10}</div>
                            <div className="text-sm font-bold mb-3">{t.players.pct10Sub}</div>
                            <div className="text-xs font-extrabold uppercase tracking-wider border-t border-black/20 pt-3">{t.players.pct10Label}</div>
                        </div>
                    </div>

                    <p className="text-right text-sm text-gray-400 mb-8">{t.players.pct10Desc}</p>

                    <div className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-6">
                        <div className="text-fv-accent text-xs font-bold uppercase tracking-wider mb-2">{t.players.problemResultLabel}</div>
                        <p className="text-white font-semibold text-lg">{t.players.problemResult}</p>
                    </div>
                </div>
            </section>

            {/* The Problem & Our Answer (PDF Slide 3) */}
            <section className="py-20 bg-fv-secondary/30 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                        {t.players.answerLabel}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10">{t.players.answerTitle}</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-8">
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">{t.players.problemLabel}</span>
                            <h3 className="text-2xl font-bold text-white mb-4">{t.players.answerLeftTitle}</h3>
                            <p className="text-gray-400 text-sm">{t.players.answerLeftSub}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900 border-2 border-fv-accent/60 p-8 shadow-[0_0_30px_rgba(34,220,118,0.1)]">
                            <span className="text-xs font-bold uppercase tracking-wider text-fv-accent block mb-3">{t.players.answerRightLabel}</span>
                            <h3 className="text-2xl font-bold text-white mb-4">{t.players.answerRightTitle}</h3>
                            <p className="text-gray-300 text-sm">{t.players.answerRightSub}</p>
                        </div>
                    </div>

                    <p className="text-center text-gray-300 text-base md:text-lg max-w-3xl mx-auto">
                        {t.players.answerNote}
                    </p>
                </div>
            </section>

            {/* What We Do + Technical & Tactical (PDF Slides 4 & 5) */}
            <section className="py-20 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                    {/* What we do */}
                    <div>
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.players.whatLabel}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10">{t.players.whatTitle}</h2>

                        <div className="space-y-6 mb-8">
                            {t.players.whatItems.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-5 p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800">
                                    <div className="w-12 h-12 rounded-full bg-fv-accent text-black flex items-center justify-center flex-shrink-0 font-bold">
                                        {idx === 0 ? <Video size={22} /> : idx === 1 ? <MessageCircle size={22} /> : <Target size={22} />}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                        <p className="text-gray-400">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-5 text-sm text-gray-300">
                            {t.players.clubCoord}
                        </div>
                    </div>

                    {/* Technical & Tactical */}
                    <div>
                        <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                            {t.players.focusLabel}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10">{t.players.focusTitle}</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-8">
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="w-12 h-12 rounded-full bg-fv-accent text-black flex items-center justify-center flex-shrink-0">
                                        <Crosshair size={22} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{t.players.techTitle}</h3>
                                </div>
                                <p className="text-gray-300 mb-6">{t.players.techDesc}</p>
                                <ul className="space-y-2.5">
                                    {t.players.techBullets.map((b, i) => (
                                        <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-fv-accent"></span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-8">
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="w-12 h-12 rounded-full bg-fv-accent text-black flex items-center justify-center flex-shrink-0">
                                        <Brain size={22} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{t.players.tactTitle}</h3>
                                </div>
                                <p className="text-gray-300 mb-6">{t.players.tactDesc}</p>
                                <ul className="space-y-2.5">
                                    {t.players.tactBullets.map((b, i) => (
                                        <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-fv-accent"></span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-neutral-900/80 border border-neutral-800 p-6">
                            <span className="text-fv-accent text-xs font-bold uppercase tracking-wider block mb-1">{t.players.focusFooterLabel}</span>
                            <p className="text-white font-semibold">{t.players.focusFooter}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Continuous Cycle (PDF Slide 6) */}
            <section className="py-20 bg-fv-secondary/30 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                        {t.players.cycleLabel}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10">{t.players.cycleTitle}</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {t.players.cycleSteps.map((step, i) => (
                            <div key={i} className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6">
                                <div className="text-2xl font-black text-fv-accent mb-3">{step.num}</div>
                                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-400">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mb-8">
                        <span className="text-fv-accent text-xs font-bold uppercase tracking-wider block mb-4">
                            {t.players.reviewLabel}
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {t.players.reviewQuestions.map((q, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
                                    <div className="w-7 h-7 rounded-full bg-fv-accent text-black flex items-center justify-center flex-shrink-0">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-sm text-gray-200 font-medium">{q}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6">
                        <span className="text-fv-accent text-xs font-bold uppercase tracking-wider block mb-1">{t.players.longTermLabel}</span>
                        <p className="text-white font-medium">{t.players.longTermText}</p>
                    </div>
                </div>
            </section>

            {/* Program & Pricing (PDF Slides 7 & 8) */}
            <section className="py-20 border-b border-neutral-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-fv-accent font-bold tracking-widest text-xs uppercase mb-3 block">
                        {t.players.programLabel}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12">{t.players.programTitle}</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                        <div className="lg:col-span-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 p-8">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-fv-accent mb-6">{t.players.includesTitle}</h3>
                            <ul className="space-y-4">
                                {t.players.includesList.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-fv-accent mt-2 flex-shrink-0"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-6 flex flex-col gap-5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-fv-accent">{t.players.pricingTitle}</h3>

                            <div className="rounded-2xl bg-neutral-900 border-2 border-fv-accent/60 p-6 flex items-center justify-between gap-4 shadow-[0_0_25px_rgba(34,220,118,0.1)]">
                                <div>
                                    <h4 className="text-xl font-bold text-white">{t.players.planWeeklyTitle}</h4>
                                    <p className="text-gray-400 text-sm mt-1">{t.players.planWeeklySub}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <div className="text-2xl md:text-3xl font-extrabold text-fv-accent">
                                        {t.players.planWeeklyPrice} <span className="text-xs font-normal text-gray-400">{t.players.planPerMonth}</span>
                                    </div>
                                    <div className="text-xs text-gray-300 mt-1">{t.players.planWeekly3m}</div>
                                    <div className="text-xs text-gray-300">{t.players.planWeekly6m}</div>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6 flex items-center justify-between gap-4">
                                <div>
                                    <h4 className="text-xl font-bold text-white">{t.players.planBiweeklyTitle}</h4>
                                    <p className="text-gray-400 text-sm mt-1">{t.players.planBiweeklySub}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <div className="text-2xl md:text-3xl font-extrabold text-fv-accent">
                                        {t.players.planBiweeklyPrice} <span className="text-xs font-normal text-gray-400">{t.players.planPerMonth}</span>
                                    </div>
                                    <div className="text-xs text-gray-300 mt-1">{t.players.planBiweekly3m}</div>
                                    <div className="text-xs text-gray-300">{t.players.planBiweekly6m}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                        <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6">
                            <span className="text-fv-accent text-xs font-bold uppercase tracking-wider block mb-2">{t.players.paymentLabel}</span>
                            <p className="text-gray-300 text-sm">{t.players.paymentDesc}</p>
                        </div>
                        <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6">
                            <span className="text-fv-accent text-xs font-bold uppercase tracking-wider block mb-2">{t.players.approachLabel}</span>
                            <p className="text-gray-300 text-sm">{t.players.approachDesc}</p>
                        </div>
                    </div>

                    {/* Quote */}
                    <div className="rounded-3xl bg-neutral-900/90 border border-neutral-800 p-8 md:p-12 text-center">
                        <p className="text-xl md:text-2xl italic text-white leading-relaxed max-w-3xl mx-auto mb-6">
                            {t.players.quote}
                        </p>
                        <p className="text-sm font-semibold text-fv-accent">{t.players.nextStep}</p>
                    </div>
                </div>
            </section>

            {/* Complementary Services Grid */}
            <section className="py-20 bg-fv-secondary/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{t.players.servicesTitle}</h2>
                        <p className="text-gray-400">{t.players.servicesSub}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div key={index} className={`flex flex-col h-full rounded-2xl bg-neutral-900/60 border ${service.border} overflow-hidden hover:scale-[1.01] transition-all duration-300 group shadow-lg`}>
                                    <div className={`p-8 bg-gradient-to-br ${service.color} pb-10`}>
                                        <div className="w-16 h-16 rounded-xl bg-neutral-900/50 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            <Icon size={32} className="text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-1 leading-tight whitespace-pre-line">{service.title}</h3>
                                        <p className={`text-sm font-medium ${service.accentColor} mb-4 uppercase tracking-wide`}>{service.subtitle}</p>
                                        <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                                    </div>
                                    <div className="p-8 pt-0 flex-grow flex flex-col justify-between -mt-6 relative z-10">
                                        <ul className="space-y-3 mb-8">
                                            {service.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                                                    <div className="mt-1 min-w-[16px] min-h-[16px] w-[16px] h-[16px] rounded-full bg-fv-accent/10 flex items-center justify-center">
                                                        <Check size={10} className="text-fv-accent" strokeWidth={3} />
                                                    </div>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="grid grid-cols-2 gap-3 mt-auto">
                                            <Link href={`/jugadores/${service.slug}`} className="w-full py-3 px-4 bg-transparent border border-gray-600 hover:border-white text-gray-300 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                                                <Info size={16} />
                                                {t.players.infoBtn}
                                            </Link>
                                            <Link href="/contacto" className="w-full py-3 px-4 bg-fv-accent hover:bg-[#1fe078] text-black rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-[0_0_15px_rgba(34,220,118,0.2)] hover:shadow-[0_0_20px_rgba(34,220,118,0.4)]">
                                                {service.buttonText}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-10 text-center">
                        <p className="text-gray-500 text-sm">{t.players.priceMXNNote}</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden bg-neutral-900 border-t border-neutral-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.players.ctaTitle}</h2>
                    <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">{t.players.ctaSub}</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/contacto" className="inline-flex items-center gap-3 rounded-full bg-white text-black px-8 py-4 text-lg font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto justify-center">
                            <Calendar size={20} />
                            {t.players.consultBtn}
                        </Link>
                        <a href="https://wa.me/34622778036" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white px-8 py-4 text-lg font-bold hover:bg-[#128C7E] transition-colors w-full sm:w-auto justify-center shadow-lg">
                            <MessageCircle size={20} />
                            {t.players.whatsappBtn}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
