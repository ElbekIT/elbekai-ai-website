import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, collection, addDoc, getDoc } from 'firebase/firestore';
import { deductCredits } from '@/lib/credits';
import { generateMockAIResponse } from '@/lib/ai-mock';
import { checkRateLimit } from '@/lib/rate-limit';

// Validate message
function validateMessage(message: string): { valid: boolean; error?: string } {
  if (!message || typeof message !== 'string') {
    return { valid: false, error: 'Message is required' };
  }

  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Message cannot be empty' };
  }

  if (trimmed.length > 500) {
    return { valid: false, error: 'Message is too long (max 500 characters)' };
  }

  const wordCount = trimmed.split(/\s+/).length;
  if (wordCount > 100) {
    return { valid: false, error: 'Message exceeds 100 words limit' };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    const { userId, message, topic = 'general' } = await request.json();

    // Validate inputs
    if (!userId || typeof userId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const validation = validateMessage(message);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Rate limiting
    const rateLimit = await checkRateLimit(userId, 'chat');
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many messages. Please wait a minute before sending another message.' },
        { status: 429 }
      );
    }

    // Check user exists and get current credits
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const userData = userSnap.data();
    if (userData.isBlocked) {
      return NextResponse.json(
        { error: 'Your account has been blocked' },
        { status: 403 }
      );
    }

    const costInCredits = 1;
    const currentCredits = userData.credits || 0;

    if (currentCredits < costInCredits) {
      return NextResponse.json(
        { 
          error: 'Insufficient credits. Please purchase more credits.',
          requiredCredits: costInCredits,
          currentCredits
        },
        { status: 402 }
      );
    }

    // Generate response
    const response = generateMockAIResponse(message);

    // Deduct credits
    const creditsDeducted = await deductCredits(
      userId,
      costInCredits,
      'chat',
      `Chat message: ${message.substring(0, 50)}`
    );

    if (!creditsDeducted) {
      return NextResponse.json(
        { error: 'Failed to process credits' },
        { status: 500 }
      );
    }

    // Save chat message
    const chatMessage = {
      userId,
      message: message.trim(),
      response,
      costInCredits,
      timestamp: new Date().toISOString(),
      topic,
    };

    const docRef = await addDoc(collection(db, 'chat_messages'), chatMessage);

    return NextResponse.json({
      success: true,
      messageId: docRef.id,
      message: chatMessage.message,
      response,
      costInCredits,
      remainingCredits: currentCredits - costInCredits,
      timestamp: chatMessage.timestamp,
    });
  } catch (error) {
    console.error('[chat API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
