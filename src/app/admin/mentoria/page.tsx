import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Users, Search, ExternalLink } from 'lucide-react';

export const metadata = {
    title: 'Admin Mentoría - Fútbol Visual',
};

// Asegúrate de que este correo coincida con el tuyo de administrador
const ADMIN_EMAIL = 'adrianmarquezytfa@gmail.com';

export default async function AdminMentoriaPage() {
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    // Verificación de seguridad de administrador muy estricta
    if (userError || !user || user.email !== ADMIN_EMAIL) {
        redirect('/');
    }

    // Obtenemos todos los perfiles de mentoría
    const { data: profiles } = await supabase
        .from('mentorship_profiles')
        .select('*')
        .order('updated_at', { ascending: false });

    return (
        <div className="bg-fv-primary min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-neutral-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Users className="text-fv-accent h-8 w-8" />
                            Gestión de <span className="text-fv-accent">Alumnos</span>
                        </h1>
                        <p className="text-gray-400 mt-2">Sala de control central para tus mentorías 1 a 1.</p>
                    </div>
                </div>

                <div className="bg-fv-secondary rounded-2xl border border-neutral-800 overflow-hidden">
                    <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900/50">
                        <h2 className="text-xl font-bold text-white">Directorio Activo</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                            <input 
                                type="text"
                                disabled
                                placeholder="Buscar alumno..." 
                                className="bg-neutral-800 border border-neutral-700 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 focus:outline-none opacity-50 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-neutral-900 border-b border-neutral-800 text-xs uppercase tracking-wider text-gray-500">
                                    <th className="p-4 font-bold">Entrenador (Email)</th>
                                    <th className="p-4 font-bold">Llamadas</th>
                                    <th className="p-4 font-bold">Próxima Cita</th>
                                    <th className="p-4 font-bold text-right">Acción</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-800">
                                {profiles && profiles.length > 0 ? profiles.map((profile) => (
                                    <tr key={profile.id} className="hover:bg-neutral-800/50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold text-white">{profile.full_name || 'Nombre No Registrado'}</div>
                                            <div className="text-sm text-gray-400">{profile.email || `ID: ${profile.user_id.substring(0,8)}...`}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="inline-flex items-center justify-center bg-fv-accent/10 border border-fv-accent/20 text-fv-accent font-bold px-3 py-1 rounded-full text-sm">
                                                {profile.completed_calls}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            {profile.next_call_date ? (
                                                <div className="text-sm text-white">
                                                    {new Date(profile.next_call_date).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}
                                                    <span className="text-gray-400 ml-2">
                                                        {new Date(profile.next_call_date).toLocaleTimeString('es-ES', { hour: '2-digit', minute:'2-digit' })}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-xs text-gray-500 italic px-2 py-1 bg-neutral-800 rounded-md">Sin agendar</span>
                                            )}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link 
                                                href={`/admin/mentoria/${profile.user_id}`}
                                                className="inline-flex items-center justify-center bg-white text-black text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                                            >
                                                Gestionar <ExternalLink size={14} className="ml-2" />
                                            </Link>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-gray-500">
                                            Ningún alumno ha entrado aún a la plataforma de mentorías.<br/>
                                            Una vez que un alumno pulse "Entrar a mi Mentoría", aparecerá aquí automáticamente.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
