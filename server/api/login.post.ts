export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const [rows]: any = await pool.query(
    'SELECT id, username, rol FROM usuarios WHERE username = ? AND password = ?',
    [body.username, body.password]
  )
  if (rows.length > 0) {
    return { ok: true, usuario: rows[0] }
  }
  throw createError({ statusCode: 401, statusMessage: 'Credenciales incorrectas' })
})