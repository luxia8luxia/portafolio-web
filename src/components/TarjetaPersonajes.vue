<script setup lang="ts">
import type { Personaje } from '../personajes/personajes'

defineProps<{ personaje: Personaje }>()
</script>

<template>
  <RouterLink :to="`/personajes/${personaje.nombre}`" class="tarjeta">
    <div class="marco">
      <img :src="personaje.imagen" :alt="personaje.nombre" />
    </div>
    <p class="nombre">{{ personaje.nombre }}</p>
  </RouterLink>
</template>

<style scoped>
.tarjeta {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
}

.marco {
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.marco img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nombre {
  margin: 0.6rem 0 0;
  color: #1b2a6b;
  font-weight: 700;
  font-size: 1.05rem;
  text-align: center;
}
</style>