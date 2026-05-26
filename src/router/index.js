import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: 'Inicio | Jyerias Joyería' },
  },
  {
    path: '/nosotros',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'Nosotros | Jyerias Joyería' },
  },
  {
    path: '/comercio',
    name: 'commerce',
    component: () => import('../views/CommerceView.vue'),
    meta: { title: 'Comercio | Jyerias Joyería' },
  },
  {
    path: '/comercio/:id',
    name: 'product-detail',
    component: () => import('../views/ProductDetailView.vue'),
    meta: { title: 'Producto | Jyerias Joyería' },
  },
  {
    path: '/colecciones',
    redirect: '/comercio',
  },
  {
    path: '/herramientas',
    name: 'tools',
    component: () => import('../views/ToolsView.vue'),
    meta: { title: 'Herramientas | Jyerias Joyería' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/BlogView.vue'),
    meta: { title: 'Blog | Jyerias Joyería' },
  },
  {
    path: '/cuenta',
    name: 'account',
    component: () => import('../views/AccountView.vue'),
    meta: { title: 'Cuenta distribuidor | Jyerias Joyería' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to, _from, next) => {
  document.title = to.meta.title || 'Jyerias Joyería'
  next()
})

export default router
