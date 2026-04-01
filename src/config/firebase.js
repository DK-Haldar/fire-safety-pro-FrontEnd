import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvaEVsL5db0R_ClBtsdF-ExBalhJs-CUI",
  authDomain: "fx-academy-b00d4.firebaseapp.com",
  databaseURL: "https://fx-academy-b00d4-default-rtdb.firebaseio.com",
  projectId: "fx-academy-b00d4",
  storageBucket: "fx-academy-b00d4.appspot.com",
  messagingSenderId: "777641824814",
  appId: "1:777641824814:web:9986ad2dbefbfea846c5bf",
  measurementId: "G-PJQM8S54S6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence for React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export default app;
export { auth };
