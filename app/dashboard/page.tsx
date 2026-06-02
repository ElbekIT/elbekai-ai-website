'use client';

import { useAuth } from '@/components/providers';
import { AuthGuard } from '@/components/AuthGuard';
import Link from 'next/link';
import { MessageCircle, Gamepad2, Zap, TrendingUp } from 'lucide-react';

function DashboardContent() {
  const { userProfile } = useAuth();

  if (!userProfile) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back, {userProfile.displayName || 'User'}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Here&apos;s what&apos;s happening with your account</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Available Credits</p>
          <p className="text-3xl font-bold text-purple-600">{userProfile.credits}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">1 credit = 1 message</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Current Level</p>
          <p className="text-3xl font-bold text-blue-600">{userProfile.level}</p>
          <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${(userProfile.xp % 100) / 100 * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Status</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {userProfile.isPremium ? '⭐ Premium' : 'Free User'}
          </p>
          {userProfile.isBlocked && <p className="text-xs text-red-600 mt-2">⚠️ Account Blocked</p>}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total XP</p>
          <p className="text-3xl font-bold text-green-600">{userProfile.xp}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Earn from games</p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link href="/chat" className="group">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-8 text-white h-full hover:shadow-lg transition-all">
            <MessageCircle size={32} className="mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">Chat with AI</h3>
            <p className="text-purple-100 mb-4">Start a conversation with our advanced AI assistant</p>
            <div className="text-sm font-medium">
              <span className="bg-white/20 px-3 py-1 rounded-full">Click to chat</span>
            </div>
          </div>
        </Link>

        <Link href="/game" className="group">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-8 text-white h-full hover:shadow-lg transition-all">
            <Gamepad2 size={32} className="mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">Play Game</h3>
            <p className="text-blue-100 mb-4">Win points and convert them to credits</p>
            <div className="text-sm font-medium">
              <span className="bg-white/20 px-3 py-1 rounded-full">10 points = $3</span>
            </div>
          </div>
        </Link>

        <Link href="/store" className="group">
          <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg p-8 text-white h-full hover:shadow-lg transition-all">
            <Zap size={32} className="mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">Buy Credits</h3>
            <p className="text-amber-100 mb-4">Purchase premium packages for more credits</p>
            <div className="text-sm font-medium">
              <span className="bg-white/20 px-3 py-1 rounded-full">Get more power</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Info Section */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4">
          <TrendingUp className="text-purple-600 flex-shrink-0" size={24} />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">How to get more credits</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>✓ Play the game and earn points (10 points = $3 credits)</li>
              <li>✓ Purchase premium packages from our store</li>
              <li>✓ Refer friends and earn bonus credits</li>
              <li>✓ Complete achievements for bonus rewards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
