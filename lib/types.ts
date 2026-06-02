export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  credits: number;
  level: number;
  xp: number;
  isPremium: boolean;
  premiumExpiry: string | null;
  isBlocked: boolean;
  createdAt: string;
  lastLogin: string;
  referralCode?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  response: string;
  costInCredits: number;
  timestamp: string;
  topic: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  credits: number;
  status: 'pending' | 'approved' | 'rejected';
  receiptUrl: string;
  reason?: string;
  createdAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface GameScore {
  id: string;
  userId: string;
  score: number;
  pointsEarned: number;
  creditsAwarded: number;
  difficulty: number;
  timeSpent: number;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  createdAt: string;
  readAt?: string;
}

export interface PremiumPlan {
  id: string;
  name: string;
  duration: 'daily' | 'weekly' | 'monthly' | 'yearly';
  credits: number;
  price: number;
  description: string;
}

export interface CreditHistory {
  id: string;
  userId: string;
  amount: number;
  type: 'purchase' | 'game' | 'chat' | 'bonus' | 'admin_adjustment';
  description: string;
  timestamp: string;
  balanceBefore: number;
  balanceAfter: number;
}

export interface AdminLog {
  id: string;
  adminId: string;
  action: string;
  targetUserId?: string;
  details: Record<string, unknown>;
  timestamp: string;
}
