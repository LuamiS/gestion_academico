<script setup>
const { data: asistencias, refresh } = await useFetch('/api/asistencia')
const { data: estudiantes } = await useFetch('/api/estudiantes')
const { data: cursos } = await useFetch('/api/cursos')

const hoy = new Date().toISOString().split('T')[0]
const form = ref({ estudiante_id: '', curso_id: '', fecha: hoy, estado: 'Presente' })

const guardarAsistencia = async () => {
  if (!form.value.estudiante_id || !form.value.curso_id) return
  await $fetch('/api/asistencia', { method: 'POST', body: form.value })
  form.value.estudiante_id = ''
  refresh()
}

const eliminarAsistencia = async (id) => {
  if (!confirm('¿Eliminar este registro de asistencia?')) return
  await $fetch(`/api/asistencia?id=${id}`, { method: 'DELETE' })
  refresh()
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Control de Asistencia</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <form @submit.prevent="guardarAsistencia" class="form-box">
      <select v-model="form.curso_id" required>
        <option disabled value="">Seleccione Curso</option>
        <option v-for="cur in cursos" :key="cur.id" :value="cur.id">{{ cur.nombre }}</option>
      </select>

      <select v-model="form.estudiante_id" required>
        <option disabled value="">Seleccione Estudiante</option>
        <option v-for="est in estudiantes" :key="est.id" :value="est.id">
          {{ est.codigo }} - {{ est.nombre }}
        </option>
      </select>

      <input v-model="form.fecha" type="date" required />

      <select v-model="form.estado" required>
        <option value="Presente">Presente</option>
        <option value="Tardanza">Tardanza</option>
        <option value="Falta">Falta</option>
      </select>

      <button type="submit" class="btn-success">Registrar Asistencia</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Curso</th>
          <th>Código</th>
          <th>Estudiante</th>
          <th>Estado</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in asistencias" :key="a.id">
          <td>{{ String(a.fecha).split('T')[0] }}</td>
          <td>{{ a.curso_nombre }}</td>
          <td>{{ a.estudiante_codigo }}</td>
          <td>{{ a.estudiante_nombre }}</td>
          <td>
            <span :class="`badge-${a.estado.toLowerCase()}`">{{ a.estado }}</span>
          </td>
          <td><button @click="eliminarAsistencia(a.id)" class="btn-del">Eliminar</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1050px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.form-box { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 2rem; background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
input, select { flex: 1; min-width: 160px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
button { padding: 8px 16px; color: white; border: none; border-radius: 4px; cursor: pointer; }
.btn-success { background: #16a34a; }
.btn-del { background: #dc2626; padding: 5px 10px; }
.badge-presente { background: #dcfce7; color: #166534; padding: 3px 10px; border-radius: 12px; font-weight: 600; font-size: 0.85rem; }
.badge-tardanza { background: #fef3c7; color: #92400e; padding: 3px 10px; border-radius: 12px; font-weight: 600; font-size: 0.85rem; }
.badge-falta { background: #fee2e2; color: #991b1b; padding: 3px 10px; border-radius: 12px; font-weight: 600; font-size: 0.85rem; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; }
</style>