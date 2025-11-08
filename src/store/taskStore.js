import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref([
    { id: 1, title: '学习 Vue3', done: false },
    { id: 2, title: '完成课堂作业', done: true }
  ])

  function addTask(title) {
    tasks.value.push({ id: Date.now(), title, done: false })
  }

  function toggleTask(id) {
    const t = tasks.value.find(task => task.id === id)
    if (t) t.done = !t.done
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter(task => task.id !== id)
  }

  const completedTasks = () => tasks.value.filter(t => t.done)

  return { tasks, addTask, toggleTask, removeTask, completedTasks }
})
