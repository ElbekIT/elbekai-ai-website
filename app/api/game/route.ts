import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, collection, addDoc, getDoc, updateDoc } from 'firebase/firestore';
import { addCredits } from '@/lib/credits';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  try {
    const { userId, score, won, difficulty } = await request.json();

    // Validate inputs
    if (!userId || typeof userId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    if (typeof score !== 'number' || score < 0) {
      return NextResponse.json(
        { error: 'Invalid score' },
        { status: 400 }
      );
    }

    // Rate limiting
    const rateLimit = await checkRateLimit(userId, 'game');
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many game submissions. Please wait a minute.' },
        { status: 429 }
      );
    }

    // Verify user exists
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const userData = userSnap.data();
    if (userData.isBlocked) {
      return NextResponse.json(
        { error: 'Your account has been blocked' },
        { status: 403 }
      );
    }

    // Calculate rewards
    const pointsEarned = won ? score : Math.floor(score / 2); // Lose gives half points
    const creditsAwarded = Math.floor(pointsEarned / 10) * 3; // 10 points = $3

    // Add credits if any were earned
    let newCredits = userData.credits || 0;
    if (creditsAwarded > 0) {
      newCredits = await addCredits(
        userId,
        creditsAwarded,
        'game',
        `Game reward: ${pointsEarned} points`
      );
    }

    // Calculate new XP and level
    const newXp = (userData.xp || 0) + pointsEarned;
    const newLevel = Math.floor(newXp / 100) + 1;

    // Update user profile
    await updateDoc(userRef, {
      xp: newXp,
      level: newLevel,
      credits: newCredits,
    });

    // Save game score
    const gameScore = {
      userId,
      score,
      pointsEarned,
      creditsAwarded,
      difficulty,
      won,
      timeSpent: 0,
      timestamp: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, 'gameScores'), gameScore);

    return NextResponse.json({
      success: true,
      gameId: docRef.id,
      score,
      pointsEarned,
      creditsAwarded,
      newCredits,
      newXp,
      newLevel,
      message: `${won ? 'Great!' : 'Good try!'} You earned ${pointsEarned} points and ${creditsAwarded} credits.`,
    });
  } catch (error) {
    console.error('[game API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to process game score' },
      { status: 500 }
    );
  }
}
