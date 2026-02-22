export type Database = {
    public: {
        Tables: {
            subjects: {
                Row: { id: string; user_id: string; name: string; color: string | null; created_at: string };
                Insert: { id?: string; user_id: string; name: string; color?: string | null; created_at?: string };
                Update: { id?: string; user_id?: string; name?: string; color?: string | null; created_at?: string };
            };
            tasks: {
                Row: { id: string; user_id: string; subject_id: string | null; title: string; description: string | null; due_date: string | null; is_completed: boolean; created_at: string };
                Insert: { id?: string; user_id: string; subject_id?: string | null; title: string; description?: string | null; due_date?: string | null; is_completed?: boolean; created_at?: string };
                Update: { id?: string; user_id?: string; subject_id?: string | null; title?: string; description?: string | null; due_date?: string | null; is_completed?: boolean; created_at?: string };
            };
            study_sessions: {
                Row: { id: string; user_id: string; task_id: string | null; subject_id: string | null; status: string; started_at: string; ended_at: string | null; duration_seconds: number | null; created_at: string };
                Insert: { id?: string; user_id: string; task_id?: string | null; subject_id?: string | null; status: string; started_at?: string; ended_at?: string | null; duration_seconds?: number | null; created_at?: string };
                Update: { id?: string; user_id?: string; task_id?: string | null; subject_id?: string | null; status?: string; started_at?: string; ended_at?: string | null; duration_seconds?: number | null; created_at?: string };
            };
            daily_stats: {
                Row: { id: string; user_id: string; date: string; total_study_seconds: number; goal_study_seconds: number };
                Insert: { id?: string; user_id: string; date: string; total_study_seconds?: number; goal_study_seconds?: number };
                Update: { id?: string; user_id?: string; date?: string; total_study_seconds?: number; goal_study_seconds?: number };
            };
            notes: {
                Row: { id: string; user_id: string; subject_id: string | null; title: string; content: string | null; created_at: string; updated_at: string };
                Insert: { id?: string; user_id: string; subject_id?: string | null; title: string; content?: string | null; created_at?: string; updated_at?: string };
                Update: { id?: string; user_id?: string; subject_id?: string | null; title?: string; content?: string | null; created_at?: string; updated_at?: string };
            };
        };
    };
};
