export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  await pool.query('DELETE FROM estudiantes WHERE id = ?', [query.id])
  return { ok: true }
})