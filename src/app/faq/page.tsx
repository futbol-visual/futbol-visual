'use client';

import SectionHeader from '@/components/SectionHeader';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useT } from '@/hooks/useTranslation';

export default function FAQPage() {
    const t = useT();

    return (
        <div className="bg-fv-primary min-h-screen py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    title={t.faq.title}
                    subtitle={t.faq.subtitle}
                    centered={true}
                />
                <div className="mt-12 space-y-4">
                    {t.faq.items.map((faq, index) => (
                        <FAQItem key={index} question={faq.q} answer={faq.a} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-neutral-800 rounded-xl overflow-hidden bg-fv-secondary/30">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors focus:outline-none"
            >
                <span className="font-bold text-white text-lg">{question}</span>
                {isOpen ? <ChevronUp className="text-fv-accent" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {isOpen && (
                <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-neutral-800/50">
                    <div className="pt-4">{answer}</div>
                </div>
            )}
        </div>
    );
}
