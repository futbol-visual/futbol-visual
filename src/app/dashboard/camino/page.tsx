import { 
    CheckCircle2, 
    Circle, 
    Lock, 
    Play, 
    Compass, 
    ChevronRight,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const levels = [
    {
        id: 1,
        title: 'Nivel 1: Fundamentos',
        status: 'completed',
        modules: [
            { id: 'm1', title: 'El Ojo Táctico: Ver lo que otros no ven', status: 'completed' },
            { id: 'm2', title: 'Estructura de Entrenamiento Moderno', status: 'completed' },
        ]
    },
    {
        id: 2,
        title: 'Nivel 2: Validación',
        status: 'in-progress',
        modules: [
            { id: 'm3', title: 'Metodología aplicada al campo', status: 'active' },
            { id: 'm4', title: 'Comunicación y Liderazgo de vestuario', status: 'locked' },
        ]
    },
    {
        id: 3,
        title: 'Nivel 3: Escalado',
        status: 'locked',
        modules: [
            { id: 'm5', title: 'Tu Marca Personal: De Entrenador a Referente', status: 'locked' },
            { id: 'm6', title: 'Sistemas de Captación y Networking', status: 'locked' },
        ]
    }
];

export default function CaminoPage() {
    return (
        <div className="min-h-screen bg-[#020617] p-8 pb-24">
            <div className="max-w-4xl mx-auto">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/5 pb-8 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3">
                            <Compass className="text-fv-accent" size={40} />
                            MI <span className="text-fv-accent">CAMINO</span>
                        </h1>
                        <p className="text-gray-400 mt-2 text-lg">Tu hoja de ruta personalizada hacia el éxito profesional.</p>
                    </div>
                    
                    <button className="bg-fv-accent text-black font-black px-8 py-4 rounded-2xl hover:scale-105 transition-all shadow-[0_10px_20px_-5px_rgba(34,220,118,0.3)] flex items-center gap-3 uppercase text-sm tracking-tight">
                        Continuar mi camino <ArrowRight size={18} />
                    </button>
                </div>

                {/* Roadmap List */}
                <div className="space-y-16 relative">
                    {/* Connecting Line */}
                    <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-fv-accent via-fv-accent/30 to-white/5 hidden md:block"></div>

                    {levels.map((level) => (
                        <div key={level.id} className="relative pl-0 md:pl-16">
                            {/* Level Indicator (Absolute on desktop) */}
                            <div className={`hidden md:flex absolute left-0 top-0 w-14 h-14 rounded-full items-center justify-center border-2 z-10 ${
                                level.status === 'completed' ? 'bg-fv-accent border-fv-accent text-black' : 
                                level.status === 'in-progress' ? 'bg-neutral-900 border-fv-accent text-fv-accent animate-pulse shadow-[0_0_15px_rgba(34,220,118,0.2)]' : 
                                'bg-neutral-900 border-white/10 text-gray-700'
                            }`}>
                                {level.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                            </div>

                            <div className="mb-6">
                                <h2 className={`text-2xl font-black uppercase tracking-tight ${level.status === 'locked' ? 'text-gray-600' : 'text-white'}`}>
                                    {level.title}
                                </h2>
                                <div className="w-full bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
                                    <div className={`h-full rounded-full transition-all duration-1000 ${
                                        level.status === 'completed' ? 'w-full bg-fv-accent' : 
                                        level.status === 'in-progress' ? 'w-1/2 bg-fv-accent' : 'w-0'
                                    }`}></div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {level.modules.map((module) => (
                                    <div 
                                        key={module.id} 
                                        className={`group p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                                            module.status === 'completed' ? 'bg-white/[0.03] border-white/5' :
                                            module.status === 'active' ? 'bg-white/5 border-fv-accent shadow-[0_0_20px_rgba(34,220,118,0.05)] cursor-pointer hover:bg-white/[0.08]' :
                                            'bg-neutral-900/40 border-white/5 opacity-50 grayscale'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                                module.status === 'active' ? 'bg-fv-accent text-black' : 'bg-white/5 text-gray-500'
                                            }`}>
                                                {module.status === 'completed' ? <CheckCircle2 size={20} /> : 
                                                 module.status === 'locked' ? <Lock size={20} /> : <Play size={20} />}
                                            </div>
                                            {module.status === 'active' && (
                                                <span className="text-[10px] font-black text-fv-accent uppercase tracking-widest bg-fv-accent/10 px-2 py-1 rounded">
                                                    Disponible
                                                </span>
                                            )}
                                        </div>
                                        <h3 className={`font-bold leading-tight ${module.status === 'locked' ? 'text-gray-500' : 'text-white'}`}>
                                            {module.title}
                                        </h3>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Lección 04/12</span>
                                            {module.status === 'active' && (
                                                <ChevronRight className="text-fv-accent group-hover:translate-x-1 transition-transform" size={18} />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
