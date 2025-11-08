<template>
  <div class="login">
    <h2>登录</h2>

    <!-- 用户名 -->
    <input 
      v-model="username" 
      placeholder="请输入用户名" 
    />

    <!-- 密码 -->
    <div class="password-box">
      <input 
        :type="showPassword ? 'text' : 'password'" 
        v-model="password" 
        placeholder="请输入密码" 
      />
      <span class="toggle" @click="showPassword = !showPassword">
        {{ showPassword ? '🙈' : '👁' }}
      </span>
    </div>

    <!-- 验证码 -->
    <div class="captcha-box">
      <input 
        v-model="captchaInput" 
        placeholder="请输入验证码" 
      />
      <span class="captcha" @click="generateCaptcha">
        {{ captcha }}
      </span>
    </div>

    <button @click="login">登录</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/userStore'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const captcha = ref('')
const captchaInput = ref('')

// 生成验证码
function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  captcha.value = Array.from({ length: 4 }, () => 
    chars[Math.floor(Math.random() * chars.length)]
  ).join('')
}

// 登录逻辑
function login() {
  if (!username.value.trim()) {
    alert('请输入用户名')
    return
  }
  if (!password.value.trim()) {
    alert('请输入密码')
    return
  }
  if (captchaInput.value.trim().toUpperCase() !== captcha.value) {
    alert('验证码错误，请重试')
    generateCaptcha()
    captchaInput.value = ''
    return
  }

  // 模拟账号密码验证（这里直接通过）
  if (username.value && password.value) {
    userStore.setUser(username.value)
    router.push('/tasks')
  }
}

// 页面加载时生成验证码
generateCaptcha()
</script>

<style scoped>
.login {
  max-width: 300px;
  margin: 80px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
}

input {
  width: 90%;
  padding: 8px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: all 0.2s;
}

input:focus {
  border-color: #409eff;
  box-shadow: 0 0 4px rgba(64, 158, 255, 0.5);
}

/* 密码框带小眼睛 */
.password-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 90%;
  margin: 0 auto 12px auto;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding-right: 8px;
}
.password-box input {
  flex: 1;
  border: none;
  outline: none;
  padding: 8px;
}
.password-box .toggle {
  cursor: pointer;
  font-size: 18px;
}

/* 验证码 */
.captcha-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.captcha-box input {
  flex: 1;
  margin-right: 8px;
}

.captcha {
  display: inline-block;
  width: 80px;
  padding: 8px;
  background: #f2f2f2;
  font-weight: bold;
  font-size: 18px;
  letter-spacing: 2px;
  cursor: pointer;
  border-radius: 6px;
  user-select: none;
}

/* 登录按钮 */
button {
  width: 100%;
  padding: 8px 0;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
button:hover {
  background: #66b1ff;
}
</style>
