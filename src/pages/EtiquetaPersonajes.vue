<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { personajes } from '../personajes/personajes'
import TarjetaPersonaje from '../components/TarjetaPersonajes.vue'

const route = useRoute()
const router = useRouter()

const tipo = computed(() => route.params.tipo as 'genero' | 'origen' | 'idioma' | 'edad')
const valor = computed(() => route.params.valor as string)

const filtrados = computed(() =>
  personajes.filter((p) => {
    const campo = p.etiquetas[tipo.value]
    // idioma puede ser un array ("Hawaiano, Japonés, Árabe")
    if (Array.isArray(campo)) return campo.includes(valor.value)
    return String(campo) === valor.value
  })
)
</script>

<template>
  <main class="etiqueta">
    <button class="volver" @click="router.push('/')">inicio</button>
    <h1 class="titulo">{{ valor }}</h1>
    <p class="cuenta">{{ filtrados.length }} personajes</p>
    <div class="rejilla">
      <TarjetaPersonaje v-for="p in filtrados" :key="p.nombre" :personaje="p" />
    </div>
  </main>
</template>

<style scoped>
.etiqueta { min-height: 100vh; background: #f5d97a; padding: 2rem; }
.titulo { background: #fff; color: #0b2a5b; display: inline-block; padding: 0.2em 0.6em; margin: 0 0 0.3rem; }
.cuenta { color: #0b2a5b; margin: 0 0 2rem; }
.rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.5rem; }
.volver { background: #0b2a5b; color: #fff; border: none; padding: 0.4em 1em; cursor: pointer; margin-bottom: 1.5rem; }
</style>
