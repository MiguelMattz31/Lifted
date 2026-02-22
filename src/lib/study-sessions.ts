import { supabase } from './supabase';

export async function startSession(userId: string, subjectId: string) {
    const { data, error } = await supabase
        .from('study_sessions')
        .insert({ user_id: userId, subject_id: subjectId, status: 'active' });
    return { data, error };
}

export async function stopSession(sessionId: string) {
    const { data, error } = await supabase
        .from('study_sessions')
        .update({ status: 'completed', ended_at: new Date().toISOString() })
        .eq('id', sessionId);
    return { data, error };
}
