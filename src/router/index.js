import { createRouter, createWebHistory } from 'vue-router'
import VirtualListDemo from '../views/VirtualListDemo.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: VirtualListDemo
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
