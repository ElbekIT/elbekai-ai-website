import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserSessionPersistence,
  User as FirebaseUser
} from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { User } from './types';

const googleProvider = new GoogleAuthProvider();

export async function loginWithGoogle(): Promise<FirebaseUser> {
  try {
    await setPersistence(auth, browserSessionPersistence);
    const result = await signInWithPopup(auth, googleProvider);
    
    // Create or update user in Firestore
    const userRef = doc(db, 'users', result.user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      // New user - give them $10 free credits
      await setDoc(userRef, {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        credits: 10,
        level: 1,
        xp: 0,
        isPremium: false,
        premiumExpiry: null,
        isBlocked: false,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        referralCode: generateReferralCode(),
      });
    } else {
      // Existing user - update last login and add $5 if first time with Google signup
      const userData = userSnap.data();
      const creditsToAdd = !userData.hasGoogleAccount ? 5 : 0;
      
      await setDoc(userRef, {
        ...userData,
        displayName: result.user.displayName || userData.displayName,
        photoURL: result.user.photoURL || userData.photoURL,
        lastLogin: new Date().toISOString(),
        credits: userData.credits + creditsToAdd,
        hasGoogleAccount: true,
      }, { merge: true });
    }
    
    return result.user;
  } catch (error) {
    console.error('[auth] Google login error:', error);
    throw error;
  }
}

export async function signOutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('[auth] Sign out error:', error);
    throw error;
  }
}

export async function getUserProfile(uid: string): Promise<User | null> {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return null;
    }
    
    return userSnap.data() as User;
  } catch (error) {
    console.error('[auth] Get user profile error:', error);
    throw error;
  }
}

export function generateReferralCode(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

export function getCurrentUser() {
  return auth.currentUser;
}
