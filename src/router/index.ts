import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/discover' },
    { path: '/ai-assistant', component: () => import('../views/AiAssistant.vue') },
    { path: '/discover', component: () => import('../views/Discover.vue') },
    { path: '/departure', component: () => import('../views/Departure.vue') },
    { path: '/my', component: () => import('../views/My.vue') },
  ],
})

export default router
