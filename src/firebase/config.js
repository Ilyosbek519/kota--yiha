import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtbFRRjUh6luSe65hlh1BqsMisCD-68UM",
  authDomain: "my-project-2c946.firebaseapp.com",
  projectId: "my-project-2c946",
  storageBucket: "my-project-2c946.firebasestorage.app",
  messagingSenderId: "504508818338",
  appId: "1:504508818338:web:0c2a48367c55ab817648fb"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
