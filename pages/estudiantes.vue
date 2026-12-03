<script setup>
const { data: estudiantes, refresh } = await useFetch('/api/estudiantes')
const { data: carreras } = await useFetch('/api/carreras')

const form = ref({ id: null, codigo: '', nombre: '', carrera: '' })
const editando = ref(false)

const guardarEstudiante = async () => {
  if (!form.value.codigo || !form.value.nombre || !form.value.carrera) return

  if (editando.value) {
    await $fetch('/api/estudiantes', {
      method: 'PUT',
      body: form.value
    })
  } else {
    await $fetch('/api/estudiantes', {
      method: 'POST',
      body: form.value
    })
  }

  cancelarEdicion()
  refresh()
}

const editarEstudiante = (est) => {
  form.value = {
    id: est.id,
    codigo: est.codigo,
    nombre: est.nombre,
    carrera: est.carrera || ''
  }
  editando.value = true
}

const eliminarEstudiante = async (id) => {
  if (!confirm('¿Seguro que deseas eliminar este estudiante?')) return
  await $fetch(`/api/estudiantes?id=${id}`, { method: 'DELETE' })
  refresh()
}

const cancelarEdicion = () => {
  form.value = { id: null, codigo: '', nombre: '', carrera: '' }
  editando.value = false
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Gestión de Estudiantes</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <form @submit.prevent="guardarEstudiante" class="form-box">
      <input v-model="form.codigo" placeholder="Código (Ej. 2026003)" required />
      <input v-model="form.nombre" placeholder="Nombre completo" required />

      <select v-model="form.carrera" required>
        <option disabled value="">Seleccione Carrera Profesional</option>
        <option v-for="car in carreras" :key="car.id" :value="car.nombre">
          {{ car.nombre }}
        </option>
      </select>

      <button type="submit" :class="editando ? 'btn-warn' : 'btn-success'">
        {{ editando ? 'Actualizar' : 'Registrar' }}
      </button>
      <button v-if="editando" type="button" @click="cancelarEdicion" class="btn-cancel">Cancelar</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Código</th>
          <th>Nombre</th>
          <th>Carrera</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="est in estudiantes" :key="est.id">
          <td>{{ est.codigo }}</td>
          <td>{{ est.nombre }}</td>
          <td>{{ est.carrera }}</td>
          <td class="actions">
            <button @click="editarEstudiante(est)" class="btn-edit">Editar</button>
            <button @click="eliminarEstudiante(est.id)" class="btn-del">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1000px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.form-box { display: flex; gap: 10px; margin-bottom: 2rem; background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
input, select { flex: 1; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
button { padding: 8px 14px; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: 500; }
.btn-success { background: #16a34a; }
.btn-warn { background: #d97706; }
.btn-cancel { background: #64748b; }
.btn-edit { background: #2563eb; margin-right: 6px; padding: 5px 10px; }
.btn-del { background: #dc2626; padding: 5px 10px; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; font-weight: 600; }
</style>