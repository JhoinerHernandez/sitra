"use client";

import { useAuth } from "@/hooks/useAuth";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { LoadingState } from "@/components/StatusStates";
import Link from "next/link";

export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  const { usuario, cargando } = useAuth();

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <LoadingState label="Verificando sesión..." />
      </div>
    );
  }

  if (!usuario) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-surface text-slate-600">
        <p className="text-sm">Debes iniciar sesión para continuar.</p>
        <Link href="/login" className="text-accent-600 text-sm font-medium underline">
          Ir al login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-surface">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar />
        <main className="p-8 max-w-6xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
