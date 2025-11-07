
import React from 'react';
import { Puzzle, GameMode } from '../types';
import { PUZZLES } from '../constants';

interface PuzzleSelectorProps {
  onSelectPuzzle: (puzzle: Puzzle, mode: GameMode) => void;
}

const PuzzleSelector: React.FC<PuzzleSelectorProps> = ({ onSelectPuzzle }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
      <header className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
          Audi Design Mosaic
        </h1>
        <p className="mt-4 text-xl text-zinc-400">
          アウディのデザイン哲学を、パズルで体験する。
        </p>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {PUZZLES.map((puzzle) => (
          <div
            key={puzzle.id}
            className="bg-zinc-800 rounded-lg shadow-2xl overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="h-48 overflow-hidden">
                <img
                src={puzzle.imageUrl}
                alt={puzzle.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white">{puzzle.name}</h2>
              <p className="text-zinc-400 mt-2">{puzzle.gridSize} x {puzzle.gridSize} ピース</p>
              <div className="mt-6 flex flex-col space-y-3">
                <button
                  onClick={() => onSelectPuzzle(puzzle, 'normal')}
                  className="w-full bg-zinc-600 hover:bg-zinc-500 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  ノーマルモード
                </button>
                <button
                  onClick={() => onSelectPuzzle(puzzle, 'timeAttack')}
                  className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  タイムアタック
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PuzzleSelector;
