<script setup lang="ts">
import { useRouter } from 'vue-router'
import { House } from 'lucide-vue-next'
const router = useRouter()
</script>


<template>
  <header class="cabecera">
    <button class="inicio" @click="router.push('/')">
      <House class="icono" />
      inicio
    </button>
    <div class="tira-caras"></div>
  </header>
</template>



<style scoped>
.cabecera {
  position: relative;
  height: 120px;
  background: url('/img/tira-caras.png') center / cover no-repeat;
  display: flex;
  align-items: flex-start;
}
.inicio {
  margin: 8px;
  padding: 10px 18px;
  background: #fff;
  border: none;
  font-weight: bold;
  color: #0b2a5b;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}
.icono {
  width: 18px;
  height: 18px;
}
</style>
