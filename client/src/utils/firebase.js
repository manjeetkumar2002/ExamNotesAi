
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyC2cn0YpHTuJNFzRZqIi9i9YMmG4N76Gl4",
  authDomain: "authexamnotesai-a69d8.firebaseapp.com",
  projectId: "authexamnotesai-a69d8",
  storageBucket: "authexamnotesai-a69d8.firebasestorage.app",
  messagingSenderId: "475147231274",
  appId: "1:475147231274:web:73b4d82fb5615ddb79e353"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)


const provider = new GoogleAuthProvider()

export {auth,provider}