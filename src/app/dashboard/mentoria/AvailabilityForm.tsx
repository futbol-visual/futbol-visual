'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Loader2, Plus, Trash2, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

type Availability = {
    id: string;
    day_of_week: number;
    start_time: string;
    end_time: string;
}

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function AvailabilityForm({ initialAvailabilities }: { initialAvailabilities: any[] }) {
    const [availabilities, setAvailabilities] = useState<Availability[]>(initialAvailabilities);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const supabase = createClient();
    const router = useRouter();

    const addSlot = () => {
        setAvailabilities([...availabilities, { id: `new_${Date.now()}`, day_of_week: 1, start_time: '10:00', end_time: '11:00' }]);
    };

    const removeSlot = async (index: number) => {
        const slotToRemove = availabilities[index];
        
        // Si ya existía en la base de datos, la borramos
        if (!slotToRemove.id.startsWith('new_')) {
            setIsLoading(true);
            await supabase.from('mentorship_availabilities').delete().eq('id', slotToRemove.id);
            setIsLoading(false);
        }
        
        setAvailabilities(availabilities.filter((_, i) => i !== index));
    };

    const updateSlot = (index: number, field: keyof Availability, value: any) => {
        const newAvailabilities = [...availabilities];
        newAvailabilities[index] = { ...newAvailabilities[index], [field]: value };
        setAvailabilities(newAvailabilities);
    };

    const handleSave = async () => {
        setIsLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Upsert all. Para los nuevos hay que quitar la id falsa
        const payload = availabilities.map(slot => {
            const data: any = {
                user_id: user.id,
                day_of_week: slot.day_of_week,
                start_time: slot.start_time,
                end_time: slot.end_time,
            };
            if (!slot.id.startsWith('new_')) {
                data.id = slot.id;
            }
            return data;
        });

        if (payload.length > 0) {
            await supabase.from('mentorship_availabilities').upsert(payload);
        }
        
        setShowSuccess(true);
        setIsLoading(false);
        router.refresh();
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div className="space-y-4">
            {availabilities.length === 0 ? (
                <div className="bg-neutral-900 rounded-xl p-4 border border-dashed border-white/10 text-center">
                    <p className="text-gray-400 text-sm mb-3">No tienes horarios añadidos.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {availabilities.map((slot, index) => (
                        <div key={slot.id} className="flex flex-col sm:flex-row gap-3 bg-neutral-900 p-3 rounded-lg items-center border border-white/5">
                            <select 
                                value={slot.day_of_week}
                                onChange={(e) => updateSlot(index, 'day_of_week', parseInt(e.target.value))}
                                className="bg-black text-white text-sm border border-neutral-700 rounded-md p-2 w-full sm:w-auto"
                            >
                                {DAYS.map((day, i) => <option key={i} value={i + 1}>{day}</option>)}
                            </select>
                            
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <input 
                                    type="time" 
                                    value={slot.start_time.substring(0,5)}
                                    onChange={(e) => updateSlot(index, 'start_time', e.target.value)}
                                    className="bg-black text-white text-sm border border-neutral-700 rounded-md p-1.5 w-full sm:w-auto"
                                />
                                <span className="text-gray-500">-</span>
                                <input 
                                    type="time" 
                                    value={slot.end_time.substring(0,5)}
                                    onChange={(e) => updateSlot(index, 'end_time', e.target.value)}
                                    className="bg-black text-white text-sm border border-neutral-700 rounded-md p-1.5 w-full sm:w-auto"
                                />
                            </div>
                            
                            <button 
                                onClick={() => removeSlot(index)}
                                className="text-gray-500 hover:text-red-500 ml-auto p-2 sm:p-0 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <button 
                    onClick={addSlot}
                    className="flex items-center gap-1 text-sm text-fv-accent hover:text-white transition-colors"
                >
                    <Plus size={16} /> Añadir Franja
                </button>

                <div className="flex items-center gap-3">
                    {showSuccess && <span className="text-xs text-fv-accent flex items-center gap-1"><CheckCircle size={14}/> Guardado</span>}
                    <button 
                        onClick={handleSave}
                        disabled={isLoading}
                        className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
                    >
                        {isLoading ? <Loader2 size={16} className="animate-spin" /> : "Guardar Calendario"}
                    </button>
                </div>
            </div>
        </div>
    );
}
