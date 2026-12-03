export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  await pool.query(
    'UPDATE estudiantes SET codigo = ?, nombre = ? WHERE id = ?',
    [body.codigo, body.nombre, body.id]
  )
  return body
})