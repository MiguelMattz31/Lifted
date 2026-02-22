'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Bar } from 'react-chartjs-2';
import dayjs from 'dayjs';
import StartStopButton from '@/components/StartStopButton';
import ProgressBar from '@/components/ProgressBar';
import TaskList from '@/components/TaskList';
import useUser from '@/lib/useUser';

// Como no Next.js App Router a página não recebe userId via props diretamente igual no componente original,
// Usamos um wrapper que busca o user usando o hook fornecido e renderiza a lógica.
export default function DashboardPageWrapper() {
    const { user, loading } = useUser();

    if (loading) return <p>Carregando painel...</p>;
    if (!user) return <p>Você precisa estar logado para ver o painel.</p>;

    return <DashboardPage userId={user.id} />;
}

function DashboardPage({ userId }: { userId: string }) {
    const [studyData, setStudyData] = useState<number[]>([]);
    const [totalToday, setTotalToday] = useState(0);

    useEffect(() => {
        async function fetchData() {
            const { data: sessions } = await supabase
                .from('study_sessions')
                .select('started_at, duration_seconds')
                .eq('user_id', userId);

            const daily: Record<string, number> = {};
            let todayTotal = 0;

            sessions?.forEach(s => {
                const day = dayjs(s.started_at).format('YYYY-MM-DD');
                daily[day] = (daily[day] || 0) + (s.duration_seconds || 0);

                if (day === dayjs().format('YYYY-MM-DD')) {
                    todayTotal += s.duration_seconds || 0;
                }
            });

            setStudyData(Object.values(daily));
            setTotalToday(todayTotal);
        }

        fetchData();
    }, [userId]);

    return (
        <div className="space-y-6">
            <ProgressBar progress={totalToday / 3600} /> {/* exemplo: progresso em horas */}
            <TaskList userId={userId} />
            <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold mb-4">Gráfico de Estudo</h2>
                <Bar
                    data={{
                        labels: Array.from({ length: studyData.length }, (_, i) => `Dia ${i + 1}`),
                        datasets: [{ label: 'Segundos de Estudo', data: studyData, backgroundColor: 'rgba(59, 130, 246, 0.7)' }]
                    }}
                />
            </div>
            <StartStopButton userId={userId} subjectId="1" />
        </div>
    );
}
