'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AdminGuard } from '@/components/AdminGuard';
import { Users, CreditCard, Bell, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

function AdminPanelContent() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingPayments: 0,
    totalCreditsDistributed: 0,
  });

  useEffect(() => {
    // In production, fetch actual stats from API
    setStats({
      totalUsers: 156,
      pendingPayments: 8,
      totalCreditsDistributed: 45230,
    });
  }, []);

  function handleLogout() {
    localStorage.removeItem('adminToken');
    toast.success('Logged out successfully');
    router.push('/admin/login');
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage ELBEKAI platform</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Users</p>
              <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
            </div>
            <Users size={32} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pending Payments</p>
              <p className="text-3xl font-bold text-red-600">{stats.pendingPayments}</p>
            </div>
            <CreditCard size={32} className="text-red-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Credits Distributed</p>
              <p className="text-3xl font-bold text-purple-600">{stats.totalCreditsDistributed.toLocaleString()}</p>
            </div>
            <Bell size={32} className="text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/panel/payments" className="group">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 group-hover:border-red-600 transition-colors">
            <CreditCard size={32} className="text-red-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Payment Review</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Review and approve/reject payment submissions
            </p>
            <span className="inline-block px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 text-sm font-medium rounded-full">
              {stats.pendingPayments} pending
            </span>
          </div>
        </Link>

        <Link href="/admin/panel/users" className="group">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 group-hover:border-blue-600 transition-colors">
            <Users size={32} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">User Management</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              View, manage, and block/unblock users
            </p>
            <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 text-sm font-medium rounded-full">
              {stats.totalUsers} users
            </span>
          </div>
        </Link>

        <Link href="/admin/panel/notifications" className="group">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 group-hover:border-purple-600 transition-colors">
            <Bell size={32} className="text-purple-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Send Notifications</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Broadcast messages to all users
            </p>
            <span className="inline-block px-3 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 text-sm font-medium rounded-full">
              Send now
            </span>
          </div>
        </Link>
      </div>

      {/* Admin Info */}
      <div className="mt-12 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-8 border border-yellow-200 dark:border-yellow-800">
        <h3 className="text-lg font-bold text-yellow-900 dark:text-yellow-100 mb-2">Admin Information</h3>
        <p className="text-yellow-800 dark:text-yellow-200 mb-4">
          This platform was created by <span className="font-semibold">Elbek Qoriyev</span>, a web developer and cybersecurity specialist.
        </p>
        <p className="text-sm text-yellow-700 dark:text-yellow-300">
          You have unlimited credits and VIP status as administrator.
        </p>
      </div>
    </div>
  );
}

export default function AdminPanelPage() {
  return (
    <AdminGuard>
      <AdminPanelContent />
    </AdminGuard>
  );
}
