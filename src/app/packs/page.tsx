'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import { useT } from '@/hooks/useTranslation';

export default function PacksPage() {
    const t = useT();
    const [activeCategory, setActiveCategory] = useState<'all' | 'goalkeepers' | 'defenders' | 'midfielders' | 'forwards'>('all');

    const categories = [
        { key: 'all' as const, label: t.packs.all },
        { key: 'goalkeepers' as const, label: t.packs.goalkeepers },
        { key: 'defenders' as const, label: t.packs.defenders },
        { key: 'midfielders' as const, label: t.packs.midfielders },
        { key: 'forwards' as const, label: t.packs.forwards },
    ];

    const packs = [
        { slug: 'porteros', category: 'goalkeepers' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c" },
        { slug: 'laterales', category: 'defenders' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1517466787929-bc90951d6dbb" },
        { slug: 'centrales', category: 'defenders' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1544698310-74ea9d188d17" },
        { slug: 'mediocentros', category: 'midfielders' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018" },
        { slug: 'mediocentros-doble-pivote', category: 'midfielders' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1522778526582-12248ce8b2ca?q=80&w=3540&auto=format&fit=crop", videosCount: 20 },
        { slug: 'interiores', category: 'midfielders' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12" },
        { slug: 'extremos', category: 'forwards' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d" },
        { slug: 'delanteros', category: 'forwards' as const, priceMXN: 979, priceEUR: 49, image: "https://images.unsplash.com/photo-1551958219-acbc608c6377" },
    ].map(p => ({
        ...p,
        type: 'pack' as const,
        title: t.packs.packTitles[p.slug as keyof typeof t.packs.packTitles] || p.slug,
        description: t.packs.packDescs[p.slug as keyof typeof t.packs.packDescs] || '',
    }));

    const filteredPacks = activeCategory === 'all'
        ? packs
        : packs.filter(p => p.category === activeCategory);

    return (
        <div className="bg-fv-primary min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={t.packs.title} subtitle={t.packs.subtitle} />

                {/* Category Filters */}
                <div className="flex flex-wrap gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat.key
                                ? 'bg-fv-accent text-black'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPacks.map((pack, index) => (
                        <ProductCard key={index} {...pack} />
                    ))}
                </div>
            </div>
        </div>
    );
}
