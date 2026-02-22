'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Bar } from 'react-chartjs-2';
import dayjs from 'dayjs';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function StudyDashboard({ userId }: { userId: string }) {
    const [data, setData] = useState<number[]>([]);

    useEffect(() => {
        async function fetchData() {
            const { data: sessions } = await supabase
                .from('study_sessions')
                .select('started_at, duration_seconds')
                .eq('user_id', userId);

            const daily: Record<string, number> = {};
            sessions?.forEach(s => {
                const day = dayjs(s.started_at).format('YYYY-MM-DD');
                daily[day] = (daily[day] || 0) + (s.duration_seconds || 0);
            });

            setData(Object.values(daily));
        }
        fetchData();
    }, [userId]);

    return (
        <Bar
            data={{
                labels: Array.from({ length: data.length }, (_, i) => `Day ${i + 1}`),
                datasets: [{ label: 'Study Seconds', data }]
            }}
        />
    );
}
