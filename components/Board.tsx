
import React from 'react';

interface BoardProps {
    size: number;
    solution: number[] | null;
    isSolving: boolean;
}

const QueenIcon: React.FC = () => (
    <span 
        className="text-cyan-300 text-3xl md:text-4xl lg:text-5xl leading-none drop-shadow-[0_0_5px_rgba(0,229,255,0.7)] transition-transform duration-500 transform scale-0 group-hover:scale-100"
        style={{ animation: 'scaleIn 0.5s ease-out forwards' }}
    >
        ♛
    </span>
);


const Board: React.FC<BoardProps> = ({ size, solution, isSolving }) => {
    const renderCells = () => {
        const cells = [];
        for (let row = 0; row < size; row++) {
            for (let col = 0; col < size; col++) {
                const isDark = (row + col) % 2 !== 0;
                const hasQueen = solution ? solution[row] === col : false;
                
                cells.push(
                    <div
                        key={`${row}-${col}`}
                        className={`
                            w-full h-full flex items-center justify-center 
                            transition-colors duration-300
                            ${isDark ? 'bg-gray-800' : 'bg-gray-700'}
                        `}
                    >
                        {hasQueen && (
                           <div className="group w-full h-full flex items-center justify-center" style={{ animationDelay: `${row * 50}ms` }}>
                                <QueenIcon />
                            </div>
                        )}
                    </div>
                );
            }
        }
        return cells;
    };

    return (
        <div className="w-full max-w-xl aspect-square p-2 bg-gray-900 rounded-lg shadow-inner shadow-black border-2 border-violet-500/50">
            {isSolving && (
                <div className="w-full h-full flex items-center justify-center text-violet-400">
                    <svg className="animate-spin h-10 w-10 mr-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Solution...
                </div>
            )}
            {!isSolving && (
                 <div
                    className="grid w-full h-full"
                    style={{ 
                        gridTemplateColumns: `repeat(${size}, 1fr)`,
                        gridTemplateRows: `repeat(${size}, 1fr)`,
                    }}
                >
                    {renderCells()}
                </div>
            )}
             <style>{`
                @keyframes scaleIn {
                    from { transform: scale(0); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Board;
