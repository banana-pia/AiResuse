import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/resume'
  },
  {
    path: '/resume',
    component: () => import('@/views/Resume/index.vue')
  },
  {
    path: '/result',
    component: () => import('@/views/Result/index.vue')
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})