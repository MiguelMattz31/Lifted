'use client';
import { useState } from 'react';
import { startSession, stopSession } from '@/lib/study-sessions';

export default function StartStopButton({ userId, subjectId }: { userId: string, subjectId: string }) {
    const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleStart = async () => {
        setLoading(true);
        const { data, error } = await startSession(userId, subjectId);
        if (!error && data) {
            setActiveSessionId(data.id);
        }
        setLoading(false);
    };

    const handleStop = async () => {
        if (activeSessionId) {
            setLoading(true);
            await stopSession(activeSessionId);
            setActiveSessionId(null);
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-4 rounded shadow mt-4">
            <h2 className="text-lg font-bold mb-4">Sessão de Estudo</h2>
            {activeSessionId ? (
                <button
                    onClick={handleStop}
                    disabled={loading}
                    className="bg-red-500 text-white px-4 py-2 rounded focus:outline-none hover:bg-red-600 disabled:opacity-50"
                >
                    {loading ? 'Parando...' : 'Parar'}
                </button>
            ) : (
                <button
                    onClick={handleStart}
                    disabled={loading}
                    className="bg-green-500 text-white px-4 py-2 rounded focus:outline-none hover:bg-green-600 disabled:opacity-50"
                >
                    {loading ? 'Iniciando...' : 'Iniciar'}
                </button>
            )}
        </div>
    );
}
