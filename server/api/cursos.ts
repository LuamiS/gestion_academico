export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query(`
      SELECT c.*, ca.nombre AS carrera_nombre, d.nombre AS docente_nombre
      FROM cursos c
      JOIN carreras ca ON c.carrera_id = ca.id
      JOIN docentes d ON c.docente_id = d.id
      ORDER BY c.id DESC
    `)
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const [result]: any = await pool.query(
      'INSERT INTO cursos (codigo, nombre, ciclo, carrera_id, docente_id) VALUES (?, ?, ?, ?, ?)',
      [body.codigo, body.nombre, body.ciclo, body.carrera_id, body.docente_id]
    )
    return { id: result.insertId, ...body }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM cursos WHERE id = ?', [query.id])
    return { ok: true }
  }
})