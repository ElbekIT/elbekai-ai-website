'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AdminGuard } from '@/components/AdminGuard';
import { ArrowLeft, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

function AdminPaymentsContent() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockPayments = [
      {
        id: 'payment1',
        userId: 'user1',
        userName: 'John Doe',
        amount: 5,
        credits: 50,
        status: 'pending',
        planId: 'weekly',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        receiptUrl: '/receipts/receipt1.jpg',
      },
      {
        id: 'payment2',
        userId: 'user2',
        userName: 'Jane Smith',
        amount: 20,
        credits: 150,
        status: 'pending',
        planId: 'monthly',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        receiptUrl: '/receipts/receipt2.jpg',
      },
      {
        id: 'payment3',
        userId: 'user3',
        userName: 'Bob Wilson',
        amount: 10,
        credits: 100,
        status: 'approved',
        planId: 'monthly',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        receiptUrl: '/receipts/receipt3.jpg',
      },
    ];

    setPayments(mockPayments);
    setLoading(false);
  }, []);

  async function handleApprove(paymentId: string) {
    try {
      setPayments(payments.map(p => 
        p.id === paymentId ? { ...p, status: 'approved' } : p
      ));
      toast.success('Payment approved and credits added');
    } catch (error) {
      toast.error('Failed to approve payment');
    }
  }

  async function handleReject(paymentId: string) {
    try {
      setPayments(payments.map(p => 
        p.id === paymentId ? { ...p, status: 'rejected' } : p
      ));
      toast.success('Payment rejected');
    } catch (error) {
      toast.error('Failed to reject payment');
    }
  }

  const pendingPayments = payments.filter(p => p.status === 'pending');
  const approvedPayments = payments.filter(p => p.status === 'approved');
  const rejectedPayments = payments.filter(p => p.status === 'rejected');

  const PaymentRow = ({ payment }: { payment: any }) => (
    <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
      <td className="px-6 py-4">
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{payment.userName}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">ID: {payment.userId.substring(0, 8)}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">${payment.amount}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{payment.credits} credits</p>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
        {new Date(payment.createdAt).toLocaleString()}
      </td>
      <td className="px-6 py-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
          payment.status === 'pending'
            ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
            : payment.status === 'approved'
            ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
            : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
        }`}>
          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
        </span>
      </td>
      <td className="px-6 py-4">
        {payment.status === 'pending' && (
          <div className="flex gap-2">
            <button
              onClick={() => handleApprove(payment.id)}
              className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center gap-1"
            >
              <Check size={16} />
              Approve
            </button>
            <button
              onClick={() => handleReject(payment.id)}
              className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center gap-1"
            >
              <X size={16} />
              Reject
            </button>
          </div>
        )}
        {payment.status !== 'pending' && (
          <span className="text-sm text-gray-600 dark:text-gray-400">Reviewed</span>
        )}
      </td>
    </tr>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/admin/panel" className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8">
        <ArrowLeft size={20} />
        Back to Admin Panel
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Payment Review</h1>

      {/* Pending Payments Section */}
      {pendingPayments.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-yellow-600 rounded-full"></span>
            Pending Review ({pendingPayments.length})
          </h2>
          <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">User</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingPayments.map(payment => (
                  <PaymentRow key={payment.id} payment={payment} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Approved Payments */}
      {approvedPayments.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-green-600 rounded-full"></span>
            Approved ({approvedPayments.length})
          </h2>
          <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">User</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {approvedPayments.map(payment => (
                  <PaymentRow key={payment.id} payment={payment} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {payments.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p>No payments found</p>
        </div>
      )}
    </div>
  );
}

export default function AdminPaymentsPage() {
  return (
    <AdminGuard>
      <AdminPaymentsContent />
    </AdminGuard>
  );
}
