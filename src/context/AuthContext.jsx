import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext(null);
const AUTH_SESSION_KEY = 'b2breports_auth_session';

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};

    const initializeAuthSession = async () => {
      try {
        await setPersistence(auth, browserLocalPersistence);
      } catch (error) {
        console.error('Unable to set auth persistence:', error);
      }

      unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser || null);
        setIsAuth(!!currentUser);

        if (currentUser) {
          localStorage.setItem(
            AUTH_SESSION_KEY,
            JSON.stringify({
              uid: currentUser.uid,
              email: currentUser.email,
              loginAt: Date.now()
            })
          );
        } else {
          localStorage.removeItem(AUTH_SESSION_KEY);
        }

        setLoading(false);
      });
    };

    initializeAuthSession();

    return () => unsubscribe();
  }, []);

  const login = async ({ email, password }) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error) {
      const code = error?.code;
      const friendlyMessage =
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
          ? 'Invalid email or password'
          : 'Login failed. Please try again.';
      return { success: false, error: friendlyMessage };
    }
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem(AUTH_SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ isAuth, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
