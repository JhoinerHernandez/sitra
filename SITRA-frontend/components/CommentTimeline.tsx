import type { Comentario } from "@/types";

const TIPO_ESTILOS: Record<Comentario["tipo"], string> = {
  comentario: "border-slate-300",
  diagnostico: "border-amber-400",
  solucion: "border-emerald-500",
};

const TIPO_LABEL: Record<Comentario["tipo"], string> = {
  comentario: "Comentario",
  diagnostico: "Diagnóstico",
  solucion: "Solución",
};

export function CommentTimeline({ comentarios }: { comentarios: Comentario[] }) {
  if (comentarios.length === 0) {
    return <p className="text-sm text-slate-400">Sin actividad todavía.</p>;
  }

  return (
    <ol className="space-y-4">
      {comentarios.map((c) => (
        <li key={c.id} className={`border-l-2 pl-4 ${TIPO_ESTILOS[c.tipo]}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              {TIPO_LABEL[c.tipo]}
            </span>
            <span className="text-xs text-slate-400">
              {c.autor.nombre} · {new Date(c.creado_en).toLocaleString("es-CO")}
            </span>
          </div>
          <p className="text-sm text-ink whitespace-pre-line">{c.contenido}</p>
        </li>
      ))}
    </ol>
  );
}
