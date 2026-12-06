export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  await pool.query(
    'UPDATE estudiantes SET codigo = ?, nombre = ?, carrera = ? WHERE id = ?',
    [body.codigo, body.nombre, body.carrera, body.id]
  )
  return body
})