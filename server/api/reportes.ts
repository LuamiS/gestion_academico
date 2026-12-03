export default defineEventHandler(async () => {
  const [[{ totalEstudiantes }]]: any = await pool.query('SELECT COUNT(*) AS totalEstudiantes FROM estudiantes')
  const [[{ totalDocentes }]]: any = await pool.query('SELECT COUNT(*) AS totalDocentes FROM docentes')
  const [[{ totalCarreras }]]: any = await pool.query('SELECT COUNT(*) AS totalCarreras FROM carreras')
  const [[{ totalCursos }]]: any = await pool.query('SELECT COUNT(*) AS totalCursos FROM cursos')

  const [rendimiento]: any = await pool.query(`
    SELECT 
      e.codigo,
      e.nombre AS estudiante,
      c.nombre AS curso,
      ca.promedio,
      (SELECT COUNT(*) FROM asistencias a WHERE a.estudiante_id = e.id AND a.curso_id = c.id AND a.estado = 'Presente') AS asistencias,
      (SELECT COUNT(*) FROM asistencias a WHERE a.estudiante_id = e.id AND a.curso_id = c.id AND a.estado = 'Falta') AS faltas
    FROM calificaciones ca
    JOIN estudiantes e ON ca.estudiante_id = e.id
    JOIN cursos c ON ca.curso_id = c.id
    ORDER BY ca.promedio DESC
  `)

  return {
    resumen: { totalEstudiantes, totalDocentes, totalCarreras, totalCursos },
    rendimiento
  }
})