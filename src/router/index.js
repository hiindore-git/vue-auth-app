import { createRouter, createWebHistory } from 'vue-router'
import { state } from '../store/auth'

const routes = [
  { path: '/', redirect: '/signin' },
  {
    path: '/signin',
    name: 'signin',
    component: () => import('../views/SignIn.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/signup',
    name: 'signup',
    component: () => import('../views/SignUp.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const isLoggedIn = !!state.currentUser

  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'signin' }
  }

  if (to.meta.guestOnly && isLoggedIn) {
    return { name: 'profile' }
  }

  return true
})

export default router
