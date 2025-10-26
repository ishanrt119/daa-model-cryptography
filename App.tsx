
import React, { useState, useCallback, useEffect } from 'react';
import Board from './components/Board';
import SidePanel from './components/SidePanel';
import { solveNQueens } from './services/nqueens';

const App: React.FC = () => {
    const [boardSize, setBoardSize] = useState<number>(8);
    const [solution, setSolution] = useState<number[] | null>(null);
    const [isSolving, setIsSolving] = useState<boolean>(false);
    const [plaintext, setPlaintext] = useState<string>('SECURITY');
    const [ciphertext, setCiphertext] = useState<string>('');
    const [decryptedText, setDecryptedText] = useState<string>('');
    const [explanationStep, setExplanationStep] = useState<number>(0);
    const [key, setKey] = useState<number[]>([]);

    const handleGenerateSolution = useCallback(() => {
        setIsSolving(true);
        setSolution(null);
        setCiphertext('');
        setDecryptedText('');
        setExplanationStep(0);
        setKey([]);

        // Use setTimeout to allow UI to update before blocking calculation
        setTimeout(() => {
            const newSolution = solveNQueens(boardSize);
            setSolution(newSolution);
            if (newSolution) {
                const oneBasedSolution = newSolution.map(col => col + 1);
                setKey(oneBasedSolution);
                setExplanationStep(1);
            }
            setIsSolving(false);
        }, 50);
    }, [boardSize]);

    useEffect(() => {
        handleGenerateSolution();
         // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleEncrypt = useCallback(() => {
        if (!solution) return;
        
        let paddedPlaintext = plaintext;
        if (plaintext.length < boardSize) {
            paddedPlaintext = plaintext.padEnd(boardSize, ' ');
        } else if (plaintext.length > boardSize) {
            paddedPlaintext = plaintext.substring(0, boardSize);
        }

        let encrypted = '';
        for (let i = 0; i < boardSize; i++) {
            encrypted += paddedPlaintext[solution[i]];
        }
        
        setCiphertext(encrypted);
        setDecryptedText('');
        setExplanationStep(2);
    }, [solution, plaintext, boardSize]);

    const handleDecrypt = useCallback(() => {
        if (!solution || !ciphertext) return;

        const decryptedChars = new Array(boardSize);
        for (let i = 0; i < boardSize; i++) {
            decryptedChars[solution[i]] = ciphertext[i];
        }

        setDecryptedText(decryptedChars.join('').trim());
        setExplanationStep(3);
    }, [solution, ciphertext, boardSize]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-4 sm:p-6 lg:p-8">
            <header className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold font-orbitron text-cyan-400 drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]">
                    <span className="text-violet-400">N-Queens</span> Cryptographic Cipher
                </h1>
                <p className="text-gray-400 mt-2">Visualizing Cryptography Through a Classic Chess Puzzle</p>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
                <div className="lg:col-span-3 flex flex-col items-center justify-center bg-black/30 p-4 rounded-xl shadow-2xl shadow-violet-500/10 border border-gray-800">
                    <Board size={boardSize} solution={solution} isSolving={isSolving} />
                </div>
                <div className="lg:col-span-2">
                    <SidePanel
                        boardSize={boardSize}
                        setBoardSize={setBoardSize}
                        onGenerate={handleGenerateSolution}
                        isSolving={isSolving}
                        solutionKey={key}
                        plaintext={plaintext}
                        setPlaintext={setPlaintext}
                        ciphertext={ciphertext}
                        decryptedText={decryptedText}
                        onEncrypt={handleEncrypt}
                        onDecrypt={handleDecrypt}
                        explanationStep={explanationStep}
                    />
                </div>
            </main>
            <footer className="text-center mt-12 text-gray-500 text-sm">
                <p>A demonstration of permutation ciphers using the N-Queens problem.</p>
            </footer>
        </div>
    );
};

export default App;
