'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers';
import { loginWithGoogle } from '@/lib/auth';
import { Loader, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function Page() {
  const router = useRouter();
  const { isLoggedIn, loading } = useAuth();
  const [agreed, setAgreed] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn && !loading) {
      router.push('/dashboard');
    }
  }, [isLoggedIn, loading, router]);

  async function handleGoogleLogin() {
    if (!agreed) {
      toast.error('Please agree to terms and conditions');
      return;
    }

    try {
      setIsLoggingIn(true);
      await loginWithGoogle();
      router.push('/dashboard');
    } catch (error: any) {
      console.error('[home] Login error:', error);
      toast.error(error.message || 'Failed to login');
    } finally {
      setIsLoggingIn(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-purple-600" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">ELBEKAI</h1>
          <p className="text-gray-600 dark:text-gray-400">Advanced AI Chat Platform</p>
        </div>

        {/* Features */}
        <div className="mb-8 space-y-3">
          <div className="flex items-start gap-3">
            <div className="text-purple-600 mt-1">✨</div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">AI-Powered Conversations</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get instant answers to your questions</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-purple-600 mt-1">💰</div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Credit System</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get $10 free credits to get started</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-purple-600 mt-1">🎮</div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Earn with Games</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Play and earn credits for more conversations</p>
            </div>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-gray-300 text-purple-600 cursor-pointer"
            />
            <div className="text-sm">
              <p className="text-gray-900 dark:text-white font-medium">I agree to the terms and conditions</p>
              <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">
                By signing in, you agree to our{' '}
                <Link href="/about" className="text-purple-600 hover:underline">terms of service</Link> and{' '}
                <Link href="/about" className="text-purple-600 hover:underline">privacy policy</Link>
              </p>
            </div>
          </label>
        </div>

        {/* Login Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={!agreed || isLoggingIn}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoggingIn ? (
            <>
              <Loader size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.91 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
              </svg>
              Continue with Google
            </>
          )}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Start with <span className="font-semibold text-purple-600">$10 free credits</span> today
        </p>
      </div>
    </div>
  );
}
