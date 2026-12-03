<script setup>
const { data: notas, refresh } = await useFetch('/api/notas')
const { data: estudiantes } = await useFetch('/api/estudiantes')
const { data: cursos } = await useFetch('/api/cursos')

const form = ref({ estudiante_id: '', curso_id: '', nota1: 0, nota2: 0, examen_final: 0 })

const promedioVistaPrevia = computed(() => {
  return ((Number(form.value.nota1) + Number(form.value.nota2) + Number(form.value.examen_final)) / 3).toFixed(2)
})

const guardarNota = async () => {
  if (!form.value.estudiante_id || !form.value.curso_id) return
  await $fetch('/api/notas', { method: 'POST', body: form.value })
  form.value = { estudiante_id: '', curso_id: '', nota1: 0, nota2: 0, examen_final: 0 }
  refresh()
}

const eliminarNota = async (id) => {
  if (!confirm('¿Eliminar registro de calificación?')) return
  await $fetch(`/api/notas?id=${id}`, { method: 'DELETE' })
  refresh()
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Registro de Calificaciones</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <form @submit.prevent="guardarNota" class="form-box">
      <select v-model="form.estudiante_id" required>
        <option disabled value="">Seleccione Estudiante</option>
        <option v-for="est in estudiantes" :key="est.id" :value="est.id">
          {{ est.codigo }} - {{ est.nombre }}
        </option>
      </select>

      <select v-model="form.curso_id" required>
        <option disabled value="">Seleccione Curso</option>
        <option v-for="cur in cursos" :key="cur.id" :value="cur.id">
          {{ cur.nombre }}
        </option>
      </select>

      <div class="nota-field">
        <label>Nota 1</label>
        <input v-model.number="form.nota1" type="number" min="0" max="20" step="0.5" required />
      </div>

      <div class="nota-field">
        <label>Nota 2</label>
        <input v-model.number="form.nota2" type="number" min="0" max="20" step="0.5" required />
      </div>

      <div class="nota-field">
        <label>Ex. Final</label>
        <input v-model.number="form.examen_final" type="number" min="0" max="20" step="0.5" required />
      </div>

      <div class="nota-field">
        <label>Promedio</label>
        <input :value="promedioVistaPrevia" disabled class="input-disabled" />
      </div>

      <button type="submit" class="btn-success">Registrar Nota</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Código</th>
          <th>Estudiante</th>
          <th>Curso</th>
          <th>Nota 1</th>
          <th>Nota 2</th>
          <th>Ex. Final</th>
          <th>Promedio</th>
          <th>Estado</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="n in notas" :key="n.id">
          <td>{{ n.estudiante_codigo }}</td>
          <td>{{ n.estudiante_nombre }}</td>
          <td>{{ n.curso_nombre }}</td>
          <td>{{ n.nota1 }}</td>
          <td>{{ n.nota2 }}</td>
          <td>{{ n.examen_final }}</td>
          <td><strong>{{ n.promedio }}</strong></td>
          <td>
            <span :class="Number(n.promedio) >= 13 ? 'badge-ok' : 'badge-bad'">
              {{ Number(n.promedio) >= 13 ? 'Aprobado' : 'Desaprobado' }}
            </span>
          </td>
          <td><button @click="eliminarNota(n.id)" class="btn-del">Eliminar</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1150px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.form-box { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; margin-bottom: 2rem; background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
select, input { padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
select { flex: 1; min-width: 180px; }
.nota-field { display: flex; flex-direction: column; width: 85px; }
.nota-field label { font-size: 0.75rem; color: #475569; margin-bottom: 4px; font-weight: 600; }
.input-disabled { background: #f1f5f9; font-weight: bold; color: #0f172a; }
button { padding: 9px 16px; color: white; border: none; border-radius: 4px; cursor: pointer; }
.btn-success { background: #16a34a; }
.btn-del { background: #dc2626; padding: 5px 10px; }
.badge-ok { background: #dcfce7; color: #166534; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; }
.badge-bad { background: #fee2e2; color: #991b1b; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 11px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; }
</style>