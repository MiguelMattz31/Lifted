'use client';
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-blue-600 text-white p-4 text-xl font-bold">
                Painel de Estudo
            </header>
            <main className="p-6">
                {children}
            </main>
        </div>
    );
}
