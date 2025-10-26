
import React from 'react';

interface SidePanelProps {
    boardSize: number;
    setBoardSize: (size: number) => void;
    onGenerate: () => void;
    isSolving: boolean;
    solutionKey: number[];
    plaintext: string;
    setPlaintext: (text: string) => void;
    ciphertext: string;
    decryptedText: string;
    onEncrypt: () => void;
    onDecrypt: () => void;
    explanationStep: number;
}

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-4 shadow-lg">
        <h3 className="text-lg font-bold text-violet-400 mb-3 border-b border-violet-500/30 pb-2">{title}</h3>
        {children}
    </div>
);

const ExplanationContent: React.FC<{ step: number }> = ({ step }) => {
    const explanations = [
        "Generate a board to create a cryptographic key. The solution to the N-Queens problem provides a unique permutation, perfect for a substitution cipher.",
        "A valid N-Queens solution has been found. The positions of the queens [Row -> Column] form a permutation key. This key will be used to shuffle the characters of your message.",
        "The plaintext characters were rearranged based on the permutation key. For a key [k_0, k_1, ...], the new string is [char_{k_0}, char_{k_1}, ...]. This is a simple but effective permutation cipher.",
        "The encryption process was reversed. By using the inverse of the permutation key, the original positions of the characters are restored, revealing the original plaintext."
    ];

    return (
        <div className="bg-black/30 border border-cyan-500/30 rounded-lg p-4 text-cyan-200 text-sm transition-all duration-500">
            <p><InfoIcon /> {explanations[step]}</p>
        </div>
    );
};


const SidePanel: React.FC<SidePanelProps> = ({
    boardSize, setBoardSize, onGenerate, isSolving, solutionKey,
    plaintext, setPlaintext, ciphertext, decryptedText,
    onEncrypt, onDecrypt, explanationStep
}) => {
    const isCryptoDisabled = solutionKey.length === 0;

    return (
        <div className="bg-gray-800/20 p-4 rounded-xl shadow-2xl shadow-cyan-500/10 border border-gray-800 h-full flex flex-col">
            <Section title="1. Configuration">
                <div className="flex items-center space-x-4">
                    <label htmlFor="board-size" className="font-semibold">Board Size (N):</label>
                    <select
                        id="board-size"
                        value={boardSize}
                        onChange={(e) => setBoardSize(Number(e.target.value))}
                        disabled={isSolving}
                        className="bg-gray-900 border border-gray-600 rounded px-3 py-1 focus:ring-2 focus:ring-violet-500 focus:outline-none"
                    >
                        {[4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                </div>
                <button
                    onClick={onGenerate}
                    disabled={isSolving}
                    className="w-full mt-4 bg-violet-600 text-white font-bold py-2 px-4 rounded hover:bg-violet-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-violet-500"
                >
                    {isSolving ? 'Generating...' : 'Generate New Board & Key'}
                </button>
            </Section>

            <Section title="2. Cryptographic Operations">
                <div className="mb-3">
                    <label className="font-semibold text-gray-400">Permutation Key:</label>
                    <div className="mt-1 bg-black/50 p-2 rounded text-center text-cyan-400 font-mono tracking-widest h-10 flex items-center justify-center">
                        {solutionKey.length > 0 ? `[ ${solutionKey.join(', ')} ]` : 'No key generated'}
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="plaintext" className="font-semibold">Plaintext (up to {boardSize} chars):</label>
                    <input
                        id="plaintext"
                        type="text"
                        value={plaintext}
                        onChange={(e) => setPlaintext(e.target.value.toUpperCase())}
                        maxLength={boardSize}
                        className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-1 mt-1 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={onEncrypt}
                        disabled={isCryptoDisabled}
                        className="w-full bg-cyan-600 text-white font-bold py-2 px-4 rounded hover:bg-cyan-700 disabled:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
                    >
                        Encrypt
                    </button>
                    <button
                        onClick={onDecrypt}
                        disabled={isCryptoDisabled || !ciphertext}
                        className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 disabled:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500"
                    >
                        Decrypt
                    </button>
                </div>

                <div className="mt-4 space-y-2 font-mono text-center">
                    <div>
                        <span className="text-gray-400">Ciphertext: </span>
                        <span className="text-red-400 tracking-widest">{ciphertext || '...'}</span>
                    </div>
                     <div>
                        <span className="text-gray-400">Decrypted: </span>
                        <span className="text-green-400 tracking-widest">{decryptedText || '...'}</span>
                    </div>
                </div>
            </Section>

            <Section title="Explanation">
                <ExplanationContent step={explanationStep} />
            </Section>
        </div>
    );
};

export default SidePanel;
