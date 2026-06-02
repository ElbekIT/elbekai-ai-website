'use client';

import { useState, useEffect } from 'react';

interface GameBoxProps {
  index: number;
  isWinner: boolean;
  isRevealed: boolean;
  onClick: () => void;
  disabled: boolean;
}

export function GameBox({ index, isWinner, isRevealed, onClick, disabled }: GameBoxProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled || isRevealed}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        w-24 h-24 sm:w-32 sm:h-32 rounded-lg font-bold text-xl sm:text-3xl transition-all
        ${disabled || isRevealed ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}
        ${isRevealed
          ? isWinner
            ? 'bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg'
            : 'bg-gray-400 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          : 'bg-gradient-to-br from-purple-500 to-blue-600 text-white hover:from-purple-600 hover:to-blue-700'
        }
        ${isHovered && !isRevealed ? 'scale-105' : ''}
      `}
    >
      {isRevealed && (isWinner ? '✓' : '✗')}
      {!isRevealed && <span className="text-2xl">?</span>}
    </button>
  );
}
