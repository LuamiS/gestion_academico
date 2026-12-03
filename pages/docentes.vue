<script setup>
const { data: docentes, refresh } = await useFetch('/api/docentes')
const form = ref({ id: null, dni: '', nombre: '', especialidad: '', correo: '' })
const editando = ref(false)

const guardarDocente = async () => {
  if (!form.value.dni || !form.value.nombre) return

  await $fetch('/api/docentes', {
    method: editando.value ? 'PUT' : 'POST',
    body: form.value
  })

  cancelar()
  refresh()
}

const editar = (doc) => {
  form.value = { ...doc }
  editando.value = true
}

const eliminar = async (id) => {
  if (!confirm('¿Eliminar docente?')) return
  await $fetch(`/api/docentes?id=${id}`, { method: 'DELETE' })
  refresh()
}

const cancelar = () => {
  form.value = { id: null, dni: '', nombre: '', especialidad: '', correo: '' }
  editando.value = false
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Registro y Administración de Docentes</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <form @submit.prevent="guardarDocente" class="form-box">
      <input v-model="form.dni" placeholder="DNI" maxlength="8" required />
      <input v-model="form.nombre" placeholder="Nombre del docente" required />
      <input v-model="form.especialidad" placeholder="Especialidad" required />
      <input v-model="form.correo" type="email" placeholder="Correo institucional" required />
      <button type="submit" :class="editando ? 'btn-warn' : 'btn-success'">
        {{ editando ? 'Actualizar' : 'Registrar' }}
      </button>
      <button v-if="editando" type="button" @click="cancelar" class="btn-cancel">Cancelar</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>DNI</th>
          <th>Docente</th>
          <th>Especialidad</th>
          <th>Correo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="doc in docentes" :key="doc.id">
          <td>{{ doc.dni }}</td>
          <td>{{ doc.nombre }}</td>
          <td>{{ doc.especialidad }}</td>
          <td>{{ doc.correo }}</td>
          <td>
            <button @click="editar(doc)" class="btn-edit">Editar</button>
            <button @click="eliminar(doc.id)" class="btn-del">Eliminar</button>
          </td>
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
input { flex: 1; min-width: 160px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
button { padding: 8px 14px; color: white; border: none; border-radius: 4px; cursor: pointer; }
.btn-success { background: #16a34a; }
.btn-warn { background: #d97706; }
.btn-cancel { background: #64748b; }
.btn-edit { background: #2563eb; margin-right: 6px; padding: 5px 10px; }
.btn-del { background: #dc2626; padding: 5px 10px; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; }
</style>