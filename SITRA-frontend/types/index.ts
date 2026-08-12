export type Rol = "usuario" | "tecnico" | "administrador";

export type Categoria = "Hardware" | "Software" | "Redes" | "Impresoras" | "Otros";

export type EstadoTicket = "abierto" | "en_proceso" | "en_espera" | "resuelto" | "cerrado";

export type Prioridad = "baja" | "media" | "alta" | "critica";

export type TipoComentario = "comentario" | "diagnostico" | "solucion";

export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  rol: Rol;
  activo?: boolean;
  creado_en?: string;
}

export interface Adjunto {
  id: string;
  nombre: string;
  url: string;
  tipo: string;
  tamano: number;
  creado_en?: string;
}

export interface Comentario {
  id: string;
  ticket_id: string;
  tipo: TipoComentario;
  contenido: string;
  autor: Pick<Usuario, "id" | "nombre" | "rol">;
  creado_en: string;
}

export interface Calificacion {
  puntuacion: number; // 1-5
  comentario?: string;
  creado_en?: string;
}

export interface Ticket {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  estado: EstadoTicket;
  prioridad: Prioridad;
  usuario: Pick<Usuario, "id" | "nombre" | "correo">;
  tecnico?: Pick<Usuario, "id" | "nombre" | "correo"> | null;
  comentarios?: Comentario[];
  adjuntos?: Adjunto[];
  calificacion?: Calificacion | null;
  creado_en: string;
  actualizado_en?: string;
}

export interface ListaTickets {
  tickets: Ticket[];
  total: number;
  page: number;
  per_page: number;
}

export interface DashboardStats {
  tickets_por_estado: Record<EstadoTicket, number>;
  tickets_por_categoria: Record<string, number>;
  tickets_por_tecnico: Record<string, number>;
  calificacion_promedio: number | null;
  total_tickets: number;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  error?: string;
}
