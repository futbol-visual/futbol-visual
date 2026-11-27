import { 
    User, 
    CreditCard, 
    Package, 
    Bell, 
    ChevronRight, 
    Download,
    Target,
    LogOut,
    CheckCircle2
} from 'lucide-react';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function CuentaPage() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect('/login');

    const billingHistory = [
        { id: '#FV-8921', date: '15 Abr 2026', amount: '197,00€', status: 'Pagada' },
        { id: '#FV-7712', date: '15 Mar 2026', amount: '197,00€', status: 'Pagada' },
    ];

    return (
        <div className="min-h-screen bg-[#020617] p-8 pb-24">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-12 border-b border-white/5 pb-8">
                    <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3">
                        <User className="text-fv-accent" size={40} />
                        MI <span className="text-fv-accent">CUENTA</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-lg">Configuración de tu perfil y gestión administrativa.</p>
                </div>

                <div className="space-y-8">
                    {/* Profile & Goal */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
                            <h2 className="text-sm font-black text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                                <User size={16} className="text-fv-accent" /> Perfil Profesional
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">Email de Acceso</label>
                                    <div className="bg-black/20 border border-white/5 p-4 rounded-xl text-gray-400 text-sm">
                                        {user.email}
                                    </div>
                                </div>
                                <button className="w-full text-xs font-bold text-gray-400 border border-white/10 p-3 rounded-xl hover:bg-white/5 transition-all">
                                    Cambiar Contraseña
                                </button>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
                            <h2 className="text-sm font-black text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                                <Target size={16} className="text-fv-accent" /> Meta Estratégica
                            </h2>
                            <div className="space-y-4">
                                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                                    Este objetivo preside tu dashboard y afecta a tus áreas recomendadas.
                                </p>
                                <textarea 
                                    className="w-full bg-black/20 border border-white/5 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-fv-accent transition-all h-24 resize-none"
                                    defaultValue="Consolidar mi proyecto y cerrar 5 nuevos equipos."
                                />
                                <button className="w-full bg-white text-black text-xs font-black p-3 rounded-xl hover:bg-fv-accent transition-all uppercase tracking-tighter">
                                    Guardar Cambios
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Billing */}
                    <div className="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden">
                        <div className="p-8 border-b border-white/5">
                            <h2 className="text-sm font-black text-white mb-1 uppercase tracking-widest flex items-center gap-2">
                                <CreditCard size={16} className="text-fv-accent" /> Historial de Pagos
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] text-gray-500 uppercase tracking-widest bg-black/20">
                                        <th className="p-4 pl-8">Factura</th>
                                        <th className="p-4">Fecha</th>
                                        <th className="p-4">Importe</th>
                                        <th className="p-4">Estado</th>
                                        <th className="p-4 pr-8 text-right">PDF</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-sm">
                                    {billingHistory.map((bill) => (
                                        <tr key={bill.id} className="hover:bg-white/[0.02]">
                                            <td className="p-4 pl-8 font-bold text-white">{bill.id}</td>
                                            <td className="p-4 text-gray-400">{bill.date}</td>
                                            <td className="p-4 text-white font-bold">{bill.amount}</td>
                                            <td className="p-4">
                                                <span className="bg-fv-accent/10 text-fv-accent text-[10px] font-black px-2 py-0.5 rounded tracking-widest uppercase border border-fv-accent/20">
                                                    {bill.status}
                                                </span>
                                            </td>
                                            <td className="p-4 pr-8 text-right">
                                                <button className="text-gray-500 hover:text-white transition-colors">
                                                    <Download size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="flex justify-between items-center bg-rose-500/5 border border-rose-500/10 rounded-3xl p-6">
                        <div>
                            <p className="text-sm font-bold text-rose-200">Zona de Seguridad</p>
                            <p className="text-[10px] text-rose-500/60 uppercase tracking-widest font-black">Cierre de sesión de la plataforma</p>
                        </div>
                        <button className="bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white px-6 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2">
                            <LogOut size={16} /> Salir
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
