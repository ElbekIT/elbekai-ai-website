import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number; // in milliseconds
}

const RATE_LIMIT_CONFIG: Record<string, RateLimitConfig> = {
  chat: {
    maxRequests: 10,
    windowMs: 60 * 1000, // 1 minute
  },
  payment: {
    maxRequests: 3,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
  game: {
    maxRequests: 20,
    windowMs: 60 * 1000, // 1 minute
  },
};

export async function checkRateLimit(
  userId: string,
  action: keyof typeof RATE_LIMIT_CONFIG
): Promise<{ allowed: boolean; remaining: number }> {
  try {
    const config = RATE_LIMIT_CONFIG[action];
    const now = Date.now();
    const windowStart = now - config.windowMs;

    const rateLimitRef = doc(db, 'rateLimits', `${userId}_${action}`);
    const rateLimitSnap = await getDoc(rateLimitRef);

    let requests: number[] = [];

    if (rateLimitSnap.exists()) {
      const data = rateLimitSnap.data();
      // Filter out requests outside the window
      requests = (data.requests || []).filter((timestamp: number) => timestamp > windowStart);
    }

    const allowed = requests.length < config.maxRequests;
    const remaining = Math.max(0, config.maxRequests - requests.length);

    if (allowed) {
      // Add current request
      requests.push(now);
      await setDoc(rateLimitRef, {
        requests,
        lastUpdated: now,
      });
    }

    return { allowed, remaining };
  } catch (error) {
    console.error('[rate-limit] Error checking rate limit:', error);
    // In case of error, allow the request but log it
    return { allowed: true, remaining: -1 };
  }
}

export async function getRemainingRequests(
  userId: string,
  action: keyof typeof RATE_LIMIT_CONFIG
): Promise<number> {
  try {
    const config = RATE_LIMIT_CONFIG[action];
    const now = Date.now();
    const windowStart = now - config.windowMs;

    const rateLimitRef = doc(db, 'rateLimits', `${userId}_${action}`);
    const rateLimitSnap = await getDoc(rateLimitRef);

    if (!rateLimitSnap.exists()) {
      return config.maxRequests;
    }

    const data = rateLimitSnap.data();
    const requests = (data.requests || []).filter((timestamp: number) => timestamp > windowStart);
    
    return Math.max(0, config.maxRequests - requests.length);
  } catch (error) {
    console.error('[rate-limit] Error getting remaining requests:', error);
    return -1;
  }
}
