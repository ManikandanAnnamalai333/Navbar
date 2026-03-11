import { createRouter, createWebHistory } from 'vue-router'
import dpreports from '../views/dpreport.vue'
import profile from '../components/nav/profile.vue'

const routes = [
  {
    path: '/Dp-Reports',
    name: 'dpreports',
    component:dpreports     
  },
  {
    path: '/profile',
    name: 'profile',
    component:profile     
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router