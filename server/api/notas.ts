export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query(`
      SELECT ca.*, e.codigo AS estudiante_codigo, e.nombre AS estudiante_nombre, c.nombre AS curso_nombre
      FROM calificaciones ca
      JOIN estudiantes e ON ca.estudiante_id = e.id
      JOIN cursos c ON ca.curso_id = c.id
      ORDER BY ca.id DESC
    `)
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const promedio = ((Number(body.nota1) + Number(body.nota2) + Number(body.examen_final)) / 3).toFixed(2)

    const [result]: any = await pool.query(
      'INSERT INTO calificaciones (estudiante_id, curso_id, nota1, nota2, examen_final, promedio) VALUES (?, ?, ?, ?, ?, ?)',
      [body.estudiante_id, body.curso_id, body.nota1, body.nota2, body.examen_final, promedio]
    )
    return { id: result.insertId, ...body, promedio }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM calificaciones WHERE id = ?', [query.id])
    return { ok: true }
  }
})