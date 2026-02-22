import React from 'react';

export default function ProgressBar({ progress }: { progress: number }) {
    return (
        <div className="w-full bg-neutral rounded-full h-4">
            <div
                className="bg-success h-4 rounded-full transition-all duration-500 relative"
                style={{ width: `${progress}%` }}
            >
                {progress > 5 && (
                    <span className="absolute right-2 top-0 text-[10px] text-white font-bold leading-4">
                        {Math.round(progress)}%
                    </span>
                )}
            </div>
        </div>
    );
}
