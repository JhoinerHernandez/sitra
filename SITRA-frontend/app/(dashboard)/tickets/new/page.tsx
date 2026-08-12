"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import type { Categoria, Prioridad, Ticket } from "@/types";

const CATEGORIAS: Categoria[] = ["Hardware", "Software", "Redes", "Impresoras", "Otros"];
const PRIORIDADES: Prioridad[] = ["baja", "media", "alta", "critica"];

export default function NuevoTicketPage() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("Software");
  const [prioridad, setPrioridad] = useState<Prioridad>("media");
  const [archivos, setArchivos] = useState<File[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function manejarArchivos(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) setArchivos(Array.from(e.target.files));
  }

  async function manejarSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("descripcion", descripcion);
      formData.append("categoria", categoria);
      formData.append("prioridad", prioridad);
      archivos.forEach((archivo) => formData.append("adjuntos", archivo));

      const ticket = await api.post<Ticket>("/tickets", formData);
      router.push(`/tickets/${ticket.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo crear el ticket");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={manejarSubmit}
      className="max-w-2xl bg-white rounded-card border border-slate-200 p-6 space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Título</label>
        <input
          required
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej: Mi computador no enciende"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
        <textarea
          required
          rows={5}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Describe el problema con el mayor detalle posible..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as Categoria)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Prioridad</label>
          <select
            value={prioridad}
            onChange={(e) => setPrioridad(e.target.value as Prioridad)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white capitalize"
          >
            {PRIORIDADES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Adjuntos (capturas, fotos, documentos)
        </label>
        <input
          type="file"
          multiple
          onChange={manejarArchivos}
          accept=".jpg,.jpeg,.png,.pdf,.docx,.xlsx,.txt"
          className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-accent-50 file:text-accent-700 file:text-sm"
        />
        {archivos.length > 0 && (
          <ul className="mt-2 text-xs text-slate-500 space-y-0.5">
            {archivos.map((a, i) => (
              <li key={i}>{a.name}</li>
            ))}
          </ul>
        )}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="bg-accent-600 hover:bg-accent-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg disabled:opacity-60"
      >
        {enviando ? "Creando..." : "Crear ticket"}
      </button>
    </form>
  );
}
