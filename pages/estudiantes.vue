<script setup>
const { data: estudiantes, refresh } = await useFetch('/api/estudiantes')
const nuevo = ref({ codigo: '', nombre: '' })

const guardarEstudiante = async () => {
  if (!nuevo.value.codigo || !nuevo.value.nombre) return

  await $fetch('/api/estudiantes', {
    method: 'POST',
    body: nuevo.value
  })

  nuevo.value = { codigo: '', nombre: '' }
  refresh()
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Gestión de Estudiantes</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <form @submit.prevent="guardarEstudiante" class="form-box">
      <input v-model="nuevo.codigo" placeholder="Código (Ej. 2026003)" required />
      <input v-model="nuevo.nombre" placeholder="Nombre completo" required />
      <button type="submit">Registrar</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Código</th>
          <th>Nombre</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="est in estudiantes" :key="est.id">
          <td>{{ est.codigo }}</td>
          <td>{{ est.nombre }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 900px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.form-box { display: flex; gap: 10px; margin-bottom: 2rem; background: white; padding: 1rem; border-radius: 8px; }
input { flex: 1; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
button { padding: 8px 16px; background: #16a34a; color: white; border: none; border-radius: 4px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background: white; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
</style>