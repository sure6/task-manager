<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav class="navbar" v-if="userStore.username">
      <router-link to="/tasks">任务列表</router-link>
      <router-link to="/profile">个人中心</router-link>
      <button @click="logout">退出登录</button>
    </nav>

    <!-- 主体内容 -->
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from './store/userStore'

const router = useRouter()
const userStore = useUserStore()

function logout() {
  userStore.setUser('')
  router.push('/') // 返回登录页
}
</script>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  padding: 10px;
}

.navbar {
  display: flex;
  gap: 15px;
  padding: 10px;
  margin-bottom: 20px;
  background: #f2f2f2;
  border-radius: 8px;
}

.navbar a {
  text-decoration: none;
  color: #333;
}

button {
  border: none;
  background: #ff4d4f;
  color: white;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
