'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AdminGuard } from '@/components/AdminGuard';
import { ArrowLeft, Ban, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

function AdminUsersContent() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'blocked'>('all');

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockUsers = [
      {
        id: 'user1',
        displayName: 'John Doe',
        email: 'john@example.com',
        credits: 45,
        level: 5,
        isBlocked: false,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'user2',
        displayName: 'Jane Smith',
        email: 'jane@example.com',
        credits: 120,
        level: 8,
        isBlocked: false,
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'user3',
        displayName: 'Spam User',
        email: 'spam@example.com',
        credits: 0,
        level: 1,
        isBlocked: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ];

    setUsers(mockUsers);
    setLoading(false);
  }, []);

  const filteredUsers = users.filter(user => {
    if (filter === 'active') return !user.isBlocked;
    if (filter === 'blocked') return user.isBlocked;
    return true;
  });

  async function toggleBlockUser(userId: string, currentStatus: boolean) {
    try {
      // In production, call actual API
      setUsers(users.map(u => 
        u.id === userId ? { ...u, isBlocked: !currentStatus } : u
      ));
      toast.success(currentStatus ? 'User unblocked' : 'User blocked');
    } catch (error) {
      toast.error('Failed to update user status');
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/admin/panel" className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8">
        <ArrowLeft size={20} />
        Back to Admin Panel
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">User Management</h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        {(['all', 'active', 'blocked'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({filteredUsers.length})
          </button>
        ))}
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">User</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Credits</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Level</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{user.displayName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-900 dark:text-white font-semibold">{user.credits}</td>
                <td className="px-6 py-4 text-gray-900 dark:text-white">{user.level}</td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    user.isBlocked
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                      : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                  }`}>
                    {user.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => toggleBlockUser(user.id, user.isBlocked)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      user.isBlocked
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/40'
                        : 'bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40'
                    }`}
                  >
                    {user.isBlocked ? (
                      <>
                        <RotateCcw size={16} />
                        Unblock
                      </>
                    ) : (
                      <>
                        <Ban size={16} />
                        Block
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            No users found
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <AdminGuard>
      <AdminUsersContent />
    </AdminGuard>
  );
}
