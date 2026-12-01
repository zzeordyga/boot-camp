"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import {
  doc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let unsubscribeProfile = () => {};

    const unsubscribeAuth = onAuthStateChanged(
      auth,
      (currentUser) => {
        unsubscribeProfile();

        setUser(currentUser);
        setRole(null);
        setProfile(null);
        setAuthError("");

        if (!currentUser) {
          setLoading(false);
          return;
        }

        setLoading(true);

        unsubscribeProfile = onSnapshot(
          doc(db, "users", currentUser.uid),
          (snapshot) => {
            if (snapshot.exists()) {
              const data = snapshot.data();

              setProfile(data);
              setRole(data.role);
            } else {
              setProfile(null);
              setRole(null);
            }

            setLoading(false);
          },
          () => {
            setAuthError("Unable to load your profile.");
            setLoading(false);
          }
        );
      },
      () => {
        setAuthError("Authentication service unavailable.");
        setLoading(false);
      }
    );

    return () => {
      unsubscribeAuth();
      unsubscribeProfile();
    };
  }, []);

  async function register(name, email, password) {
    await setPersistence(auth, browserLocalPersistence);

    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(credential.user, {
      displayName: name,
    });

    await setDoc(doc(db, "users", credential.user.uid), {
      name,
      email: credential.user.email,
      role: "user",
      createdAt: serverTimestamp(),
    });

    return credential.user;
  }

  async function login(email, password) {
    await setPersistence(auth, browserLocalPersistence);

    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return credential.user;
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        profile,
        loading,
        authError,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}