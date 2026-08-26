export interface TextStats {
    characterCount: number;
    wordCount: number;
    readingTime: number;
}

export interface StatsDisplayProps {
    stats: TextStats;
    showReadingTime?: boolean;
    minWords?:number;
    maxWords?:number
}

function StatsDisplay({
    stats,
    showReadingTime = true,
    minWords = 25,
    maxWords = 100,
}: StatsDisplayProps) {
    return (
    <div className="grid grid-cols-3 gap-4">
        <div>
            <p>Characters</p>
            <p className="text-2xl font-bold">{stats.characterCount}</p>
        </div>

        <div>
            <p>Words</p>
            <p className="text-2xl font-bold">{stats.wordCount}</p>
            <p>
            Min: {minWords} | Max: {maxWords}
            </p>
        </div>

        <div>
            <p>Reading Time</p>
            {showReadingTime && (
            <p className="text-2xl font-bold">
                {stats.readingTime} min
            </p>
            )}
        </div>

        </div>
    );
}

export default StatsDisplay;