// server/utils/db.ts
export const db = {
  estudiantes: [
    { id: 1, codigo: '2026001', nombre: 'Ana García Mendoza', carrera: 'Diseño y Programación Web' },
    { id: 2, codigo: '2026002', nombre: 'Carlos Quispe Huamán', carrera: 'Diseño y Programación Web' }
  ],
  docentes: [
    { id: 1, dni: '45891234', nombre: 'Ing. Benjamín Ramos', especialidad: 'Desarrollo Web', correo: 'bramos@instituto.edu.pe' },
    { id: 2, dni: '41239876', nombre: 'Lic. María Torres', especialidad: 'Base de Datos', correo: 'mtorres@instituto.edu.pe' }
  ],
  carreras: [
    { id: 1, codigo: 'DPW', nombre: 'Diseño y Programación Web', duracion: '6 Ciclos' },
    { id: 2, codigo: 'ASI', nombre: 'Administración de Sistemas', duracion: '6 Ciclos' }
  ],
  cursos: [
    { id: 1, codigo: 'FW-601', nombre: 'Framework del Lado del Cliente', ciclo: 'VI', carreraId: 1, docenteId: 1 },
    { id: 2, codigo: 'BD-401', nombre: 'Administración de Base de Datos', ciclo: 'IV', carreraId: 1, docenteId: 2 }
  ],
  matriculas: [
    { id: 1, estudianteId: 1, cursoId: 1, ciclo: '2026-II', fecha: '2026-08-15' }
  ],
  calificaciones: [
    { id: 1, estudianteId: 1, cursoId: 1, nota1: 16, nota2: 18, examenFinal: 17, promedio: 17 }
  ],
  asistencias: [
    { id: 1, estudianteId: 1, cursoId: 1, fecha: '2026-12-03', estado: 'Presente' }
  ]
}