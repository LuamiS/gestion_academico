export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const [rows] = await pool.query('SELECT * FROM carreras ORDER BY id DESC')
    return rows
  }

  if (method === 'POST') {
    const body = await readBody(event)
    const [result]: any = await pool.query(
      'INSERT INTO carreras (codigo, nombre, duracion) VALUES (?, ?, ?)',
      [body.codigo, body.nombre, body.duracion]
    )
    return { id: result.insertId, ...body }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    await pool.query('DELETE FROM carreras WHERE id = ?', [query.id])
    return { ok: true }
  }
})