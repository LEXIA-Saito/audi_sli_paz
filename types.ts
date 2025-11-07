
export interface Puzzle {
  id: string;
  name: string;
  imageUrl: string;
  gridSize: number;
  history: {
    title: string;
    description: string;
  };
}

export interface PieceState {
  id: number; // Original position index (0 to N-1)
  bgPosition: string;
  isBlank?: boolean;
}

export type GameState = 'menu' | 'playing' | 'won' | 'lost';
export type GameMode = 'normal' | 'timeAttack';