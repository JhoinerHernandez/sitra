"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import type { Rol } from "@/types";

interface Enlace {
  href: string;
  label: string;
  roles: Rol[];
}

const ENLACES: Enlace[] = [
  { href: "/dashboard", label: "Dashboard", roles: ["usuario", "tecnico", "administrador"] },
  { href: "/tickets", label: "Tickets", roles: ["usuario", "tecnico", "administrador"] },
  { href: "/tickets/new", label: "Crear ticket", roles: ["usuario", "administrador"] },
  { href: "/admin", label: "Usuarios", roles: ["administrador"] },
];

export function Sidebar() {
  const { usuario, logout } = useAuth();
  const pathname = usePathname();

  const enlaces = ENLACES.filter((e) => usuario && e.roles.includes(usuario.rol));

  return (
    <aside className="w-60 shrink-0 bg-ink text-slate-300 flex flex-col min-h-screen">
      <div className="h-16 flex items-center gap-2 px-6 border-b border-white/10">
        <span className="font-mono text-accent-400 text-sm">▣</span>
        <span className="font-semibold text-white tracking-tight">SITRA</span>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {enlaces.map((enlace) => {
          const activo = pathname === enlace.href;
          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition ${
                activo
                  ? "bg-accent-600/20 text-accent-400"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              {enlace.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <p className="px-3 text-xs text-slate-400 truncate">{usuario?.correo}</p>
        <p className="px-3 text-[11px] text-slate-500 mb-2 capitalize">{usuario?.rol}</p>
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
