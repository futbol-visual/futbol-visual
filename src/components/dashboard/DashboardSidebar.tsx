'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    Home, 
    Compass, 
    Target, 
    Zap, 
    Users, 
    User, 
    LogOut, 
    ChevronRight,
    Award
} from 'lucide-react';

interface SidebarProps {
    userName: string;
}

export default function DashboardSidebar({ userName }: SidebarProps) {
    const pathname = usePathname();

    const navItems = [
        { name: 'Inicio', href: '/dashboard', icon: Home },
        { name: 'Mi Camino', href: '/dashboard/camino', icon: Compass },
        { name: 'Mentoría', href: '/dashboard/mentoria', icon: Target },
        { name: 'Retos', href: '/dashboard/retos', icon: Zap },
        { name: 'Comunidad', href: '/dashboard/comunidad', icon: Users },
        { name: 'Cuenta', href: '/dashboard/cuenta', icon: User },
    ];

    return (
        <aside className="w-72 bg-[#020617] border-r border-white/5 h-screen flex flex-col sticky top-0 shrink-0 overflow-y-auto overflow-x-hidden">
            {/* User Profile Section - RPG Style */}
            <div className="p-8 pb-4">
                <div className="relative w-24 h-24 mx-auto mb-4 group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-fv-accent to-emerald-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative w-24 h-24 rounded-full bg-neutral-900 border-2 border-fv-accent/30 overflow-hidden flex items-center justify-center text-4xl font-bold text-white uppercase shadow-2xl">
                        {userName.substring(0, 2)}
                    </div>
                </div>
                
                <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-white mb-1">{userName}</h2>
                    <p className="text-sm text-fv-accent font-medium tracking-wide">Entrenador de Fútbol</p>
                </div>

                {/* Level & XP */}
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mb-6">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-fv-accent/20 flex items-center justify-center">
                            <Award className="text-fv-accent" size={18} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-white uppercase tracking-tighter">Nivel 7</p>
                            <p className="text-[10px] text-gray-400">Entrenador Avanzado</p>
                        </div>
                    </div>
                    
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-end text-[10px]">
                            <span className="text-gray-400 font-bold uppercase">Puntuación Actual</span>
                            <span className="text-white font-black">752 <span className="text-gray-500">/ 1000</span></span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-gradient-to-r from-fv-accent to-emerald-400 h-full rounded-full transition-all duration-1000" style={{ width: '75.2%' }}></div>
                        </div>
                    </div>
                </div>

                {/* 3-Month Goal */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Meta a 3 meses</p>
                    </div>
                    <Link href="/dashboard/metas" className="group block mb-3">
                        <p className="text-xs text-gray-300 leading-relaxed font-medium group-hover:text-fv-accent transition-colors flex items-center gap-1">
                            Consolidar mi proyecto y cerrar 5 nuevos equipos
                            <ChevronRight size={12} className="shrink-0" />
                        </p>
                    </Link>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-fv-accent h-full rounded-full transition-all duration-1000" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 text-right">65% completado</p>
                </div>
            </div>

            {/* Main Menu */}
            <nav className="flex-1 px-4 mb-8">
                <ul className="space-y-1.5">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-fv-accent text-black shadow-[0_10px_15px_-3px_rgba(34,220,118,0.2)]' 
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <item.icon size={20} className={`${isActive ? 'text-black' : 'text-gray-500 group-hover:text-fv-accent'} transition-colors`} />
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Help Section */}
            <div className="px-6 mb-8 mt-auto">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-fv-accent/30 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 mb-1">
                        <div className="w-2 h-2 rounded-full bg-fv-accent animate-pulse"></div>
                        <p className="text-xs font-bold text-white">¿Necesitas ayuda?</p>
                    </div>
                    <p className="text-[10px] text-gray-500 group-hover:text-gray-400 transition-colors">Escríbenos cuando quieras</p>
                </div>
            </div>
        </aside>
    );
}
