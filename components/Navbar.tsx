'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from './providers';
import { ThemeToggle } from './ThemeToggle';
import { LogOut, Home, MessageCircle, Gamepad2, Zap, Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import { signOutUser } from '@/lib/auth';
import Image from 'next/image';

export function Navbar() {
  const router = useRouter();
  const { currentUser, userProfile, isLoggedIn } = useAuth();

  async function handleLogout() {
    try {
      await signOutUser();
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      toast.error('Failed to logout');
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-sm">
            EB
          </div>
          <span className="hidden sm:inline">ELBEKAI</span>
        </Link>

        {/* Navigation Links */}
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-6">
            <Link href="/chat" className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <MessageCircle size={18} />
              <span>Chat</span>
            </Link>
            <Link href="/store" className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <Zap size={18} />
              <span>Store</span>
            </Link>
            <Link href="/game" className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <Gamepad2 size={18} />
              <span>Game</span>
            </Link>
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-4">
          {isLoggedIn && userProfile && (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{userProfile.credits}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Credits</p>
              </div>
              {userProfile.photoURL && (
                <Image 
                  src={userProfile.photoURL} 
                  alt={userProfile.displayName || 'User'} 
                  width={32} 
                  height={32} 
                  className="w-8 h-8 rounded-full"
                />
              )}
            </div>
          )}
          
          <ThemeToggle />
          
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          )}
          
          {!isLoggedIn && (
            <Link 
              href="/" 
              className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
