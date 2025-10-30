// Do not send firebase config to repository


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA_1P5_MbZx__YHBv7Q0lRdsuTQXGiDPFI",
    authDomain: "simple-firebase-auth-78f7c.firebaseapp.com",
    projectId: "simple-firebase-auth-78f7c",
    storageBucket: "simple-firebase-auth-78f7c.firebasestorage.app",
    messagingSenderId: "679125894415",
    appId: "1:679125894415:web:a5734cd66d263db122ea7a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
 export const auth = getAuth(app);