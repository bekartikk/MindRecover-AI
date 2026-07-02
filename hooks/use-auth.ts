"use client";

import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User
} from "firebase/auth";
import { useEffect, useState } from "react";

import { getAuthInstance, getGoogleProvider } from "@/lib/firebase/client";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuthInstance();
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return {
    user,
    loading,
    signUp: (email: string, password: string) => {
      const auth = getAuthInstance();
      return auth ? createUserWithEmailAndPassword(auth, email, password) : Promise.reject(new Error("Firebase is not configured."));
    },
    signIn: (email: string, password: string) => {
      const auth = getAuthInstance();
      return auth ? signInWithEmailAndPassword(auth, email, password) : Promise.reject(new Error("Firebase is not configured."));
    },
    signInWithGoogle: () => {
      const auth = getAuthInstance();
      return auth ? signInWithPopup(auth, getGoogleProvider()) : Promise.reject(new Error("Firebase is not configured."));
    },
    signInAnon: () => {
      const auth = getAuthInstance();
      return auth ? signInAnonymously(auth) : Promise.reject(new Error("Firebase is not configured."));
    },
    logout: () => {
      const auth = getAuthInstance();
      return auth ? signOut(auth) : Promise.resolve();
    },
    deleteCurrentUser: () => {
      const auth = getAuthInstance();
      return auth?.currentUser ? deleteUser(auth.currentUser) : Promise.resolve();
    }
  };
}
