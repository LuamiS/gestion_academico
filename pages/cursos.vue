<script setup>
const { data: carreras, refresh: refreshCarreras } = await useFetch('/api/carreras')
const { data: cursos, refresh: refreshCursos } = await useFetch('/api/cursos')
const { data: docentes } = await useFetch('/api/docentes')

const nuevaCarrera = ref({ codigo: '', nombre: '', duracion: '6 Ciclos' })
const nuevoCurso = ref({ codigo: '', nombre: '', ciclo: 'VI', carrera_id: '', docente_id: '' })

const guardarCarrera = async () => {
  if (!nuevaCarrera.value.codigo || !nuevaCarrera.value.nombre) return
  await $fetch('/api/carreras', { method: 'POST', body: nuevaCarrera.value })
  nuevaCarrera.value = { codigo: '', nombre: '', duracion: '6 Ciclos' }
  refreshCarreras()
}

const eliminarCarrera = async (id) => {
  if (!confirm('¿Eliminar esta carrera y sus cursos asociados?')) return
  await $fetch(`/api/carreras?id=${id}`, { method: 'DELETE' })
  refreshCarreras()
  refreshCursos()
}

const guardarCurso = async () => {
  if (!nuevoCurso.value.codigo || !nuevoCurso.value.nombre || !nuevoCurso.value.carrera_id || !nuevoCurso.value.docente_id) return
  await $fetch('/api/cursos', { method: 'POST', body: nuevoCurso.value })
  nuevoCurso.value = { codigo: '', nombre: '', ciclo: 'VI', carrera_id: '', docente_id: '' }
  refreshCursos()
}

const eliminarCurso = async (id) => {
  if (!confirm('¿Eliminar curso?')) return
  await $fetch(`/api/cursos?id=${id}`, { method: 'DELETE' })
  refreshCursos()
}
</script>

<template>
  <div class="container">
    <div class="header">
      <h1>Gestión de Carreras Profesionales y Cursos</h1>
      <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
    </div>

    <!-- SECCIÓN 1: CARRERAS -->
    <section class="card-section">
      <h2>1. Carreras Profesionales</h2>
      <form @submit.prevent="guardarCarrera" class="form-box">
        <input v-model="nuevaCarrera.codigo" placeholder="Código (Ej. DPW)" required />
        <input v-model="nuevaCarrera.nombre" placeholder="Nombre de la carrera" required />
        <input v-model="nuevaCarrera.duracion" placeholder="Duración (Ej. 6 Ciclos)" required />
        <button type="submit" class="btn-success">Agregar Carrera</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Carrera</th>
            <th>Duración</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="car in carreras" :key="car.id">
            <td>{{ car.codigo }}</td>
            <td>{{ car.nombre }}</td>
            <td>{{ car.duracion }}</td>
            <td><button @click="eliminarCarrera(car.id)" class="btn-del">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- SECCIÓN 2: CURSOS -->
    <section class="card-section">
      <h2>2. Cursos por Carrera</h2>
      <form @submit.prevent="guardarCurso" class="form-box">
        <input v-model="nuevoCurso.codigo" placeholder="Cód. Curso (Ej. FW-601)" required />
        <input v-model="nuevoCurso.nombre" placeholder="Nombre del curso" required />
        <select v-model="nuevoCurso.ciclo" required>
          <option value="I">Ciclo I</option>
          <option value="II">Ciclo II</option>
          <option value="III">Ciclo III</option>
          <option value="IV">Ciclo IV</option>
          <option value="V">Ciclo V</option>
          <option value="VI">Ciclo VI</option>
        </select>
        <select v-model="nuevoCurso.carrera_id" required>
          <option disabled value="">Seleccione Carrera</option>
          <option v-for="car in carreras" :key="car.id" :value="car.id">{{ car.nombre }}</option>
        </select>
        <select v-model="nuevoCurso.docente_id" required>
          <option disabled value="">Seleccione Docente</option>
          <option v-for="doc in docentes" :key="doc.id" :value="doc.id">{{ doc.nombre }}</option>
        </select>
        <button type="submit" class="btn-success">Agregar Curso</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Curso</th>
            <th>Ciclo</th>
            <th>Carrera</th>
            <th>Docente</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="cur in cursos" :key="cur.id">
            <td>{{ cur.codigo }}</td>
            <td>{{ cur.nombre }}</td>
            <td>{{ cur.ciclo }}</td>
            <td>{{ cur.carrera_nombre }}</td>
            <td>{{ cur.docente_nombre }}</td>
            <td><button @click="eliminarCurso(cur.id)" class="btn-del">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1100px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.card-section { background: #f8fafc; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem; border: 1px solid #e2e8f0; }
.card-section h2 { margin-top: 0; font-size: 1.2rem; color: #1e293b; }
.form-box { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 1.2rem; background: white; padding: 1rem; border-radius: 8px; }
input, select { flex: 1; min-width: 140px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px; }
button { padding: 8px 14px; color: white; border: none; border-radius: 4px; cursor: pointer; }
.btn-success { background: #16a34a; }
.btn-del { background: #dc2626; padding: 5px 10px; }
table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; }
th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f1f5f9; }
</style>