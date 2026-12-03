<script setup>
const usuario = ref('')
const password = ref('')
const error = ref('')

const iniciarSesion = () => {
  // Validación básica de prueba (luego se conecta a la BD)
  if (usuario.value === 'admin' && password.value === '1234') {
    navigateTo('/dashboard')
  } else {
    error.value = 'Credenciales incorrectas (Usa: admin / 1234)'
  }
}
</script>

<template>
  <div class="login-container">
    <div class="card">
      <h2>Gestión Académica</h2>
      <p>Inicia sesión para continuar</p>
      
      <form @submit.prevent="iniciarSesion">
        <input v-model="usuario" type="text" placeholder="Usuario (admin)" required />
        <input v-model="password" type="password" placeholder="Contraseña (1234)" required />
        <button type="submit">Ingresar</button>
      </form>
      
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<style scoped>
.login-container { display: flex; justify-content: center; align-items: center; height: 100vh; background: #f0f2f5; }
.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); width: 320px; text-align: center; }
input { width: 100%; padding: 10px; margin: 8px 0; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
button { width: 100%; padding: 10px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
button:hover { background: #1d4ed8; }
.error { color: red; font-size: 0.9rem; margin-top: 10px; }
</style>