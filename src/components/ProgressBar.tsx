interface ProgressBarProps {
    progress: number; // de 0 a 1
}

export default function ProgressBar({ progress }: ProgressBarProps) {
    return (
        <div className="w-full bg-gray-300 rounded h-6">
            <div
                className="bg-green-500 h-6 rounded"
                style={{ width: `${Math.min(progress * 100, 100)}%` }}
            />
        </div>
    );
}
