<script setup lang="ts">
import { personajes } from '../personajes/personajes'
import Cabecera from '../components/Cabecera.vue'

const unicos = (campo: 'genero' | 'origen' | 'idioma') =>
  [...new Set(personajes.flatMap(p => p.etiquetas[campo].split(',').map(s => s.trim())))].sort()

const generos = unicos('genero')
const origenes = unicos('origen')
const idiomas = unicos('idioma')
const edades = ['0 - 10', '11 - 20', '21 - 30', '31 - 40', '41 - 50', '51 - 60']


const enlace = (campo: string, valor: string) =>
  `/personajes?${campo}=${encodeURIComponent(valor)}`
</script>

<template>
  <Cabecera />
  <main class="categorias">
    <h1 class="titulo">categorías</h1>

    <div class="rejilla">
      <section class="bloque">
        <h2 class="etiqueta">género</h2>
        <ul class="lista">
          <li v-for="g in generos" :key="g">
            <RouterLink :to="enlace('genero', g)">{{ g }}</RouterLink>
          </li>
        </ul>
      </section>

      <section class="bloque">
        <h2 class="etiqueta">idioma</h2>
        <ul class="lista">
          <li v-for="i in idiomas" :key="i">
            <RouterLink :to="enlace('idioma', i)">{{ i }}</RouterLink>
          </li>
        </ul>
      </section>

      <section class="bloque">
        <h2 class="etiqueta">origen</h2>
        <ul class="lista">
          <li v-for="o in origenes" :key="o">
            <RouterLink :to="enlace('origen', o)">{{ o }}</RouterLink>
          </li>
        </ul>
      </section>

      <section class="bloque">
        <h2 class="etiqueta">edad</h2>
        <ul class="lista">
          <li v-for="e in edades" :key="e">
            <RouterLink :to="enlace('edad', e)">{{ e }}</RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.categorias {
  background: #f5d76e;
  min-height: 100vh;
  padding-bottom: 4rem;
}

.titulo {
  display: block;
  width: fit-content;
  margin: -1.5rem auto 3rem;
  padding: 0.2rem 2.5rem;
  background: #fff;
  color: #1b2a6b;
  font-size: 3.5rem;
  font-weight: 800;
  text-transform: lowercase;
  position: relative;
  z-index: 1;
}

.rejilla {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem 6rem;
  max-width: 700px;
  margin: 0 auto;
  justify-items: center;
}

.bloque {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.etiqueta {
  background: #1b2a6b;
  color: #fff;
  font-size: 1.6rem;
  font-weight: 700;
  padding: 0.15rem 1.5rem;
  margin: 0 0 0.8rem;
}

.lista {
  list-style: none;
  margin: 0;
  padding: 0;
  text-align: center;
  font-size: 1.1rem;
  line-height: 1.5;
}

.lista a {
  color: #111;
  text-decoration: none;
}

.lista a:hover {
  text-decoration: underline;
}
</style>
