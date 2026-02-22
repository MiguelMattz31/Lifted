import React from 'react';
import '../globals.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-neutral font-sans">
            <header className="bg-primary text-white p-4 font-heading text-xl">
                Lifted
            </header>
            <main className="p-6">
                {children}
            </main>
        </div>
    );
}
