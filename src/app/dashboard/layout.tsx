import { createClient } from '@/utils/supabase/server';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const supabase = createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
        redirect('/login');
    }

    const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Entrenador';

    return (
        <div className="flex min-h-screen bg-fv-primary text-white">
            <DashboardSidebar userName={userName} />
            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto w-full">
                {/* Quitar background extra para heredar bg-fv-primary, añadir un contenedor genérico si se necesita,
                    pero este flex-1 se asegura de ocupar la derecha completa. */}
                {children}
            </div>
        </div>
    );
}
