import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "smartshop_users";
const CURRENT_USER_KEY = "smartshop_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [user]);

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    const exists = savedUsers.some((u) => u.email === normalizedEmail);
    if (exists) {
      return { ok: false, error: "هذا البريد الإلكتروني مسجل بالفعل" };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...savedUsers, newUser]));

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };
    setUser(sessionUser);

    return { ok: true };
  };

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    const found = savedUsers.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!found) {
      return {
        ok: false,
        error: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      };
    }

    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
    };
    setUser(sessionUser);

    return { ok: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}