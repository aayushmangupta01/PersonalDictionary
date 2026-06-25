import AsyncStorage from "@react-native-async-storage/async-storage";

import { initializeApp } from "firebase/app";
import { initializeAuth } from "firebase/auth";
import { getReactNativePersistence } from "firebase/auth/react-native";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_uNCDKjnxq6tbfyfKPlEviKq9EanMrSQ",
  authDomain: "personal-dictionary-5333d.firebaseapp.com",
  projectId: "personal-dictionary-5333d",
  storageBucket: "personal-dictionary-5333d.firebasestorage.app",
  messagingSenderId: "271729797315",
  appId: "1:271729797315:web:e16bef808866296c795a76",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
