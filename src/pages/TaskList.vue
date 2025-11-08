<template>
  <div class="task-container">
    <h2>任务列表</h2>

    <!-- 输入框和按钮 -->
    <div class="task-input">
      <input 
        v-model="newTask" 
        placeholder="请输入新任务…" 
        @keyup.enter="addNewTask" 
      />
      <button @click="addNewTask">添加</button>
    </div>

    <!-- 任务列表 -->
    <ul class="task-list">
      <li v-for="t in taskStore.tasks" :key="t.id" class="task-item">
        <span :class="{ done: t.done }">{{ t.title }}</span>
        <div class="actions">
          <button @click="taskStore.toggleTask(t.id)">
            {{ t.done ? '撤销' : '完成' }}
          </button>
          <button class="delete" @click="taskStore.removeTask(t.id)">删除</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../store/taskStore'

const taskStore = useTaskStore()
const newTask = ref('')

function addNewTask() {
  if (newTask.value.trim()) {
    taskStore.addTask(newTask.value)
    newTask.value = ''
  }
}
</script>

<style scoped>
.task-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

.task-input {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.task-input input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
  transition: all 0.2s ease;
}

.task-input input:focus {
  border-color: #409eff;
  box-shadow: 0 0 4px rgba(64,158,255,0.5);
}

.task-input button {
  padding: 10px 16px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.task-input button:hover {
  background: #66b1ff;
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  margin-bottom: 8px;
  background: #f9f9f9;
  border-radius: 6px;
  transition: all 0.2s;
}

.task-item:hover {
  background: #f1f1f1;
}

.task-item .done {
  text-decoration: line-through;
  color: #999;
}

.actions button {
  margin-left: 8px;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.actions button:first-child {
  background: #67c23a;
  color: #fff;
}

.actions button:first-child:hover {
  background: #85ce61;
}

.actions .delete {
  background: #f56c6c;
  color: #fff;
}

.actions .delete:hover {
  background: #f78989;
}
</style>
