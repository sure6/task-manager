import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import TaskList from '../pages/TaskList.vue'
import Profile from '../pages/Profile.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/tasks', component: TaskList },
  { path: '/profile', component: Profile }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
