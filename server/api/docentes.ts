// server/api/docentes.ts
export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query('SELECT * FROM docentes ORDER BY id DESC')
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const [result]: any = await pool.query(
      'INSERT INTO docentes (dni, nombre, especialidad, correo) VALUES (?, ?, ?, ?)',
      [body.dni, body.nombre, body.especialidad, body.correo]
    )
    return { id: result.insertId, ...body }
  }

  if (method === 'PUT') {
    const body = await readBody(event)
    await pool.query(
      'UPDATE docentes SET dni = ?, nombre = ?, especialidad = ?, correo = ? WHERE id = ?',
      [body.dni, body.nombre, body.especialidad, body.correo, body.id]
    )
    return body
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM docentes WHERE id = ?', [query.id])
    return { ok: true }
  }
})