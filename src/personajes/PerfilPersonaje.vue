<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { personajes } from './personajes'
import Cabecera from '../components/Cabecera.vue'

const route = useRoute()


const personaje = computed(() =>
  personajes.find(p => p.nombre === route.params.nombre)
)
</script>

<template>
  <Cabecera />

<div v-if="personaje" class="perfil">
  <div class="columna-foto">
    <div class="foto">
      <img :src="personaje.imagen" :alt="personaje.nombre" />
    </div>
    <h1 class="nombre">{{ personaje.nombre }}</h1>
  </div>

  <div class="datos">
    <div class="etiquetas">
      <RouterLink class="caja" :to="`/etiqueta/genero/${encodeURIComponent(personaje.etiquetas.genero)}`">
        {{ personaje.etiquetas.genero }}
      </RouterLink>
      <RouterLink class="caja" :to="`/etiqueta/origen/${encodeURIComponent(personaje.etiquetas.origen)}`">
        {{ personaje.etiquetas.origen }}
      </RouterLink>
      <RouterLink class="caja" :to="`/etiqueta/idioma/${encodeURIComponent(personaje.etiquetas.idioma)}`">
        {{ personaje.etiquetas.idioma }}
      </RouterLink>
      <RouterLink class="caja" :to="`/etiqueta/edad/${encodeURIComponent(personaje.etiquetas.edad)}`">
        {{ personaje.etiquetas.edad }}
      </RouterLink>
    </div>

    <p class="mbti">{{ personaje.mtbi }}</p>
  </div>
</div>


  <div v-else class="No-encontrado">
    <p>No existe ningún personaje con ese nombre.</p>
    <RouterLink to="/">Volver al inicio</RouterLink>
  </div>
</template>



<style scoped>
.perfil {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 3rem;
  align-items: center;
  min-height: calc(100vh - 120px);
  padding: 2rem 4rem;
  box-sizing: border-box;
  background: #f5d76e;
  justify-content: center;

}


.columna-foto {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.foto {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: white;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nombre {
  background: white;
  color: #1e3a8a;
  font-size: 1.5rem;
  font-weight: 600;
  padding: 0.5rem 1.5rem;
  margin: 0;
}

.datos {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  
}

.etiquetas {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.caja {
  background: white;
  color: #1e3a8a;
  text-align: center;
  padding: 0.75rem;
  font-size: 1rem;
}

.mbti {
  color: #0b2a5b;
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 1.5rem;
}
</style>
