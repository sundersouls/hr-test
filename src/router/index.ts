import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/pages/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/employees',
      name: 'employees',
      component: () => import('@/pages/Employees.vue'),
    },
    {
      path: '/employees/:id',
      name: 'employee-details',
      component: () => import('@/pages/EmployeeDetails.vue'),
    },
    {
      path: '/employees/:id/edit',
      name: 'employee-edit',
      component: () => import('@/pages/EmployeeEdit.vue'),
    },
    {
      path: '/employees/:id/vacations',
      name: 'employee-vacations',
      component: () => import('@/pages/Vacations.vue'),
    },
    {
      path: '/employees/:id/requests',
      name: 'employee-requests',
      component: () => import('@/pages/Requests.vue'),
    },
  ],
})

export default router
