import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  signInAnonymously,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { getDatabase } from "firebase/database";

/* 🔥 FIREBASE CONFIG */
const firebaseConfig = {
  apiKey: "AIzaSyAP7Qjd329iMicVbFyDqf5FEOKgk8b4gEY",
  authDomain: "risk-it-151f5.firebaseapp.com",
  projectId: "risk-it-151f5",
  storageBucket: "risk-it-151f5.firebasestorage.app",
  messagingSenderId: "1089830499957",
  appId: "1:1089830499957:web:f0a2201bc13a84171fea3c",
  databaseURL:
    "https://risk-it-151f5-default-rtdb.europe-west1.firebasedatabase.app",
};

/* 🔥 INIT APP */
const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/* 🔑 AUTH */
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

/* 🗄️ DATABASES */
export const firestore = getFirestore(app);
export const rtdb = getDatabase(app);

/* 👤 ANON SIGN IN (BACKWARD COMPATIBLE) */
export async function signInAnon() {
  let user = auth.currentUser;

  if (!user) {
    const res = await signInAnonymously(auth);
    user = res.user;
  }

  return user;
}

/* 👤 ENSURE USER EXISTS */
export async function ensureUser() {
  const user = await signInAnon();

  const ref = doc(firestore, "users", user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return { uid: user.uid, hasName: false };
  }

  return {
    uid: user.uid,
    hasName: !!snap.data()?.name,
  };
}

/* 👤 SAVE NAME */
export async function saveUserName(uid, name) {
  const ref = doc(firestore, "users", uid);

  await setDoc(
    ref,
    {
      uid,
      name,
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/* 👤 GET USER */
export async function getUser(uid) {
  const ref = doc(firestore, "users", uid);
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data() : null;
}
