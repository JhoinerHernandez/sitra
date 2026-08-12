"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { EstadoBadge, PrioridadBadge, TicketCode } from "@/components/Badge";
import { LoadingState, ErrorState } from "@/components/StatusStates";
import { CommentTimeline } from "@/components/CommentTimeline";
import { RatingStars } from "@/components/RatingStars";
import type { Ticket, EstadoTicket, TipoComentario } from "@/types";

const ESTADOS: EstadoTicket[] = ["abierto", "en_proceso", "en_espera", "resuelto", "cerrado"];

export default function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { usuario } = useAuth();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [texto, setTexto] = useState("");
  const [tipo, setTipo] = useState<TipoComentario>("comentario");
  const [enviandoComentario, setEnviandoComentario] = useState(false);
  const [calificacionSeleccionada, setCalificacionSeleccionada] = useState(0);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await api.get<Ticket>(`/tickets/${id}`);
      setTicket(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo cargar el ticket");
    } finally {
      setCargando(false);
    }
  }, [id]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const esTecnico = usuario?.rol === "tecnico" || usuario?.rol === "administrador";
  const esDueno = usuario?.id === ticket?.usuario?.id;

  async function cambiarEstado(nuevoEstado: EstadoTicket) {
    await api.patch(`/tickets/${id}/estado`, { estado: nuevoEstado });
    cargar();
  }

  async function enviarComentario(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    setEnviandoComentario(true);
    try {
      await api.post(`/tickets/${id}/comentarios`, { tipo, contenido: texto });
      setTexto("");
      setTipo("comentario");
      cargar();
    } finally {
      setEnviandoComentario(false);
    }
  }

  async function enviarCalificacion() {
    if (!calificacionSeleccionada) return;
    await api.post(`/tickets/${id}/calificacion`, { puntuacion: calificacionSeleccionada });
    cargar();
  }

  if (cargando) return <LoadingState label="Cargando ticket..." />;
  if (error) return <ErrorState message={error} onRetry={cargar} />;
  if (!ticket) return null;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-6">
        <div className="bg-white rounded-card border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-3 gap-4">
            <div>
              <TicketCode id={ticket.id} />
              <h2 className="text-lg font-semibold text-ink mt-1">{ticket.titulo}</h2>
            </div>
            <div className="flex gap-2 shrink-0">
              <PrioridadBadge prioridad={ticket.prioridad} />
              <EstadoBadge estado={ticket.estado} />
            </div>
          </div>
          <p className="text-sm text-slate-600 whitespace-pre-line">{ticket.descripcion}</p>
          <div className="flex flex-wrap gap-4 mt-4 text-xs text-slate-400">
            <span>Categoría: {ticket.categoria}</span>
            <span>Reportado por: {ticket.usuario?.nombre}</span>
            {ticket.tecnico && <span>Técnico: {ticket.tecnico.nombre}</span>}
          </div>

          {ticket.adjuntos && ticket.adjuntos.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-2">Adjuntos</p>
              <div className="flex flex-wrap gap-2">
                {ticket.adjuntos.map((a) => (
                  <a
                    key={a.id}
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700"
                  >
                    {a.nombre}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {esTecnico && (
          <div className="bg-white rounded-card border border-slate-200 p-6 space-y-3">
            <p className="text-sm font-medium text-slate-700">Cambiar estado</p>
            <div className="flex flex-wrap gap-2">
              {ESTADOS.map((e) => (
                <button
                  key={e}
                  onClick={() => cambiarEstado(e)}
                  disabled={e === ticket.estado}
                  className="text-sm bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 px-3 py-1.5 rounded-lg capitalize"
                >
                  {e.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-card border border-slate-200 p-6">
          <p className="text-sm font-medium text-slate-700 mb-4">Actividad del ticket</p>
          <CommentTimeline comentarios={ticket.comentarios ?? []} />

          <form onSubmit={enviarComentario} className="mt-6 pt-4 border-t border-slate-100 space-y-2">
            {esTecnico && (
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as TipoComentario)}
                className="text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white"
              >
                <option value="comentario">Comentario</option>
                <option value="diagnostico">Diagnóstico</option>
                <option value="solucion">Solución</option>
              </select>
            )}
            <div className="flex gap-2">
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribe un mensaje..."
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                disabled={enviandoComentario}
                className="text-sm bg-accent-600 hover:bg-accent-700 text-white px-4 py-2 rounded-lg disabled:opacity-60"
              >
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>

      <aside className="space-y-6">
        {ticket.estado === "resuelto" && esDueno && !ticket.calificacion && (
          <div className="bg-white rounded-card border border-slate-200 p-6">
            <p className="text-sm font-medium text-slate-700 mb-3">Califica la atención</p>
            <RatingStars valor={calificacionSeleccionada} onSelect={setCalificacionSeleccionada} />
            <button
              onClick={enviarCalificacion}
              disabled={!calificacionSeleccionada}
              className="mt-4 w-full text-sm bg-accent-600 hover:bg-accent-700 text-white py-2 rounded-lg disabled:opacity-50"
            >
              Enviar calificación
            </button>
          </div>
        )}

        {ticket.calificacion && (
          <div className="bg-white rounded-card border border-slate-200 p-6">
            <p className="text-sm font-medium text-slate-700 mb-2">Calificación</p>
            <RatingStars valor={ticket.calificacion.puntuacion} soloLectura />
            {ticket.calificacion.comentario && (
              <p className="text-sm text-slate-500 mt-2">{ticket.calificacion.comentario}</p>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
