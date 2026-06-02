'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AdminGuard } from '@/components/AdminGuard';
import { ArrowLeft, Send, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

function AdminNotificationsContent() {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentNotifications, setSentNotifications] = useState<any[]>([]);

  async function handleSendNotification() {
    if (!message.trim()) {
      toast.error('Message cannot be empty');
      return;
    }

    setIsSending(true);

    try {
      // In production, call actual API
      const newNotification = {
        id: Date.now().toString(),
        message: message.trim(),
        sentAt: new Date().toISOString(),
        recipientCount: 156, // Mock count
      };

      setSentNotifications([newNotification, ...sentNotifications]);
      setMessage('');
      toast.success('Notification sent to all users');
    } catch (error) {
      toast.error('Failed to send notification');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/admin/panel" className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8">
        <ArrowLeft size={20} />
        Back to Admin Panel
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Send Notifications</h1>

      {/* Send Notification Form */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Broadcast Message</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Send a message to all active users
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your notification message..."
              maxLength={500}
              rows={6}
              disabled={isSending}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 disabled:opacity-50 resize-none"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {message.length}/500 characters
            </p>
          </div>

          <button
            onClick={handleSendNotification}
            disabled={isSending || !message.trim()}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSending ? (
              <>
                <Loader size={20} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={20} />
                Send to All Users
              </>
            )}
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <span className="font-semibold">📢 Info:</span> This message will be sent to all active users immediately and appear in their notifications.
          </p>
        </div>
      </div>

      {/* Sent Notifications History */}
      {sentNotifications.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Sent Notifications</h2>
          <div className="space-y-3">
            {sentNotifications.map(notification => (
              <div key={notification.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-gray-900 dark:text-white flex-1">{notification.message}</p>
                  <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded-full">
                    Sent
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {notification.recipientCount} users • {new Date(notification.sentAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {sentNotifications.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p>No notifications sent yet</p>
        </div>
      )}
    </div>
  );
}

export default function AdminNotificationsPage() {
  return (
    <AdminGuard>
      <AdminNotificationsContent />
    </AdminGuard>
  );
}
