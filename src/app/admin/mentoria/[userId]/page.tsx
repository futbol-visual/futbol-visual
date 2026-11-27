import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User, Clock } from 'lucide-react';
import AdminActionsForm from './AdminActionsForm';

export const metadata = {
    title: 'Gestionar Alumno - Fútbol Visual',
};

const ADMIN_EMAIL = 'adrianmarquezytfa@gmail.com';
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default async function AdminMentoriaDetailPage({ params }: { params: { userId: string } }) {
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user || user.email !== ADMIN_EMAIL) {
        redirect('/');
    }

    const { userId } = params;

    // Fetch data
    const { data: profile } = await supabase.from('mentorship_profiles').select('*').eq('user_id', userId).single();
    const { data: availabilities } = await supabase.from('mentorship_availabilities').select('*').eq('user_id', userId).order('day_of_week').order('start_time');

    if (!profile) {
        return <div className="text-white text-center py-20">No se encontró el perfil de mentoría para este usuario.</div>;
    }

    return (
        <div className="bg-fv-primary min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="mb-8">
                    <Link href="/admin/mentoria" className="text-gray-400 hover:text-white text-sm mb-4 inline-flex items-center gap-2">
                        <ArrowLeft size={16} /> Volver a Alumnos
                    </Link>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <User className="text-fv-accent h-8 w-8" />
                        Gestionando a <span className="text-fv-accent">{profile.full_name || 'Alunno Sin Nombre'}</span>
                    </h1>
                    <p className="text-gray-400 mt-1">{profile.email || userId}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Columna Izquierda: Los Controles del Admin */}
                    <div className="lg:col-span-8">
                        <AdminActionsForm userId={userId} profile={profile} />
                    </div>

                    {/* Columna Derecha: Disponibilidad del Alumno (Read Only) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800">
                            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><Clock size={20} className="text-fv-accent"/> Horarios Libres Marcados</h3>
                            
                            {availabilities && availabilities.length > 0 ? (
                                <ul className="space-y-3">
                                    {availabilities.map((slot: any) => (
                                        <li key={slot.id} className="bg-black border border-white/5 p-3 rounded-lg flex justify-between items-center">
                                            <span className="text-white font-bold text-sm">{DAYS[slot.day_of_week - 1]}</span>
                                            <span className="text-fv-accent text-sm bg-fv-accent/10 px-2 py-1 rounded">
                                                {slot.start_time.substring(0,5)} - {slot.end_time.substring(0,5)}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 text-sm italic">El alumno no ha marcado ninguna franja horaria todavía.</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
