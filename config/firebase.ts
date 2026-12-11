// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJuZpx5Mx9Swqjz4wKEkmh6RsUPDdROnQ",
  authDomain: "techpulse-a2972.firebaseapp.com",
  projectId: "techpulse-a2972",
  storageBucket: "techpulse-a2972.firebasestorage.app",
  messagingSenderId: "434153953680",
  appId: "1:434153953680:web:29dab3f55058ea310d7b15"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export {db}