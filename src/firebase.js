import firebase from "firebase/app";
import "firebase/firestore";
import "firebase/auth";

const API_KEY = "AIzaSyAf_B7uXoKnjlZd5VxUjkOiDvsOa-rKKO8";

firebase.initializeApp({
  apiKey: API_KEY,
  authDomain: "boilnpm.firebaseapp.com",
  databaseURL: "https://boilnpm.firebaseio.com",
  projectId: "boilnpm",
  storageBucket: "boilnpm.appspot.com",
  messagingSenderId: "633433191704",
  appId: "1:633433191704:web:70af5e54be4fc755475a6d",
  measurementId: "G-QDTPYXEPVJ",
});

export const db = firebase.firestore();
export const auth = firebase.auth();
