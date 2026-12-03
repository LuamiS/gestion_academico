<script setup>
const { data } = await useFetch('/api/reportes')
const filtroCurso = ref('')

const listaFiltrada = computed(() => {
  const lista = data.value?.rendimiento || []
  if (!filtroCurso.value) return lista
  return lista.filter(r => r.curso.toLowerCase().includes(filtroCurso.value.toLowerCase()))
})

const imprimirReporte = () => {
  window.print()
}
</script>

<template>
  <div class="container">
    <div class="header no-print">
      <h1>Reportes de Rendimiento Académico</h1>
      <div class="header-actions">
        <button @click="imprimirReporte" class="btn-print">🖨️ Imprimir / PDF</button>
        <NuxtLink to="/dashboard" class="btn-back">← Volver al Panel</NuxtLink>
      </div>
    </div>

    <div class="filter-bar no-print">
      <input v-model="filtroCurso" placeholder="Filtrar por nombre de curso..." />
    </div>

    <div class="report-sheet">
      <h2>Reporte Consolidado de Notas y Asistencia</h2>
      <p class="subtitle">Fecha de emisión: {{ new Date().toLocaleDateString() }}</p>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Estudiante</th>
            <th>Curso</th>
            <th>Promedio Final</th>
            <th>Asistencias</th>
            <th>Faltas</th>
            <th>Condición</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in listaFiltrada" :key="index">
            <td>{{ item.codigo }}</td>
            <td>{{ item.estudiante }}</td>
            <td>{{ item.curso }}</td>
            <td><strong>{{ item.promedio }}</strong></td>
            <td>{{ item.asistencias }}</td>
            <td>{{ item.faltas }}</td>
            <td>
              <span :class="Number(item.promedio) >= 13 ? 'badge-ok' : 'badge-bad'">
                {{ Number(item.promedio) >= 13 ? 'APROBADO' : 'DESAPROBADO' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.container { padding: 2rem; max-width: 1100px; margin: auto; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.header-actions { display: flex; gap: 15px; align-items: center; }
.btn-back { text-decoration: none; color: #2563eb; font-weight: bold; }
.btn-print { background: #0f172a; color: white; border: none; padding: 8px 14px; border-radius: 4px; cursor: pointer; }
.filter-bar { margin-bottom: 1rem; }
.filter-bar input { width: 100%; max-width: 350px; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 4px; }
.report-sheet { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.report-sheet h2 { margin: 0 0 4px; font-size: 1.25rem; }
.subtitle { color: #64748b; font-size: 0.9rem; margin-bottom: 1.5rem; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; }
.badge-ok { background: #dcfce7; color: #166534; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 700; }
.badge-bad { background: #fee2e2; color: #991b1b; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 700; }
@media print {
  .no-print { display: none; }
  .report-sheet { box-shadow: none; padding: 0; }
}
</style>