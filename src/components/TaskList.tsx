'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function TaskList({ userId }: { userId: string }) {
    const [tasks, setTasks] = useState<any[]>([]);

    useEffect(() => {
        async function fetchTasks() {
            const { data } = await supabase
                .from('tasks')
                .select('*')
                .eq('user_id', userId);
            setTasks(data || []);
        }
        fetchTasks();
    }, [userId]);

    return (
        <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold mb-4">Tarefas</h2>
            <ul className="space-y-2">
                {tasks.map(task => (
                    <li key={task.id} className="flex justify-between">
                        <span>{task.title}</span>
                        <span>{task.completed ? '✔️' : '❌'}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
