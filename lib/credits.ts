import { db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, collection, addDoc } from 'firebase/firestore';
import { CreditHistory, User } from './types';

const CHAT_COST_CREDITS = 1;
const GAME_REWARD_RATIO = 10; // 10 points = $3 credits

export async function getCredits(userId: string): Promise<number> {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return 0;
    }
    
    return userSnap.data().credits || 0;
  } catch (error) {
    console.error('[credits] Error getting credits:', error);
    throw error;
  }
}

export async function deductCredits(
  userId: string,
  amount: number,
  type: CreditHistory['type'],
  description: string
): Promise<boolean> {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      throw new Error('User not found');
    }

    const userData = userSnap.data() as User;
    const currentCredits = userData.credits || 0;

    if (currentCredits < amount) {
      return false; // Not enough credits
    }

    const newCredits = currentCredits - amount;

    // Update user credits
    await updateDoc(userRef, {
      credits: newCredits,
    });

    // Add to credit history
    await addDoc(collection(db, 'creditHistory'), {
      userId,
      amount: -amount,
      type,
      description,
      timestamp: new Date().toISOString(),
      balanceBefore: currentCredits,
      balanceAfter: newCredits,
    } as CreditHistory);

    return true;
  } catch (error) {
    console.error('[credits] Error deducting credits:', error);
    throw error;
  }
}

export async function addCredits(
  userId: string,
  amount: number,
  type: CreditHistory['type'],
  description: string
): Promise<number> {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      throw new Error('User not found');
    }

    const userData = userSnap.data() as User;
    const currentCredits = userData.credits || 0;
    const newCredits = currentCredits + amount;

    // Update user credits
    await updateDoc(userRef, {
      credits: newCredits,
    });

    // Add to credit history
    await addDoc(collection(db, 'creditHistory'), {
      userId,
      amount,
      type,
      description,
      timestamp: new Date().toISOString(),
      balanceBefore: currentCredits,
      balanceAfter: newCredits,
    } as CreditHistory);

    return newCredits;
  } catch (error) {
    console.error('[credits] Error adding credits:', error);
    throw error;
  }
}

export async function getCreditsForChat(): Promise<number> {
  return CHAT_COST_CREDITS;
}

export function calculateGameReward(points: number): number {
  return Math.floor(points / GAME_REWARD_RATIO) * 3;
}

export const PREMIUM_PLANS = [
  {
    id: 'daily',
    name: 'Daily Pack',
    duration: 'daily' as const,
    credits: 10,
    price: 2,
    description: 'Perfect for daily users',
  },
  {
    id: 'weekly',
    name: 'Weekly Pack',
    duration: 'weekly' as const,
    credits: 50,
    price: 8,
    description: 'Great for consistent usage',
  },
  {
    id: 'monthly',
    name: 'Monthly Pack',
    duration: 'monthly' as const,
    credits: 150,
    price: 20,
    description: 'Best value for regular users',
  },
  {
    id: 'yearly',
    name: 'Yearly Pack',
    duration: 'yearly' as const,
    credits: 1200,
    price: 100,
    description: 'Ultimate annual package',
  },
];
