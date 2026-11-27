import { Suspense } from 'react';
import Link from 'next/link';
import { PlayCircle, ExternalLink, BookOpen } from 'lucide-react';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { coursesData } from '@/data/courses';
import { packsData } from '@/data/packs';

export const metadata = {
    title: 'Mis Cursos - Fútbol Visual',
    description: 'Acceso a tus formaciones adquiridas.',
};

export default async function StudentCoursesPage() {
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect('/login');
    }

    // Fetch user purchases
    const { data: purchases } = await supabase
        .from('purchases')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'completed');

    // Combine courses and packs for display
    const allContent = { ...coursesData, ...packsData };
    const userPurchases = (purchases || []).map(p => ({
        ...p,
        details: allContent[p.product_slug as keyof typeof allContent]
    })).filter(p => p.details);

    return (
        <div className="min-h-screen bg-[#020617] p-8 pb-20">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <BookOpen className="text-fv-accent" size={32} />
                            Mis Cursos y <span className="text-fv-accent">Packs</span>
                        </h1>
                        <p className="text-gray-400 mt-2">Accede a todo tu contenido de formación técnica.</p>
                    </div>
                </div>

                {userPurchases.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {userPurchases.map((purchase) => (
                            <Link
                                key={purchase.id}
                                href={`/dashboard/${'videos' in purchase.details ? 'pack' : 'curso'}/${purchase.product_slug}`}
                                className="group bg-white/5 border border-white/5 rounded-3xl overflow-hidden hover:bg-white/[0.07] transition-all cursor-pointer block border-white/10 hover:border-fv-accent/30 shadow-2xl"
                            >
                                <div className="aspect-video relative overflow-hidden">
                                     <div
                                        className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                                        style={{ backgroundImage: `url('${purchase.details.image || 'https://images.unsplash.com/photo-1517466787929-bc90951d6dbb?auto=format&fit=crop&w=800'}')` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                                        <div className="w-14 h-14 bg-fv-accent rounded-full flex items-center justify-center text-black shadow-2xl">
                                            <PlayCircle fill="black" size={28} />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-white font-bold text-base mb-1 truncate">{purchase.details.title}</p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                            {'videos' in purchase.details ? 'Pack de Video' : 'Curso Especializado'}
                                        </p>
                                        <span className="text-[10px] bg-fv-accent/10 text-fv-accent px-2 py-0.5 rounded-full border border-fv-accent/20 font-bold uppercase">
                                            Acceso Completo
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <BookOpen className="text-gray-600" size={32} />
                        </div>
                        <p className="text-gray-400 mb-6 text-lg">Aún no tienes cursos o packs adquiridos.</p>
                        <Link href="/cursos" className="inline-flex items-center gap-2 bg-fv-accent text-black font-black px-8 py-3 rounded-2xl hover:scale-105 transition-all shadow-xl text-sm uppercase tracking-tight">
                            Explorar Catálogo <ExternalLink size={16} />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
