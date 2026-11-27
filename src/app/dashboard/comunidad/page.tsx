import { 
    Users, 
    MessageCircle, 
    Heart, 
    Share2, 
    Award, 
    HelpCircle,
    UserCircle2
} from 'lucide-react';

const posts = [
    {
        id: 1,
        author: 'Marc Serrano',
        role: 'Entrenador Juvenil A',
        type: 'achievement',
        content: '¡Súper contento! Después de 3 meses trabajando la presión tras pérdida como vimos en la mentoría de abril, hoy hemos ganado al líder robando 3 balones decisivos en campo contrario. ¡El proceso funciona! 🚀',
        likes: 12,
        comments: 4,
        time: 'Hace 2 horas'
    },
    {
        id: 2,
        author: 'David L.',
        role: 'Coordinador Metodológico',
        type: 'question',
        content: '¿Alguien usa alguna app específica para el control de carga externa en fútbol base? Estamos probando una pero me parece demasiado compleja para los padres/jugadores.',
        likes: 5,
        comments: 8,
        time: 'Hace 5 horas'
    },
    {
        id: 3,
        author: 'Adrián Márquez',
        role: 'Mentor',
        type: 'announcement',
        content: 'Recordad que mañana a las 20:00 tenemos el análisis técnico del Liverpool de Slot. ¡Nos vemos dentro del área de mentoría!',
        likes: 24,
        comments: 2,
        time: 'Hace 8 horas'
    }
];

export default function ComunidadPage() {
    return (
        <div className="min-h-screen bg-[#020617] p-8 pb-24">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3">
                            <Users className="text-blue-500" size={40} />
                            COMUNIDAD
                        </h1>
                        <p className="text-gray-400 mt-2 text-lg">Comparte, aprende y crece junto a otros profesionales.</p>
                    </div>
                </div>

                {/* Create Post Placeholder */}
                <div className="bg-white/5 border border-white/5 rounded-3xl p-6 mb-12 flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
                        <UserCircle2 className="text-gray-500" size={24} />
                    </div>
                    <div className="flex-1 bg-black/20 border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-text">
                        Comparte un logro, una duda o una reflexión...
                    </div>
                    <button className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold hover:bg-fv-accent transition-colors">
                        Publicar
                    </button>
                </div>

                {/* Feed */}
                <div className="space-y-8">
                    {posts.map((post) => (
                        <div key={post.id} className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/[0.07] transition-all group">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-neutral-800 flex items-center justify-center text-fv-accent font-black text-xl border border-white/5">
                                        {post.author.substring(0, 1)}
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-base leading-none mb-1">{post.author}</h3>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{post.role}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded mb-2 ${
                                        post.type === 'achievement' ? 'bg-fv-accent/10 text-fv-accent' : 
                                        post.type === 'question' ? 'bg-blue-500/10 text-blue-500' : 'bg-purple-500/10 text-purple-500'
                                    }`}>
                                        {post.type === 'achievement' ? 'Logro' : post.type === 'question' ? 'Pregunta' : 'Aviso Mentor'}
                                    </span>
                                    <p className="text-[10px] text-gray-600 font-medium">{post.time}</p>
                                </div>
                            </div>

                            <p className="text-gray-300 leading-relaxed mb-8 text-sm md:text-base">
                                {post.content}
                            </p>

                            <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                                <div className="flex items-center gap-2 text-gray-500 hover:text-rose-500 cursor-pointer transition-colors group/stat">
                                    <Heart size={18} className="group-hover/stat:fill-rose-500" />
                                    <span className="text-xs font-bold">{post.likes}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors group/stat">
                                    <MessageCircle size={18} className="group-hover/stat:fill-blue-500" />
                                    <span className="text-xs font-bold">{post.comments}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 hover:text-fv-accent cursor-pointer transition-colors ml-auto">
                                    <Share2 size={18} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
