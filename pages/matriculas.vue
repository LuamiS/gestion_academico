<script setup>
const { data: matriculas, refresh } = await useFetch('/api/matriculas')
const { data: estudiantes } = await useFetch('/api/estudiantes')
const { data: carreras } = await useFetch('/api/carreras')
const { data: cursos } = await useFetch('/api/cursos')

const hoy = new Date().toISOString().split('T')[0]
const carreraSeleccionada = ref('')
const form = ref({
  estudiante_id: '',
  curso_id: '',
  ciclo_academico: '2026-II',
  fecha_matricula: hoy
})
const errorMsg = ref('')

// Filtra automáticamente los cursos según la carrera elegida
const cursosFiltrados = computed(() => {
  if (!carreraSeleccionada.value) return []
  return (cursos.value || []).filter(
    (c) => Number(c.carrera_id) === Number(carreraSeleccionada.value)
  )
})

// Si el usuario cambia de carrera, limpiamos el curso anterior
watch(carreraSeleccionada, () => {
  form.value.curso_id = ''
})

const registrarMatricula = async () => {
  errorMsg.value = ''
  if (!form.value.estudiante_id || !form.value.curso_id) return

  try {
    await $fetch('/api/matriculas', { method: 'POST', body: form.value })
    form.value.estudiante_id = ''
    carreraSeleccionada.value = ''
    form.value.curso_id = ''
    refresh()
  } catch (err) {
    errorMsg.value = err?.data?.statusMessage || 'Error al registrar matrícula'
  }
}

const eliminarMatricula = async (id) => {
  if (!confirm('¿Anular esta matrícula?')) return
  await $fetch(`/api/matriculas?id=${id}`, { method: 'DELETE' })
  refresh()
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Matrícula de Estudiantes por Ciclo Académico</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <p v-if="errorMsg" class="alert-error">{{ errorMsg }}</p>

    <form @submit.prevent="registrarMatricula" class="form-box">
      <!-- 1. Estudiante -->
      <select v-model="form.estudiante_id" required>
        <option disabled value="">1. Seleccione Estudiante</option>
        <option v-for="est in estudiantes" :key="est.id" :value="est.id">
          {{ est.codigo }} - {{ est.nombre }}
        </option>
      </select>

      <!-- 2. Carrera Profesional -->
      <select v-model="carreraSeleccionada" required>
        <option disabled value="">2. Seleccione Carrera</option>
        <option v-for="car in carreras" :key="car.id" :value="car.id">
          {{ car.nombre }}
        </option>
      </select>

      <!-- 3. Cursos filtrados por la Carrera elegida -->
      <select v-model="form.curso_id" :disabled="!carreraSeleccionada" required>
        <option disabled value="">
          {{ carreraSeleccionada ? '3. Seleccione Curso de la carrera' : 'Primero elija una carrera' }}
        </option>
        <option v-for="cur in cursosFiltrados" :key="cur.id" :value="cur.id">
          {{ cur.codigo }} - {{ cur.nombre }} (Ciclo {{ cur.ciclo }})
        </option>
      </select>

      <!-- 4. Periodo -->
      <select v-model="form.ciclo_academico" required>
        <option value="2026-I">Periodo 2026-I</option>
        <option value="2026-II">Periodo 2026-II</option>
        <option value="2027-I">Periodo 2027-I</option>
      </select>

      <input v-model="form.fecha_matricula" type="date" required />
      <button type="submit" class="btn-success">Matricular</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Código</th>
          <th>Estudiante</th>
          <th>Curso</th>
          <th>Periodo</th>
          <th>Fecha</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="m in matriculas" :key="m.id">
          <td>{{ m.estudiante_codigo }}</td>
          <td>{{ m.estudiante_nombre }}</td>
          <td>{{ m.curso_nombre }}</td>
          <td><span class="badge">{{ m.ciclo_academico }}</span></td>
          <td>{{ String(m.fecha_matricula).split('T')[0] }}</td>
          <td><button @click="eliminarMatricula(m.id)" class="btn-del">Anular</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1100px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.alert-error { background: #fee2e2; color: #b91c1c; padding: 10px 14px; border-radius: 6px; margin-bottom: 1rem; }
.form-box { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 2rem; background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
input, select { flex: 1; min-width: 175px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
select:disabled { background: #f1f5f9; color: #94a3b8; cursor: not-allowed; }
button { padding: 8px 16px; color: white; border: none; border-radius: 4px; cursor: pointer; }
.btn-success { background: #16a34a; }
.btn-del { background: #dc2626; padding: 5px 10px; }
.badge { background: #dbeafe; color: #1e40af; padding: 3px 8px; border-radius: 12px; font-size: 0.85rem; font-weight: 600; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; }
</style>