'use client';

import { useState } from 'react';
import { 
    Zap, 
    CheckSquare, 
    Flame, 
    Trophy, 
    ChevronRight,
    Circle,
    CheckCircle2,
    Star
} from 'lucide-react';

const challenges = [
    {
        id: 1,
        title: 'Define tu propuesta de valor única',
        xp: 150,
        category: 'Imagen Personal',
        tasks: [
            { id: 't1', text: 'Escribe tu declaración de misión como entrenador', done: true },
            { id: 't2', text: 'Identifica 3 diferenciales respecto a tu competencia', done: false },
            { id: 't3', text: 'Validar propuesta con un colega o mentor', done: false }
        ]
    },
    {
        id: 2,
        title: 'Networking Activo',
        xp: 200,
        category: 'Captación',
        tasks: [
            { id: 't4', text: 'Contactar a 5 potenciales clientes o directivos', done: false },
            { id: 't5', text: 'Preparar pitch de presentación de 60 segundos', done: false }
        ]
    }
];

export default function RetosPage() {
    const [streak, setStreak] = useState(12);

    return (
        <div className="min-h-screen bg-[#020617] p-8 pb-24">
            <div className="max-w-4xl mx-auto">
                
                {/* Header with Streak */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 border-b border-white/5 pb-8 gap-8">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3">
                            <Zap className="text-amber-500" size={40} />
                            RETOS <span className="text-amber-500">SEMANALES</span>
                        </h1>
                        <p className="text-gray-400 mt-2 text-lg">Pasa a la acción y acelera tu crecimiento.</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="bg-amber-500/10 border border-amber-500/20 px-6 py-4 rounded-[2rem] flex items-center gap-4 shadow-[0_0_20px_rgba(245,158,11,0.05)]">
                            <div className="relative">
                                <Flame className="text-amber-500" size={32} />
                                <div className="absolute -inset-1 bg-amber-500 rounded-full blur opacity-20 animate-pulse"></div>
                            </div>
                            <div>
                                <p className="text-2xl font-black text-white leading-none">{streak}</p>
                                <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-1">Días de Racha</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Active Challenges List */}
                    <div className="lg:col-span-8 space-y-8">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] px-2 mb-4">Retos en Curso</h2>
                        
                        {challenges.map((challenge) => (
                            <div key={challenge.id} className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/[0.07] transition-all relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6">
                                    <div className="bg-amber-500/20 text-amber-500 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                                        +{challenge.xp} XP
                                    </div>
                                </div>
                                
                                <div className="mb-6">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-fv-accent uppercase tracking-widest mb-2">
                                        <Star size={12} /> {challenge.category}
                                    </div>
                                    <h3 className="text-2xl font-black text-white">{challenge.title}</h3>
                                </div>

                                <div className="space-y-4 mb-8">
                                    {challenge.tasks.map((task) => (
                                        <div key={task.id} className="flex items-center gap-4 group/task cursor-pointer">
                                            <div className={`shrink-0 transition-colors ${task.done ? 'text-fv-accent' : 'text-gray-700 group-hover/task:text-gray-500'}`}>
                                                {task.done ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                            </div>
                                            <p className={`text-sm font-medium ${task.done ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                                                {task.text}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                    <div 
                                        className="bg-fv-accent h-full rounded-full transition-all duration-1000" 
                                        style={{ width: `${(challenge.tasks.filter(t => t.done).length / challenge.tasks.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Rewards/Sidebar info */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-gradient-to-br from-indigo-600/20 to-transparent border border-white/5 rounded-[2.5rem] p-8 text-center">
                            <Trophy className="text-fv-accent mx-auto mb-4" size={48} />
                            <h3 className="text-xl font-black text-white mb-2">Nivel 8 Próximo</h3>
                            <p className="text-gray-400 text-sm mb-6">Completa los retos de esta semana para subir de nivel.</p>
                            <div className="bg-black/40 rounded-2xl p-4 text-center">
                                <p className="text-xs text-gray-500 font-bold uppercase mb-1">Recompensa</p>
                                <p className="text-lg font-black text-fv-accent">Badge: Ejecutor</p>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
                            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">¿Por qué retos?</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                El conocimiento sin acción es ruido. Los retos te fuerzan a salir de tu zona de confort y son el mayor motor de puntos XP en tu radar de habilidades.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
