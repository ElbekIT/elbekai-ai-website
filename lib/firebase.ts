import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

const firebaseConfig = {
apiKey: "AIzaSyBdAKGT2FfA16YkCx0TCJHoifCDzA5RsjU",
authDomain: "elbekai.firebaseapp.com",
projectId: "elbekai",
storageBucket: "elbekai.firebasestorage.app",
messagingSenderId: "218601641162",
appId: "1:218601641162:web",
measurementId: "G-CMGV4RXV39",
};

const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Enable emulators in development
if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
  try {
    connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, 'localhost', 8080);
    connectStorageEmulator(storage, 'localhost', 9199);
  } catch (error) {
    // Emulator already connected
  }
}

export default app;
