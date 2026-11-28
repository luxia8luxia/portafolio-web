import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from '../pages/Inicio.vue'
import Categorias from '../pages/Categorias.vue'
import Personajes from '../personajes/Personajes.vue'
import PerfilPersonaje from '../personajes/PerfilPersonaje.vue'
import EtiquetaPersonajes from '../pages/EtiquetaPersonajes.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'inicio', component: Inicio },
    { path: '/categorias', name: 'categorias', component: Categorias },
    { path: '/personajes', name: 'personajes', component: Personajes },
    { path: '/personajes/:nombre', name: 'perfil', component: PerfilPersonaje },
    { path: '/etiqueta/:tipo/:valor', name: 'etiqueta', component: EtiquetaPersonajes },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export { router }
