import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const LOCAL_KEY = "jobportal_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : null;
  });

  // simple sign up: store a user list in localStorage (for demo)
  useEffect(() => {
    if (!localStorage.getItem("jobportal_users")) {
      localStorage.setItem("jobportal_users", JSON.stringify([]));
    }
  }, []);

  const signup = ({ username, email, password }) => {
    const users = JSON.parse(localStorage.getItem("jobportal_users") || "[]");
    const exists = users.find(u => u.email === email);
    if (exists) throw new Error("User already exists with this email.");
    const newUser = { id: Date.now().toString(), username, email, password };
    users.push(newUser);
    localStorage.setItem("jobportal_users", JSON.stringify(users));
    // auto-login
    localStorage.setItem(LOCAL_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem("jobportal_users") || "[]");
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid credentials");
    localStorage.setItem(LOCAL_KEY, JSON.stringify(found));
    setUser(found);
  };

  const logout = () => {
    localStorage.removeItem(LOCAL_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
