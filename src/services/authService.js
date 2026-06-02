import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  signOut,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const googleProvider = new GoogleAuthProvider();

async function saveUserProfile(uid, profile) {
  await setDoc(
    doc(db, 'users', uid),
    {
      ...profile,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function registerWithEmail({ firstName, lastName, phone, email, password }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const displayName = `${firstName} ${lastName}`.trim();

  await updateProfile(credential.user, { displayName });
  await saveUserProfile(credential.user.uid, {
    firstName,
    lastName,
    phone,
    email,
    displayName,
    authProvider: 'email',
    createdAt: serverTimestamp(),
  });

  return credential.user;
}

export async function loginWithEmail(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function loginWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  const user = credential.user;
  const userRef = doc(db, 'users', user.uid);
  const existing = await getDoc(userRef);

  if (!existing.exists()) {
    const nameParts = (user.displayName || '').trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    await saveUserProfile(user.uid, {
      firstName,
      lastName,
      phone: user.phoneNumber || '',
      email: user.email || '',
      displayName: user.displayName || '',
      photoURL: user.photoURL || '',
      authProvider: 'google',
      createdAt: serverTimestamp(),
    });
  }

  return user;
}

export async function logoutUser() {
  await signOut(auth);
}

export function getAuthErrorMessage(code, t) {
  const keyMap = {
    'auth/email-already-in-use': 'authErrorEmailInUse',
    'auth/invalid-email': 'authErrorInvalidEmail',
    'auth/weak-password': 'authErrorWeakPassword',
    'auth/user-not-found': 'authErrorUserNotFound',
    'auth/wrong-password': 'authErrorWrongPassword',
    'auth/invalid-credential': 'authErrorInvalidCredential',
    'auth/too-many-requests': 'authErrorTooManyRequests',
    'auth/popup-closed-by-user': 'authErrorPopupClosed',
    'auth/account-exists-with-different-credential': 'authErrorAccountExists',
  };

  const key = keyMap[code] || 'authErrorGeneric';
  return t(key);
}

export async function updateUserProfile(uid, profile) {
  await saveUserProfile(uid, profile);
}

export async function getUserProfile(uid) {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    return userSnap.data();
  }
  return null;
}
