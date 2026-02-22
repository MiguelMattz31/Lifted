'use client';
import { useState } from 'react';
import { startSession, stopSession } from '@/lib/timer'; // Assume this exists based on the user's snippet

export default function StartStopButton({ userId, subjectId }: { userId: string; subjectId: string }) {
    const [active, setActive] = useState(false);
    const [sessionId, setSessionId] = useState<string | null>(null);

    const handleStart = async () => {
        // Simulated Start
        const mockSessionId = 'session-123';
        // const { data, error } = await startSession(userId, subjectId);
        // if (!error && data) {
        setSessionId(mockSessionId);
        setActive(true);
        // }
    };

    const handleStop = async () => {
        if (!sessionId) return;
        // await stopSession(sessionId);
        setActive(false);
        setSessionId(null);
    };

    return (
        <button
            onClick={active ? handleStop : handleStart}
            className={`px-4 py-2 rounded-full font-heading transition-colors shadow-md duration-300 ${active
                    ? 'bg-success text-white hover:bg-emerald-600 border border-success'
                    : 'bg-secondary text-primary hover:bg-cyan-300 border border-secondary'
                }`}
        >
            {active ? 'Parar Sessão' : 'Iniciar Sessão'}
        </button>
    );
}
