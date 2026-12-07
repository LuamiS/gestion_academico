export default defineEventHandler(async () => {
  const [[est]] = await pool.query('SELECT COUNT(*) AS total FROM estudiantes')
  const [[doc]] = await pool.query('SELECT COUNT(*) AS total FROM docentes')
  const [[car]] = await pool.query('SELECT COUNT(*) AS total FROM carreras')
  const [[cur]] = await pool.query('SELECT COUNT(*) AS total FROM cursos')

  return {
    estudiantes: est.total,
    docentes: doc.total,
    carreras: car.total,
    cursos: cur.total
  }
})