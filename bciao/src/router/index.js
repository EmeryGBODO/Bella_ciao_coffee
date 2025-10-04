import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ContactView from '@/views/ContactView.vue'
import DefaultLayout from '@/views/DefaultLayout.vue'
import MenuView from '@/views/MenuView.vue'
import Layouts from '@/views/Layouts.vue'

import ReservationView from '@/views/ReservationView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta:{layout:'DefaultLayout'}
    },
    {
      path: '/menu',
      name: 'menu',
      component: MenuView,
      meta:{layout:'Layouts'}
    },
    {
      path: '/about',
      name: 'about',
    component: AboutView,
    meta:{layout:'Layouts'}
    },
    {
      path: '/contact',
      name: 'contact',
    component: ContactView,
    meta:{layout:'Layouts'}
    },
    {
      path: '/reservation',
      name: 'reservation',
    component: ReservationView,
    meta:{layout:'Layouts'}
    },
    {
      path:'/default',
      name:'default',
      component:DefaultLayout
    },
    {
      path:'/other',
      name:'other',
      component:Layouts
    },
  ],
})

export default router
