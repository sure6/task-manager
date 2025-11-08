<template>
  <div class="profile">
    <h2>个人中心</h2>
    <p><strong>用户名：</strong>{{ userStore.username }}</p>

    <h3>任务统计</h3>
    <p>总任务数：{{ taskStore.tasks.length }}</p>
    <p>已完成：{{ taskStore.completedTasks().length }}</p>
    <p>未完成：{{ taskStore.tasks.length - taskStore.completedTasks().length }}</p>
  </div>
</template>

<script setup>
import { useUserStore } from '../store/userStore'
import { useTaskStore } from '../store/taskStore'

const userStore = useUserStore()
const taskStore = useTaskStore()
</script>

<style scoped>
.profile {
  max-width: 400px;
  margin: 40px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
</style>
