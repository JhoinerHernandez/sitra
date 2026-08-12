"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { ListaTickets, EstadoTicket, Prioridad, Categoria } from "@/types";

export interface FiltrosTickets {
  estado?: EstadoTicket;
  prioridad?: Prioridad;
  categoria?: Categoria;
  q?: string;
  page?: number;
}

export function useTickets(filtros: FiltrosTickets) {
  const [datos, setDatos] = useState<ListaTickets | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    const params = new URLSearchParams();
    if (filtros.estado) params.set("estado", filtros.estado);
    if (filtros.prioridad) params.set("prioridad", filtros.prioridad);
    if (filtros.categoria) params.set("categoria", filtros.categoria);
    if (filtros.q) params.set("q", filtros.q);
    if (filtros.page) params.set("page", String(filtros.page));

    try {
      const data = await api.get<ListaTickets>(`/tickets?${params.toString()}`);
      setDatos(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Error al cargar los tickets");
    } finally {
      setCargando(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtros.estado, filtros.prioridad, filtros.categoria, filtros.q, filtros.page]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { datos, cargando, error, recargar: cargar };
}
