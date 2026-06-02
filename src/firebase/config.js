import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCwVqjy00dqqQbM44ALG2e_fSXXnQ4FZbY',
  authDomain: 'doctor-clinic-ms.firebaseapp.com',
  projectId: 'doctor-clinic-ms',
  storageBucket: 'doctor-clinic-ms.firebasestorage.app',
  messagingSenderId: '700061978288',
  appId: '1:700061978288:web:9430a866d129a8cb7fb575',
  measurementId: 'G-W9NFHKETNK',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
