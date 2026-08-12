# Contrato de API que espera el frontend de SITRA

Este frontend fue construido contra el prompt que te pasó tu compañero. Como no tenía
el backend real de Supabase en frente, asumí estas rutas y formas de datos. **Antes de
conectar de verdad, confírmalas con él (o ajusta `lib/api.ts` y `types/index.ts`
si su backend usa otros nombres).**

## Formato de respuesta esperado en TODAS las rutas
```json
{ "success": true, "data": { ... }, "error": null }
```
En error:
```json
{ "success": false, "data": null, "error": "Mensaje legible" }
```

## Autenticación
- `POST /auth/login` → body `{ correo, contrasena }` → data: `{ token, usuario }`
- `POST /auth/register` → body `{ nombre, correo, contrasena }` → data: usuario creado
- `GET /auth/me` (header `Authorization: Bearer <token>`) → data: usuario actual

## Tickets
- `GET /tickets?estado=&prioridad=&categoria=&q=&page=` → data: `{ tickets: Ticket[], total, page, per_page }`
- `GET /tickets/:id` → data: `Ticket` (con `comentarios`, `adjuntos`, `calificacion`)
- `POST /tickets` (multipart/form-data: `titulo, descripcion, categoria, prioridad, adjuntos[]`) → data: `Ticket` creado
- `PATCH /tickets/:id/estado` → body `{ estado }` → data: `Ticket` actualizado

## Comentarios / diagnóstico / solución (unificados)
- `POST /tickets/:id/comentarios` → body `{ tipo: "comentario"|"diagnostico"|"solucion", contenido }`

## Calificación
- `POST /tickets/:id/calificacion` → body `{ puntuacion: 1-5, comentario? }`

## Dashboard
- `GET /dashboard` → data: `{ tickets_por_estado, tickets_por_categoria, tickets_por_tecnico, calificacion_promedio, total_tickets }`

## Administración de usuarios
- `GET /users` → data: `Usuario[]`
- `PATCH /users/:id` → body `{ rol? , activo? }`

## Modelo `Ticket` esperado
```ts
{
  id: string,
  titulo: string,
  descripcion: string,
  categoria: "Hardware" | "Software" | "Redes" | "Impresoras" | "Otros",
  estado: "abierto" | "en_proceso" | "en_espera" | "resuelto" | "cerrado",
  prioridad: "baja" | "media" | "alta" | "critica",
  usuario: { id, nombre, correo },
  tecnico: { id, nombre, correo } | null,
  comentarios: [{ id, tipo, contenido, autor: { id, nombre, rol }, creado_en }],
  adjuntos: [{ id, nombre, url, tipo, tamano }],
  calificacion: { puntuacion, comentario } | null,
  creado_en: string,
}
```

## Si el backend real usa otros nombres
Solo hay que tocar dos archivos:
- `types/index.ts` — ajustar los tipos
- `lib/api.ts` y los `hooks/` — ajustar rutas y nombres de campos

El resto de componentes (Sidebar, Badge, CommentTimeline, etc.) no dependen de esto directamente.
