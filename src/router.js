import { createRouter, createWebHistory } from 'vue-router'
import Home from './home.vue'
import Filme from './filme.vue'
import Cadeira from './cadeira.vue'
import Ingresso from './ingressos.vue'
import Perfil from './perfil.vue'
import Pesquisa from './pesquisa.vue'
import Cadastro from './cadastro.vue' 
import login from './login.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/detalhes/:id', component: Filme },
  { path: '/assentos/:id', component: Cadeira },
  { path: '/ingresso/:id', component: Ingresso },
  { path: '/perfil', component: Perfil },
  { path: '/pesquisa', component: Pesquisa },
  { path: '/filme/:id', component: Filme },
  {path: '/login', component: login},

  // Nova rota para a tela de cadastro
  { path: '/cadastro', component: Cadastro }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router