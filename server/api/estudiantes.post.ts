export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const [result]: any = await pool.query(
    'INSERT INTO estudiantes (codigo, nombre) VALUES (?, ?)',
    [body.codigo, body.nombre]
  )
  return { id: result.insertId, ...body }
})