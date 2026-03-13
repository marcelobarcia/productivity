import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User
} from "firebase/auth";
import { auth } from "./client";

const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => signInWithPopup(auth, provider);
export const logout = async () => signOut(auth);

export const subscribeAuth = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback);
