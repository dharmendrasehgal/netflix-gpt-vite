// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { initializeApp } from 'firebase/app'
import {getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai'
import { getAuth } from 'firebase/auth'

// Your Firebase web app's configuration (from the F// Your web app's Firebase configuration
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYBMOYZ09HdpHOzSeFhAFMujPlp9XEhgw",
  authDomain: "netflix-gpt-vite.firebaseapp.com",
  projectId: "netflix-gpt-vite",
  storageBucket: "netflix-gpt-vite.firebasestorage.app",
  messagingSenderId: "537379583376",
  appId: "1:537379583376:web:18dfd7d375544e7a726f15"
};

// Initialize the core Firebase App
const app = initializeApp(firebaseConfig);
export const auth = getAuth();

// Initialize Firebase AI Logic with the Google AI Backend (ideal for Spark no-cost tier)
export const ai = getAI(app, {
    backend: new GoogleAIBackend()
})

// Create a generative model instance (e.g., gemini-4-hydrogen)
export const model = getGenerativeModel(ai, {
    model: "gemini-4-hydrogen"
})