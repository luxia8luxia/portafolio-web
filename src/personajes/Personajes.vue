<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { personajes } from './personajes'
import Cabecera from '../components/Cabecera.vue'
import TarjetaPersonaje from '../components/TarjetaPersonajes.vue'

const route = useRoute()

const filtrados = computed(() => {
  const genero = route.query.genero as string | undefined
  const origen = route.query.origen as string | undefined
  const idioma = route.query.idioma as string | undefined
  const edad = route.query.edad as string | undefined

  return personajes.filter(p => {
    if (genero && !p.etiquetas.genero.split(',').map(s => s.trim()).includes(genero)) return false
    if (origen && !p.etiquetas.origen.split(',').map(s => s.trim()).includes(origen)) return false
    if (idioma && !p.etiquetas.idioma.split(',').map(s => s.trim()).includes(idioma)) return false
   if (edad) {
  const [min, max] = edad.split('-').map(s => Number(s.trim()))
  const anios = parseInt(p.etiquetas.edad, 10)
  if (Number.isNaN(anios) || anios < min || anios > max) return false
}
    return true
  })
})
</script>

<template>
  <Cabecera />
  <main class="personajes">
    <h1 class="titulo">personajes</h1>

    <p v-if="filtrados.length === 0" class="vacio">no hay personajes con ese filtro</p>

    <div class="rejilla">
      <TarjetaPersonaje
        v-for="p in filtrados"
        :key="p.nombre"
        :personaje="p"
      />
    </div>
  </main>
</template>

<style scoped>
.personajes {
  background: #f5d76e;
  min-height: 100vh;
  padding-bottom: 4rem;
}

.titulo {
  display: block;
  width: fit-content;
  margin: -1.5rem auto 2.5rem;
  padding: 0.2rem 2.5rem;
  background: #fff;
  color: #1b2a6b;
  font-size: 3.5rem;
  font-weight: 800;
  text-transform: lowercase;
  position: relative;
  z-index: 1;
}

.vacio {
  text-align: center;
  color: #1b2a6b;
  font-weight: 700;
}

.rejilla {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem 1.5rem;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

@media (max-width: 800px) {
  .rejilla {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
