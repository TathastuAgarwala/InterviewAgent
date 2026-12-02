
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-48262.firebaseapp.com",
  projectId: "interview-48262",
  storageBucket: "interview-48262.firebasestorage.app",
  messagingSenderId: "367769845911",
  appId: "1:367769845911:web:90673da6751abf3fa569d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth=getAuth(app)

const provider=new GoogleAuthProvider()

export {auth,provider}