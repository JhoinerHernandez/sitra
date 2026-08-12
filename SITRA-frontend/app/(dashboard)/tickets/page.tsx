"use client";

import { useState } from "react";
import Link from "next/link";
import { useTickets } from "@/hooks/useTickets";
import { EstadoBadge, PrioridadBadge, TicketCode } from "@/components/Badge";
import { LoadingState, ErrorState, EmptyState } from "@/components/StatusStates";
import { useAuth } from "@/hooks/useAuth";
import type { EstadoTicket, Prioridad, Categoria } from "@/types";

const ESTADOS: EstadoTicket[] = ["abierto", "en_proceso", "en_espera", "resuelto", "cerrado"];
const PRIORIDADES: Prioridad[] = ["baja", "media", "alta", "critica"];
const CATEGORIAS: Categoria[] = ["Hardware", "Software", "Redes", "Impresoras", "Otros"];

export default function TicketsPage() {
  const { usuario } = useAuth();
  const [estado, setEstado] = useState<EstadoTicket | "">("");
  const [prioridad, setPrioridad] = useState<Prioridad | "">("");
  const [categoria, setCategoria] = useState<Categoria | "">("");
  const [busqueda, setBusqueda] = useState("");

  const { datos, cargando, error, recargar } = useTickets({
    estado: estado || undefined,
    prioridad: prioridad || undefined,
    categoria: categoria || undefined,
    q: busqueda || undefined,
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoTicket | "")}
            className="text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white"
          >
            <option value="">Todos los estados</option>
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {e.replace("_", " ")}
              </option>
            ))}
          </select>

          <select
            value={prioridad}
            onChange={(e) => setPrioridad(e.target.value as Prioridad | "")}
            className="text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white"
          >
            <option value="">Toda prioridad</option>
            {PRIORIDADES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as Categoria | "")}
            className="text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white"
          >
            <option value="">Toda categoría</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por título..."
            className="text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white w-56"
          />
        </div>

        {(usuario?.rol === "usuario" || usuario?.rol === "administrador") && (
          <Link
            href="/tickets/new"
            className="bg-accent-600 hover:bg-accent-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            + Nuevo ticket
          </Link>
        )}
      </div>

      {cargando && <LoadingState label="Cargando tickets..." />}
      {error && <ErrorState message={error} onRetry={recargar} />}

      {!cargando && !error && datos && datos.tickets.length === 0 && (
        <EmptyState title="No hay tickets con estos filtros" hint="Ajusta los filtros o crea un nuevo ticket." />
      )}

      {!cargando && !error && datos && datos.tickets.length > 0 && (
        <div className="bg-white rounded-card border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Ticket</th>
                <th className="px-4 py-3 font-medium">Título</th>
                <th className="px-4 py-3 font-medium">Categoría</th>
                <th className="px-4 py-3 font-medium">Prioridad</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Creado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {datos.tickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link href={`/tickets/${t.id}`}>
                      <TicketCode id={t.id} />
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/tickets/${t.id}`} className="text-ink font-medium hover:text-accent-600">
                      {t.titulo}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{t.categoria}</td>
                  <td className="px-4 py-3">
                    <PrioridadBadge prioridad={t.prioridad} />
                  </td>
                  <td className="px-4 py-3">
                    <EstadoBadge estado={t.estado} />
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(t.creado_en).toLocaleDateString("es-CO")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
