'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/providers';
import { AuthGuard } from '@/components/AuthGuard';
import { GameBox } from '@/components/GameBox';
import { Loader, RotateCcw, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

function GameContent() {
  const { currentUser, userProfile } = useAuth();
  const [gameState, setGameState] = useState<'setup' | 'playing' | 'result'>('setup');
  const [numBoxes, setNumBoxes] = useState(2);
  const [winnerIndex, setWinnerIndex] = useState(-1);
  const [revealedBoxes, setRevealedBoxes] = useState<Set<number>>(new Set());
  const [won, setWon] = useState(false);
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gameStats, setGameStats] = useState<any>(null);

  if (!currentUser || !userProfile) {
    return null;
  }

  function startGame() {
    if (numBoxes < 2 || numBoxes > 9) {
      toast.error('Boxes must be between 2 and 9');
      return;
    }

    const randomWinner = Math.floor(Math.random() * numBoxes);
    setWinnerIndex(randomWinner);
    setRevealedBoxes(new Set());
    setWon(false);
    setScore(Math.floor(Math.random() * 100) + 10); // Simulate a score
    setGameState('playing');
  }

  async function handleBoxClick(index: number) {
    if (revealedBoxes.has(index)) return;

    const newRevealed = new Set(revealedBoxes);
    newRevealed.add(index);
    setRevealedBoxes(newRevealed);

    if (index === winnerIndex) {
      setWon(true);
      setGameState('result');
    } else if (newRevealed.size === numBoxes) {
      // All boxes revealed and none matched
      setGameState('result');
    }
  }

  async function submitScore() {
    if (!currentUser) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.uid,
          score,
          won,
          difficulty: numBoxes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Failed to submit score');
        return;
      }

      setGameStats(data);
      toast.success(`${data.pointsEarned} points earned! +${data.creditsAwarded} credits`);
    } catch (error) {
      console.error('[game] Error:', error);
      toast.error('Failed to submit score');
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetGame() {
    setGameState('setup');
    setNumBoxes(2);
    setWinnerIndex(-1);
    setRevealedBoxes(new Set());
    setWon(false);
    setScore(0);
    setGameStats(null);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">Ball in Box</h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Find the box with the ball to win!</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Level</p>
          <p className="text-2xl font-bold text-blue-600">{userProfile.level}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Credits</p>
          <p className="text-2xl font-bold text-purple-600">{userProfile.credits}</p>
        </div>
      </div>

      {/* Game Setup */}
      {gameState === 'setup' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              Select Difficulty (Number of Boxes)
            </label>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {Array.from({ length: 8 }, (_, i) => i + 2).map(num => (
                <button
                  key={num}
                  onClick={() => setNumBoxes(num)}
                  className={`py-2 rounded-lg font-semibold transition-colors ${
                    numBoxes === num
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              Selected: <span className="font-semibold">{numBoxes} boxes</span>
            </p>
          </div>

          <button
            onClick={startGame}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg transition-all"
          >
            Start Game
          </button>
        </div>
      )}

      {/* Game Playing */}
      {gameState === 'playing' && (
        <div className="text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 mb-8">
            <p className="text-gray-600 dark:text-gray-400 mb-4">Click on a box to find the ball!</p>
            <div className={`
              grid gap-4 mb-6
              ${numBoxes <= 3 ? 'grid-cols-3' : numBoxes <= 4 ? 'grid-cols-4' : 'grid-cols-5'}
              justify-items-center
            `}>
              {Array.from({ length: numBoxes }).map((_, index) => (
                <GameBox
                  key={index}
                  index={index}
                  isWinner={index === winnerIndex}
                  isRevealed={revealedBoxes.has(index)}
                  onClick={() => handleBoxClick(index)}
                  disabled={false}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Boxes Checked: {revealedBoxes.size} / {numBoxes}
            </p>
          </div>
        </div>
      )}

      {/* Game Result */}
      {gameState === 'result' && gameStats && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center space-y-6">
          <div>
            <Trophy className={`mx-auto mb-4 ${won ? 'text-yellow-500' : 'text-gray-400'}`} size={48} />
            <h2 className={`text-3xl font-bold mb-2 ${won ? 'text-green-600' : 'text-gray-600'}`}>
              {won ? 'You Won!' : 'Game Over!'}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {won 
                ? 'You found the ball!' 
                : 'Better luck next time!'}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Score:</span>
              <span className="font-bold text-gray-900 dark:text-white">{gameStats.score}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Points Earned:</span>
              <span className="font-bold text-blue-600">{gameStats.pointsEarned}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-200 dark:border-gray-600 pt-3">
              <span className="text-gray-600 dark:text-gray-400">Credits Awarded:</span>
              <span className="font-bold text-purple-600">{gameStats.creditsAwarded}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">New Level:</span>
              <span className="font-bold text-blue-600">{gameStats.newLevel}</span>
            </div>
          </div>

          <button
            onClick={resetGame}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />
            Play Again
          </button>
        </div>
      )}

      {/* Result without submission */}
      {gameState === 'result' && !gameStats && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center space-y-6">
          <div>
            <Trophy className={`mx-auto mb-4 ${won ? 'text-yellow-500' : 'text-gray-400'}`} size={48} />
            <h2 className={`text-3xl font-bold mb-2 ${won ? 'text-green-600' : 'text-gray-600'}`}>
              {won ? 'You Won!' : 'Game Over!'}
            </h2>
          </div>

          <button
            onClick={submitScore}
            disabled={isSubmitting}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader size={20} className="animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Score'
            )}
          </button>

          <button
            onClick={resetGame}
            className="w-full py-2 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default function GamePage() {
  return (
    <AuthGuard>
      <GameContent />
    </AuthGuard>
  );
}
