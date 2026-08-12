"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { LoadingState, ErrorState, EmptyState } from "@/components/StatusStates";
import type { Rol, Usuario } from "@/types";

const ROLES: Rol[] = ["usuario", "tecnico", "administrador"];

export default function AdminUsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await api.get<Usuario[]>("/users");
      setUsuarios(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo cargar la lista de usuarios");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function cambiarRol(id: string, rol: Rol) {
    await api.patch(`/users/${id}`, { rol });
    cargar();
  }

  async function alternarActivo(usuario: Usuario) {
    await api.patch(`/users/${usuario.id}`, { activo: !usuario.activo });
    cargar();
  }

  if (cargando) return <LoadingState label="Cargando usuarios..." />;
  if (error) return <ErrorState message={error} onRetry={cargar} />;
  if (usuarios.length === 0) return <EmptyState title="No hay usuarios registrados" />;

  return (
    <div className="bg-white rounded-card border border-slate-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Nombre</th>
            <th className="px-4 py-3 font-medium">Correo</th>
            <th className="px-4 py-3 font-medium">Rol</th>
            <th className="px-4 py-3 font-medium">Estado</th>
            <th className="px-4 py-3 font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {usuarios.map((u) => (
            <tr key={u.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-ink">{u.nombre}</td>
              <td className="px-4 py-3 text-slate-600">{u.correo}</td>
              <td className="px-4 py-3">
                <select
                  value={u.rol}
                  onChange={(e) => cambiarRol(u.id, e.target.value as Rol)}
                  className="text-sm rounded-lg border border-slate-300 px-2 py-1 bg-white capitalize"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    u.activo
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {u.activo ? "Activo" : "Inactivo"}
                </span>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => alternarActivo(u)}
                  className="text-sm text-accent-600 hover:underline font-medium"
                >
                  {u.activo ? "Desactivar" : "Activar"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
