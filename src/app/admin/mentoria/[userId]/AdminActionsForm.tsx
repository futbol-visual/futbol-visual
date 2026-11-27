'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Loader2, Plus, Calendar, Save, FileText, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminActionsForm({ userId, profile }: { userId: string, profile: any }) {
    const supabase = createClient();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    // Form states
    const [completedCalls, setCompletedCalls] = useState(profile?.completed_calls || 0);
    const [goals, setGoals] = useState(profile?.goals || '');
    const [nextCallDate, setNextCallDate] = useState(profile?.next_call_date ? new Date(profile.next_call_date).toISOString().slice(0, 16) : '');
    
    const [fileTitle, setFileTitle] = useState('');
    const [fileUrl, setFileUrl] = useState('');
    
    const [sessionSummary, setSessionSummary] = useState('');

    const showNotif = (msg: string) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
        router.refresh();
    };

    const updateProfile = async () => {
        setIsLoading(true);
        await supabase.from('mentorship_profiles').update({
            completed_calls: completedCalls,
            goals: goals,
            next_call_date: nextCallDate ? new Date(nextCallDate).toISOString() : null
        }).eq('user_id', userId);
        setIsLoading(false);
        showNotif('Perfil general actualizado');
    };

    const addFile = async () => {
        if (!fileTitle || !fileUrl) return;
        setIsLoading(true);
        await supabase.from('mentorship_files').insert([{
            user_id: userId,
            title: fileTitle,
            url: fileUrl
        }]);
        setFileTitle('');
        setFileUrl('');
        setIsLoading(false);
        showNotif('Fichero subido con éxito');
    };

    const addSession = async () => {
        if (!sessionSummary) return;
        setIsLoading(true);
        await supabase.from('mentorship_sessions').insert([{
            user_id: userId,
            session_date: new Date().toISOString(),
            summary: sessionSummary
        }]);
        
        // Auto increment calls
        const newCalls = Number(completedCalls) + 1;
        setCompletedCalls(newCalls);
        await supabase.from('mentorship_profiles').update({ completed_calls: newCalls }).eq('user_id', userId);
        
        setSessionSummary('');
        setIsLoading(false);
        showNotif('Acta de sesión añadida');
    };

    return (
        <div className="space-y-8">
            {successMsg && (
                <div className="fixed bottom-4 right-4 bg-fv-accent text-black px-6 py-3 rounded-lg font-bold shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-5 z-50">
                    <CheckCircle size={20} /> {successMsg}
                </div>
            )}

            {/* SECCIÓN 1: Perfil y Objetivos */}
            <div className="bg-fv-secondary p-6 rounded-2xl border border-neutral-800 space-y-4">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><Save size={20} className="text-fv-accent"/> Controles Principales</h3>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">Videollamadas Completadas</label>
                        <input type="number" value={completedCalls} onChange={(e) => setCompletedCalls(e.target.value)} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">Próxima Fecha de Llamada</label>
                        <input type="datetime-local" value={nextCallDate} onChange={(e) => setNextCallDate(e.target.value)} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert" />
                    </div>
                </div>

                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">Objetivos del Alumno</label>
                    <textarea rows={4} value={goals} onChange={(e) => setGoals(e.target.value)} placeholder="Ej: Mejorar salida de balón, trabajar presión alta..." className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none" />
                </div>

                <div className="flex justify-end">
                    <button onClick={updateProfile} disabled={isLoading} className="bg-fv-accent text-black font-bold px-6 py-2 rounded-lg hover:bg-green-400 flex items-center gap-2">
                        {isLoading ? <Loader2 size={16} className="animate-spin" /> : "Guardar Perfil"}
                    </button>
                </div>
            </div>

            {/* SECCIÓN 2: Subir Enlace / Tarea */}
            <div className="bg-fv-secondary p-6 rounded-2xl border border-neutral-800 space-y-4">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><Plus size={20} className="text-fv-accent"/> Compartir Fichero/Vídeo</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" value={fileTitle} onChange={(e) => setFileTitle(e.target.value)} placeholder="Título (ej: Corte de Vídeo Presión)" className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none" />
                    <input type="url" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} placeholder="Enlace (Google Drive, Youtube...)" className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none" />
                </div>
                <div className="flex justify-end">
                    <button onClick={addFile} disabled={isLoading || !fileTitle || !fileUrl} className="bg-white text-black font-bold px-6 py-2 rounded-lg hover:bg-gray-200 disabled:opacity-50">
                        Subir Fichero
                    </button>
                </div>
            </div>

            {/* SECCIÓN 3: Redactar Acta */}
            <div className="bg-fv-secondary p-6 rounded-2xl border border-neutral-800 space-y-4">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><FileText size={20} className="text-fv-accent"/> Redactar Acta de Sesión Hoy</h3>
                <textarea rows={5} value={sessionSummary} onChange={(e) => setSessionSummary(e.target.value)} placeholder="Escribe el resumen y conclusiones de la videollamada actual..." className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-fv-accent outline-none" />
                <div className="flex justify-end">
                    <button onClick={addSession} disabled={isLoading || !sessionSummary} className="bg-white text-black font-bold px-6 py-2 rounded-lg hover:bg-gray-200 disabled:opacity-50">
                        Publicar Acta y Sumar Llamada 🔥
                    </button>
                </div>
            </div>

        </div>
    );
}
