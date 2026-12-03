export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const [result]: any = await pool.query(
    'INSERT INTO estudiantes (codigo, nombre, carrera) VALUES (?, ?, ?)',
    [body.codigo, body.nombre, body.carrera]
  )
  return { id: result.insertId, ...body }
})