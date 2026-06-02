import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, collection, addDoc, getDoc } from 'firebase/firestore';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string;
    const planId = formData.get('planId') as string;

    // Validate inputs
    if (!file || !userId || !planId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size too large (max 10MB)' },
        { status: 400 }
      );
    }

    // Rate limiting
    const rateLimit = await checkRateLimit(userId, 'payment');
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many payment requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Verify user exists
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Create a simple file URL (in production, you'd upload to Firebase Storage)
    // For now, we'll store the filename and later handle the actual file
    const timestamp = Date.now();
    const fileName = `receipt_${userId}_${timestamp}`;
    const receiptUrl = `/receipts/${fileName}`;

    // Find the plan details
    const PLAN_AMOUNTS: Record<string, { credits: number; price: number }> = {
      daily: { credits: 10, price: 2 },
      weekly: { credits: 50, price: 8 },
      monthly: { credits: 150, price: 20 },
      yearly: { credits: 1200, price: 100 },
    };

    const planDetails = PLAN_AMOUNTS[planId];
    if (!planDetails) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      );
    }

    // Create payment record
    const payment = {
      userId,
      amount: planDetails.price,
      credits: planDetails.credits,
      status: 'pending' as const,
      receiptUrl,
      planId,
      createdAt: new Date().toISOString(),
      reviewedAt: null,
      reviewedBy: null,
      reason: null,
    };

    const docRef = await addDoc(collection(db, 'payments'), payment);

    return NextResponse.json({
      success: true,
      paymentId: docRef.id,
      message: 'Receipt uploaded successfully. Admin will review within 24 hours.',
      status: 'pending',
    });
  } catch (error) {
    console.error('[payment upload API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to process payment' },
      { status: 500 }
    );
  }
}
