import React, { useState } from 'react';
import PuzzleSelector from './components/PuzzleSelector';
import PuzzleBoard from './components/PuzzleBoard';
import Modal from './components/Modal';
import { Puzzle, GameState, GameMode } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [selectedPuzzle, setSelectedPuzzle] = useState<Puzzle | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('normal');

  const handleSelectPuzzle = (puzzle: Puzzle, mode: GameMode) => {
    setSelectedPuzzle(puzzle);
    setGameMode(mode);
    setGameState('playing');
  };

  const handleGameEnd = (status: 'won' | 'menu' | 'lost') => {
    if (status === 'menu') {
      setGameState('menu');
      setSelectedPuzzle(null);
    } else {
        setGameState(status);
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case 'playing':
      case 'won': // Group 'won' with 'playing' to keep rendering the board for the win modal.
        if (selectedPuzzle) {
          return <PuzzleBoard puzzle={selectedPuzzle} mode={gameMode} onGameEnd={handleGameEnd} />;
        }
        // Fallback to menu if no puzzle is selected in a game state.
        // This is an invalid state, so we recover by showing the menu.
        return <PuzzleSelector onSelectPuzzle={handleSelectPuzzle} />;
      case 'lost':
        return (
            <Modal isOpen={true} onClose={() => handleGameEnd('menu')} title="時間切れ！">
                <div className="text-center">
                    <p className="text-xl text-white mb-6">残念ながら時間切れです。もう一度挑戦しますか？</p>
                    <button onClick={() => handleGameEnd('menu')} className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                        メニューに戻る
                    </button>
                </div>
            </Modal>
        );
      case 'menu':
      default:
        return <PuzzleSelector onSelectPuzzle={handleSelectPuzzle} />;
    }
  };

  return (
    <main className="bg-zinc-900 min-h-screen text-white flex items-center justify-center">
        {renderContent()}
    </main>
  );
};

export default App;
