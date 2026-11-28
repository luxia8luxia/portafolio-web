<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <main class="inicio">
    <div class="tira-caras">
      <div class="bloque">
        <h1 class="titulo">¡bienvenida!</h1>
        <button class="boton" @click="router.push('/categorias')">buscar por categoría</button>
        <span class="o">o</span>
        <button class="boton" @click="router.push('/personajes')">ver todas las personajes</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.inicio {
  min-height: 100vh;
  background: #f5d97a;
  display: flex;
  align-items: center;  
  justify-content: center;
}

.tira-caras {
  position: relative;
  width: 100%;
  height: 60vh;       
  background: url('/img/tira-caras.png') center / cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bloque {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}

.titulo {
  background: #fff;
  color: #0b2a5b;
  font-size: 4rem;
  font-weight: 800;
  padding: 0.15em 0.5em;
  margin: 0;
  line-height: 1.1;
}

.boton {
  background: #0b2a5b;
  color: #fff;
  font-size: 1.6rem;
  font-weight: 700;
  padding: 0.35em 1.2em;
  border: none;
  cursor: pointer;
}

.o {
  background: #fff;
  color: #0b2a5b;
  font-weight: bold;
  padding: 0.1em 0.7em;
}
</style>
