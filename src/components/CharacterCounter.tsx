import StatsDisplay from "./StatsDisplay";


export interface CharacterCounterProps {
    text:string;
    minWords?: number;
    maxWords?: number;
    targetReadingTime?: number; 
}

function CharacterCount({ text, minWords=25, maxWords=100, targetReadingTime=2}: CharacterCounterProps) {
    const res = text.length;

    let word_count = 0;
    if(text.trim() !== ""){
        word_count = text.trim().split(/\s+/).length;
    }
    let isMinWordsReached = word_count >= minWords
    let isMaxWordsReached = word_count >= maxWords
    

    let read_time = 0;
    read_time = Math.ceil(word_count / 200) ;
    let isTargetTimeReached = read_time >= targetReadingTime
    const stats = {
        characterCount: res,
        wordCount: word_count,
        readingTime: read_time
    }
    let progress = Math.min(((word_count / maxWords) * 100), 100)


    return(
            <>
                    <StatsDisplay stats={stats} minWords={minWords} maxWords={maxWords} />
                        <div>
                            {isMinWordsReached ? <p>Minimum words goal reached</p> : <p>Min: {minWords} words</p>}
                            {isMaxWordsReached ? <p>Maximun words goal reached</p> : <p>Max: {maxWords} words</p>}
                        </div>
                        <div className="w-full h-4 bg-gray-200 rounded">
                        <div
                            className="h-full bg-blue-500 rounded"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                        {isTargetTimeReached ? <p>Reading time reached</p>: <p>Target time: {targetReadingTime} min</p>}
                </>
    )
}

export default CharacterCount;