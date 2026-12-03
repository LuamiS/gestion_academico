export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query(`
      SELECT m.*, e.codigo AS estudiante_codigo, e.nombre AS estudiante_nombre, c.nombre AS curso_nombre
      FROM matriculas m
      JOIN estudiantes e ON m.estudiante_id = e.id
      JOIN cursos c ON m.curso_id = c.id
      ORDER BY m.id DESC
    `)
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    // Evitar matrícula duplicada en el mismo curso y ciclo
    const [existe]: any = await pool.query(
      'SELECT id FROM matriculas WHERE estudiante_id = ? AND curso_id = ? AND ciclo_academico = ?',
      [body.estudiante_id, body.curso_id, body.ciclo_academico]
    )
    if (existe.length > 0) {
      throw createError({ statusCode: 400, statusMessage: 'El estudiante ya está matriculado en este curso y ciclo.' })
    }

    const [result]: any = await pool.query(
      'INSERT INTO matriculas (estudiante_id, curso_id, ciclo_academico, fecha_matricula) VALUES (?, ?, ?, ?)',
      [body.estudiante_id, body.curso_id, body.ciclo_academico, body.fecha_matricula]
    )
    return { id: result.insertId, ...body }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM matriculas WHERE id = ?', [query.id])
    return { ok: true }
  }
})