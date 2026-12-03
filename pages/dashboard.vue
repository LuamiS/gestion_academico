<script setup>
// Datos simulados para las estadísticas iniciales
const estadisticas = ref([
  { titulo: 'Estudiantes Matriculados', cantidad: 450, color: '#2563eb' },
  { titulo: 'Docentes Activos', cantidad: 32, color: '#16a34a' },
  { titulo: 'Carreras Profesionales', cantidad: 6, color: '#9333ea' },
  { titulo: 'Cursos en Ciclo Actual', cantidad: 48, color: '#ea580c' }
])
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <h3>Sistema Académico</h3>
      <nav>
        <NuxtLink to="/dashboard">📊 Panel Principal</NuxtLink>
        <NuxtLink to="/estudiantes">🎓 Estudiantes</NuxtLink>
        <NuxtLink to="/docentes">👨‍🏫 Docentes</NuxtLink>
        <NuxtLink to="/cursos">📚 Carreras y Cursos</NuxtLink>
        <NuxtLink to="/matriculas">📝 Matrículas</NuxtLink>
        <NuxtLink to="/notas">💯 Calificaciones</NuxtLink>
        <NuxtLink to="/asistencia">✅ Asistencia</NuxtLink>
        <NuxtLink to="/reportes">📈 Reportes</NuxtLink>
        <NuxtLink to="/" class="logout">Cerrar Sesión</NuxtLink>
      </nav>
    </aside>

    <main class="content">
      <h1>Panel Administrativo</h1>
      <div class="grid">
        <div v-for="item in estadisticas" :key="item.titulo" class="stat-card" :style="{ borderTop: `4px solid ${item.color}` }">
          <h4>{{ item.titulo }}</h4>
          <p class="number">{{ item.cantidad }}</p>
        </div>
      </div>
    </main>
  </div> 
</template>

<style scoped>
.layout { display: flex; min-height: 100vh; }
.content{color: #cbd5e1;}
.sidebar { width: 240px; background: #1e293b; color: white; padding: 1.5rem; }
.sidebar nav { display: flex; flex-direction: column; gap: 10px; margin-top: 2rem; }
.sidebar a { color: #cbd5e1; text-decoration: none; padding: 8px 12px; border-radius: 4px; }
.sidebar a:hover, .router-link-active { background: #334155; color: white; }
.logout { margin-top: 2rem; color: #f87171 !important; }
.content { flex: 1; padding: 2rem; background: #f8fafc; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 1.5rem; }
.stat-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.number { font-size: 2rem; font-weight: bold; margin: 10px 0 0; color: #0f172a; }
</style>