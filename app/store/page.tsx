'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers';
import { AuthGuard } from '@/components/AuthGuard';
import { PREMIUM_PLANS } from '@/lib/credits';
import { Zap, Upload, Loader, Check } from 'lucide-react';
import toast from 'react-hot-toast';

function StoreContent() {
  const router = useRouter();
  const { currentUser, userProfile } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  if (!currentUser || !userProfile) {
    return null;
  }

  async function handlePlanSelection(planId: string) {
    setSelectedPlan(planId);
    setShowUploadForm(true);
  }

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size must be less than 10MB');
      return;
    }

    if (!['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
      toast.error('Only JPEG, PNG, or PDF files are allowed');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', currentUser.uid);
      formData.append('planId', selectedPlan || '');

      const response = await fetch('/api/payments/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Failed to upload receipt');
        return;
      }

      toast.success('Receipt uploaded successfully! Admin will review within 24 hours.');
      setShowUploadForm(false);
      setSelectedPlan(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('[store] Error uploading receipt:', error);
      toast.error('Failed to upload receipt');
    } finally {
      setUploading(false);
    }
  }

  const selectedPlanData = PREMIUM_PLANS.find(p => p.id === selectedPlan);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Credit Store</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Current Balance: <span className="font-semibold text-purple-600">{userProfile.credits}</span> credits
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {PREMIUM_PLANS.map((plan) => (
          <div
            key={plan.id}
            className="bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-6 hover:border-purple-600 dark:hover:border-purple-500 transition-colors"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>

            <div className="mb-6">
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Credits</p>
              <p className="text-3xl font-bold text-purple-600">{plan.credits}</p>
            </div>

            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Price</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">${plan.price}</p>
            </div>

            <button
              onClick={() => handlePlanSelection(plan.id)}
              className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>

      {/* Upload Form Modal */}
      {showUploadForm && selectedPlanData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Confirm Purchase
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Upload your payment receipt to complete the purchase of {selectedPlanData.name}
            </p>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Plan Details:</p>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{selectedPlanData.name}</span>
                <span className="font-semibold">${selectedPlanData.price}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>Credits:</span>
                <span>{selectedPlanData.credits}</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-3">
                <Upload size={20} className="inline mr-2" />
                Upload Receipt (PNG, JPEG, or PDF)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileUpload}
                accept=".jpg,.jpeg,.png,.pdf"
                disabled={uploading}
                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-purple-600 disabled:opacity-50 transition-colors"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Max file size: 10MB. Supported formats: JPEG, PNG, PDF
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowUploadForm(false);
                  setSelectedPlan(null);
                }}
                disabled={uploading}
                className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex-1 py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={18} />
                    Upload Receipt
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-8 border border-purple-200 dark:border-purple-800">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">How to Get Credits</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold mb-4">1</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Select a Plan</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Choose from our available credit packages based on your needs.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold mb-4">2</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Upload Receipt</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Upload your payment proof (screenshot or receipt image/PDF).
            </p>
          </div>

          <div>
            <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold mb-4">3</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Get Credits</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Admin reviews and approves within 24 hours. Credits added to your account.
            </p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <span className="font-semibold">💡 Tip:</span> You can also earn credits by playing our game! Win points and convert them to credits at no cost.
          </p>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function StorePage() {
  return (
    <AuthGuard>
      <StoreContent />
    </AuthGuard>
  );
}
