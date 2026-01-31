import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB2B34NCBMsoBg-buWS8qJjKOOA_dwIgWQ",
  authDomain: "kbeauty-ecommerce.firebaseapp.com",
  projectId: "kbeauty-ecommerce",
  storageBucket: "kbeauty-ecommerce.firebasestorage.app",
  messagingSenderId: "272505327953",
  appId: "1:272505327953:web:b0ab64d90b260cca0ac370"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
