// server/api/docentes.ts
import { db } from '../utils/db'

export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    return db.docentes
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const nuevo = {
      id: Date.now(),
      dni: body.dni,
      nombre: body.nombre,
      especialidad: body.especialidad,
      correo: body.correo
    }
    db.docentes.push(nuevo)
    return nuevo
  }

  if (method === 'PUT') {
    const body = await readBody(event)
    const index = db.docentes.findIndex(d => d.id === body.id)
    if (index !== -1) {
      db.docentes[index] = { ...db.docentes[index], ...body }
      return db.docentes[index]
    }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = Number(query.id)
    db.docentes = db.docentes.filter(d => d.id !== id)
    return { ok: true }
  }
})