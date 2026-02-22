'use client';
import React from 'react';

type Task = { id: string; title: string; completed: boolean };

export default function TaskList({ tasks, toggleTask }: { tasks: Task[]; toggleTask: (id: string) => void }) {
    return (
        <div className="space-y-3">
            {tasks.length === 0 ? (
                <p className="text-gray-500 italic">Nenhuma tarefa encontrada.</p>
            ) : (
                tasks.map(task => (
                    <div
                        key={task.id}
                        className={`p-4 rounded-xl shadow-sm border flex justify-between items-center transition-all duration-300 ${task.completed
                                ? 'bg-success/10 border-success/30 opacity-70'
                                : 'bg-white border-neutral hover:shadow-md'
                            }`}
                    >
                        <span className={`font-sans ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {task.title}
                        </span>
                        <button
                            onClick={() => toggleTask(task.id)}
                            className={`text-sm font-bold px-3 py-1 rounded-full transition-colors ${task.completed
                                    ? 'text-success bg-success/20 hover:bg-success/30'
                                    : 'text-primary bg-primary/10 hover:bg-primary/20'
                                }`}
                        >
                            {task.completed ? 'Desmarcar' : 'Concluir'}
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}
