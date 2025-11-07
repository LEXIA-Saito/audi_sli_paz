
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Puzzle, PieceState, GameMode } from '../types';
import Modal from './Modal';
import { TIME_LIMIT_SECONDS } from '../constants';

interface PuzzleBoardProps {
  puzzle: Puzzle;
  mode: GameMode;
  onGameEnd: (status: 'won' | 'menu' | 'lost') => void;
}

// Helper to check if a move is valid for sliding puzzle
const isValidMove = (clickedIndex: number, blankIndex: number, gridSize: number): boolean => {
  const clickedRow = Math.floor(clickedIndex / gridSize);
  const clickedCol = clickedIndex % gridSize;
  const blankRow = Math.floor(blankIndex / gridSize);
  const blankCol = blankIndex % gridSize;

  const isSameRow = clickedRow === blankRow;
  const isSameCol = clickedCol === blankCol;
  const isAdjacent = Math.abs(clickedCol - blankCol) === 1 || Math.abs(clickedRow - blankRow) === 1;

  return (isSameRow || isSameCol) && isAdjacent;
};


const PuzzleBoard: React.FC<PuzzleBoardProps> = ({ puzzle, mode, onGameEnd }) => {
  const { gridSize, imageUrl, history } = puzzle;
  const totalPieces = gridSize * gridSize;

  const [pieces, setPieces] = useState<PieceState[]>([]);
  const [isSolved, setIsSolved] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SECONDS);
  const [showHint, setShowHint] = useState(false);

  const boardSize = useMemo(() => Math.min(window.innerWidth * 0.9, window.innerHeight * 0.7, 600), []);
  const pieceSize = boardSize / gridSize;

  const checkWinCondition = useCallback((currentPieces: PieceState[]) => {
    for (let i = 0; i < currentPieces.length; i++) {
      if (currentPieces[i].id !== i) {
        return false;
      }
    }
    return true;
  }, []);
  
  const shufflePieces = useCallback((initialPieces: PieceState[]) => {
    let shuffled = [...initialPieces];
    let blankIndex = shuffled.findIndex(p => p.isBlank);

    if (blankIndex === -1) return shuffled; // Should not happen

    // Perform random moves from the solved state to ensure it's solvable
    for (let i = 0; i < gridSize * gridSize * 10; i++) {
        const validMoves = [];
        const blankRow = Math.floor(blankIndex / gridSize);
        const blankCol = blankIndex % gridSize;

        if (blankRow > 0) validMoves.push(blankIndex - gridSize); // Up
        if (blankRow < gridSize - 1) validMoves.push(blankIndex + gridSize); // Down
        if (blankCol > 0) validMoves.push(blankIndex - 1); // Left
        if (blankCol < gridSize - 1) validMoves.push(blankIndex + 1); // Right

        const moveIndex = validMoves[Math.floor(Math.random() * validMoves.length)];
        [shuffled[blankIndex], shuffled[moveIndex]] = [shuffled[moveIndex], shuffled[blankIndex]];
        blankIndex = moveIndex;
    }

    // If it's accidentally solved, reshuffle
    if (checkWinCondition(shuffled)) {
        return shufflePieces(initialPieces);
    }

    return shuffled;
}, [gridSize, checkWinCondition]);


  useEffect(() => {
    const createPieces = () => {
      const initialPieces: PieceState[] = [];
      for (let i = 0; i < totalPieces; i++) {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        initialPieces.push({
          id: i,
          bgPosition: `-${col * pieceSize}px -${row * pieceSize}px`,
          // The last piece is the blank one
          isBlank: i === totalPieces - 1,
        });
      }
      
      const shuffled = shufflePieces(initialPieces);
      setPieces(shuffled);
      setIsSolved(false);
      setTimeLeft(TIME_LIMIT_SECONDS);
    };

    createPieces();
  }, [puzzle, pieceSize, gridSize, totalPieces, shufflePieces]);
  
  useEffect(() => {
    if (mode !== 'timeAttack' || isSolved) return;

    if (timeLeft <= 0) {
      onGameEnd('lost');
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [mode, timeLeft, isSolved, onGameEnd]);

  const handlePieceClick = (clickedIndex: number) => {
    if (isSolved) return;

    const blankIndex = pieces.findIndex(p => p.isBlank);
    if (isValidMove(clickedIndex, blankIndex, gridSize)) {
        const newPieces = [...pieces];
        [newPieces[clickedIndex], newPieces[blankIndex]] = [newPieces[blankIndex], newPieces[clickedIndex]];
        setPieces(newPieces);

        if (checkWinCondition(newPieces)) {
            setIsSolved(true);
            setTimeout(() => onGameEnd('won'), 500);
        }
    }
  };
  
  const blankIndex = pieces.findIndex(p => p.isBlank);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-4">
        <div className="w-full max-w-2xl flex justify-between items-center mb-4 text-white">
            <div>
                <button onClick={() => onGameEnd('menu')} className="bg-zinc-700 hover:bg-zinc-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    メニューに戻る
                </button>
                 <button onMouseDown={() => setShowHint(true)} onMouseUp={() => setShowHint(false)} onTouchStart={() => setShowHint(true)} onTouchEnd={() => setShowHint(false)} className="ml-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    ヒント
                </button>
            </div>
            {mode === 'timeAttack' && (
                <div className="text-2xl font-mono bg-red-600 px-4 py-1 rounded-md">
                    TIME: {String(timeLeft).padStart(2, '0')}
                </div>
            )}
        </div>
      <div
        className="relative grid gap-1 bg-zinc-900 p-2 rounded-lg shadow-2xl"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          width: boardSize,
          height: boardSize,
        }}
      >
        {pieces.map((piece, index) => {
          const isMovable = isValidMove(index, blankIndex, gridSize);
          return (
            <div
              key={piece.id}
              onClick={() => !piece.isBlank && handlePieceClick(index)}
              className={`transition-all duration-200 ease-in-out border ${
                piece.isBlank 
                  ? 'bg-transparent border-transparent cursor-default' 
                  : `border-zinc-800 ${isMovable ? 'cursor-pointer hover:border-red-500 hover:scale-105' : 'cursor-not-allowed'}`
              } ${isSolved ? 'border-green-500' : ''}`}
              style={{
                width: pieceSize,
                height: pieceSize,
                backgroundImage: piece.isBlank ? 'none' : `url(${imageUrl})`,
                backgroundSize: `${boardSize}px ${boardSize}px`,
                backgroundPosition: piece.bgPosition,
                visibility: piece.isBlank ? 'hidden' : 'visible',
              }}
            />
          );
        })}
         {showHint && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-none">
                <img src={imageUrl} alt="Hint" style={{width: boardSize, height: boardSize}} className="opacity-75 rounded-lg"/>
            </div>
         )}
      </div>

       <Modal isOpen={isSolved} onClose={() => onGameEnd('menu')} title="パズル完成！">
          <div className="text-white">
            <h3 className="text-2xl font-bold mb-2 text-zinc-100">{history.title}</h3>
            <p className="text-zinc-300 leading-relaxed">{history.description}</p>
            <img src={imageUrl} alt={puzzle.name} className="mt-4 rounded-lg w-full h-auto object-cover"/>
            <button onClick={() => onGameEnd('menu')} className="mt-6 w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition-colors">
              素晴らしい！
            </button>
          </div>
        </Modal>
    </div>
  );
};

export default PuzzleBoard;