"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { api, setToken, clearToken, getToken } from "@/lib/api";
import type { Usuario } from "@/types";

interface AuthContextValue {
  usuario: Usuario | null;
  cargando: boolean;
  login: (correo: string, contrasena: string) => Promise<void>;
  registrar: (nombre: string, correo: string, contrasena: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!getToken()) {
      setCargando(false);
      return;
    }
    api
      .get<Usuario>("/auth/me")
      .then(setUsuario)
      .catch(() => clearToken())
      .finally(() => setCargando(false));
  }, []);

  async function login(correo: string, contrasena: string) {
    const data = await api.post<{ token: string; usuario: Usuario }>("/auth/login", {
      correo,
      contrasena,
    });
    setToken(data.token);
    setUsuario(data.usuario);
    router.push("/dashboard");
  }

  async function registrar(nombre: string, correo: string, contrasena: string) {
    await api.post("/auth/register", { nombre, correo, contrasena });
    await login(correo, contrasena);
  }

  function logout() {
    clearToken();
    setUsuario(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
}
