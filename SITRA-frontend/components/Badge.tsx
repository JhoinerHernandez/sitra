import type { EstadoTicket, Prioridad } from "@/types";

const ESTADO_ESTILOS: Record<EstadoTicket, string> = {
  abierto: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200",
  en_proceso: "bg-accent-50 text-accent-700 ring-1 ring-inset ring-accent-100",
  en_espera: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
  resuelto: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  cerrado: "bg-slate-200 text-slate-700 ring-1 ring-inset ring-slate-300",
};

const ESTADO_LABEL: Record<EstadoTicket, string> = {
  abierto: "Abierto",
  en_proceso: "En proceso",
  en_espera: "En espera",
  resuelto: "Resuelto",
  cerrado: "Cerrado",
};

const PRIORIDAD_ESTILOS: Record<Prioridad, string> = {
  baja: "bg-slate-100 text-priority-low",
  media: "bg-blue-50 text-priority-medium",
  alta: "bg-amber-50 text-priority-high",
  critica: "bg-red-50 text-priority-critical",
};

const PRIORIDAD_DOT: Record<Prioridad, string> = {
  baja: "bg-slate-400",
  media: "bg-blue-500",
  alta: "bg-amber-500",
  critica: "bg-red-500",
};

export function EstadoBadge({ estado }: { estado: EstadoTicket }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${ESTADO_ESTILOS[estado]}`}>
      {ESTADO_LABEL[estado]}
    </span>
  );
}

export function PrioridadBadge({ prioridad }: { prioridad: Prioridad }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${PRIORIDAD_ESTILOS[prioridad]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${PRIORIDAD_DOT[prioridad]}`} />
      {prioridad}
    </span>
  );
}

export function TicketCode({ id }: { id: string | number }) {
  const codigo = typeof id === "number" ? String(id).padStart(4, "0") : id.slice(0, 8);
  return (
    <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-ink/5 text-ink/70">
      TCK-{codigo}
    </span>
  );
}
