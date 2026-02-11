"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  nim?: string;
  phone?: string;
  major?: string;
  joinedDate?: string;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy users database
const DUMMY_USERS: User[] = [
  {
    id: "admin",
    name: "Admin System",
    email: "admin@photorental.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
    nim: "ADMIN001",
    phone: "080000000000",
    major: "Administrator",
    joinedDate: "Januari 2026",
    isAdmin: true,
  },
  {
    id: "1",
    name: "Mochamad Irfan Hidayat",
    email: "mochamadirfan@gmail.com",
    avatar: "https://github.com/shadcn.png",
    nim: "202110370311289",
    phone: "081234567890",
    major: "Teknik Informatika",
    joinedDate: "Januari 2026",
    isAdmin: false,
  },
  {
    id: "2",
    name: "Pria Sawit",
    email: "nyawitnihorang@gmail.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
    nim: "202110370311290",
    phone: "082345678901",
    major: "Desain Komunikasi Visual",
    joinedDate: "Februari 2026",
    isAdmin: false,
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check dummy users
    const foundUser = DUMMY_USERS.find((u) => u.email === email);

    if (foundUser && password === "password123") {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const register = async (name: string, email: string, password: string, phone?: string): Promise<boolean> => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user already exists
    const existingUser = DUMMY_USERS.find((u) => u.email === email);
    if (existingUser) {
      setIsLoading(false);
      return false;
    }

    // Create new user
    const newUser: User = {
      id: String(DUMMY_USERS.length + 1),
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      nim: "",
      phone: phone || "",
      major: "",
      joinedDate: new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      isAdmin: false,
    };

    DUMMY_USERS.push(newUser);
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    router.push("/login");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  };

  return <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isLoading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
