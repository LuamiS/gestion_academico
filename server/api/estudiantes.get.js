export default defineEventHandler(async () => {
  const [rows] = await pool.query('SELECT * FROM estudiantes ORDER BY id DESC')
  return rows
})