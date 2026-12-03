export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query(`
      SELECT a.*, e.codigo AS estudiante_codigo, e.nombre AS estudiante_nombre, c.nombre AS curso_nombre
      FROM asistencias a
      JOIN estudiantes e ON a.estudiante_id = e.id
      JOIN cursos c ON a.curso_id = c.id
      ORDER BY a.fecha DESC, a.id DESC
    `)
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const [result]: any = await pool.query(
      'INSERT INTO asistencias (estudiante_id, curso_id, fecha, estado) VALUES (?, ?, ?, ?)',
      [body.estudiante_id, body.curso_id, body.fecha, body.estado]
    )
    return { id: result.insertId, ...body }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM asistencias WHERE id = ?', [query.id])
    return { ok: true }
  }
})