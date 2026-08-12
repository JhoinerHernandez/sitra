"use client";

import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { api, ApiError } from "@/lib/api";
import { LoadingState, ErrorState } from "@/components/StatusStates";
import type { DashboardStats } from "@/types";

const COLORES_CATEGORIA = ["#0D9488", "#2563EB", "#D97706", "#DC2626", "#64748B"];

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-card border border-slate-200 p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-semibold text-ink mt-1">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<DashboardStats>("/dashboard")
      .then(setStats)
      .catch((err) => setError(err instanceof ApiError ? err.message : "No se pudo cargar el dashboard"))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <LoadingState label="Cargando estadísticas..." />;
  if (error) return <ErrorState message={error} />;
  if (!stats) return null;

  const porEstado = Object.entries(stats.tickets_por_estado ?? {}).map(([estado, total]) => ({
    estado: estado.replace("_", " "),
    total,
  }));
  const porCategoria = Object.entries(stats.tickets_por_categoria ?? {}).map(([categoria, total]) => ({
    name: categoria,
    value: total,
  }));
  const porTecnico = Object.entries(stats.tickets_por_tecnico ?? {}).map(([tecnico, total]) => ({
    tecnico,
    total,
  }));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total de tickets" value={stats.total_tickets} />
        <StatCard
          label="Calificación promedio"
          value={stats.calificacion_promedio ? stats.calificacion_promedio.toFixed(1) : "—"}
        />
        <StatCard label="Resueltos" value={stats.tickets_por_estado?.resuelto ?? 0} />
        <StatCard label="Abiertos" value={stats.tickets_por_estado?.abierto ?? 0} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-card border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-700 mb-4">Tickets por estado</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={porEstado}>
              <XAxis dataKey="estado" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" fill="#0D9488" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-card border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-700 mb-4">Tickets por categoría</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={porCategoria} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>
                {porCategoria.map((_, i) => (
                  <Cell key={i} fill={COLORES_CATEGORIA[i % COLORES_CATEGORIA.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-card border border-slate-200 p-5">
        <p className="text-sm font-medium text-slate-700 mb-4">Tickets por técnico</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={porTecnico} layout="vertical">
            <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
            <YAxis dataKey="tecnico" type="category" width={140} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="total" fill="#2563EB" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
