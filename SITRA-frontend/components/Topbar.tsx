"use client";

import { usePathname } from "next/navigation";

const TITULOS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/tickets": "Tickets",
  "/tickets/new": "Crear ticket",
  "/admin": "Gestión de usuarios",
};

export function Topbar() {
  const pathname = usePathname();
  const titulo =
    TITULOS[pathname] ??
    (pathname.startsWith("/tickets/") ? "Detalle del ticket" : "SITRA");

  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center px-8">
      <h1 className="text-base font-semibold text-ink">{titulo}</h1>
    </header>
  );
}
